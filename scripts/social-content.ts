/**
 * Loads the publications of the Social section into Supabase.
 *
 *   npm run social:content               # insert what is missing (as drafts)
 *   npm run social:content -- --dry-run  # only report what would happen
 *
 * Sources
 * - content/social/articles.json   Professional articles (public citations, in Git).
 * - content/social/local/          Newsletters and updates: items.json plus the
 *                                  photos of each one (<slug>/cover.jpg, img-N.jpg).
 *                                  Git-ignored on purpose: the texts name donors and
 *                                  patients, so they live only in Supabase.
 *
 * Rules
 * - Everything enters as a draft. Evelyn publishes from /admin.
 * - Safe to run again: rows are matched by slug and also by title, date and
 *   country before inserting, so nothing is duplicated and edits made in
 *   /admin are never overwritten. Files already in Storage are not re-uploaded.
 * - Photos go to the "media" bucket (social/<slug>/...), PDFs to "documents"
 *   (social/<slug>.pdf).
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.
 */
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

config({ path: ".env.local", quiet: true });
config({ quiet: true });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env");
  process.exit(1);
}
const dryRun = process.argv.includes("--dry-run");
const db = createClient(url, key, { auth: { persistSession: false } });

const ROOT = path.join(process.cwd(), "content", "social");
const LOCAL = path.join(ROOT, "local");

type Item = {
  slug: string;
  type: "mission_report" | "post";
  date: string;
  date_note: string | null;
  countries: string[];
  issue_number: number | null;
  series: string | null;
  cover: string | null;
  pdf_source: string | null;
  title_en: string | null;
  title_es: string | null;
  excerpt_en: string | null;
  excerpt_es: string | null;
  body_en: string | null;
  body_es: string | null;
  highlights_en: string[];
  highlights_es: string[];
  cover_alt_en: string | null;
  cover_alt_es: string | null;
};

type Article = {
  slug: string;
  title: string;
  authors: string | null;
  journal: string | null;
  year: number | null;
  citation: string | null;
  doi: string | null;
  url: string | null;
  country_codes: string[];
};

const report: Array<{ what: string; table: string; result: string }> = [];

const norm = (s: string | null | undefined) =>
  (s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const daysApart = (a: string, b: string) => Math.abs(Date.parse(a) - Date.parse(b)) / 86_400_000;

async function exists(bucket: string, storagePath: string) {
  const dir = path.posix.dirname(storagePath);
  const name = path.posix.basename(storagePath);
  const { data } = await db.storage.from(bucket).list(dir === "." ? "" : dir, { search: name, limit: 100 });
  return (data ?? []).some((f) => f.name === name);
}

async function upload(bucket: "media" | "documents", storagePath: string, file: string, contentType: string) {
  if (await exists(bucket, storagePath)) return "kept";
  if (dryRun) return "would upload";
  const body = readFileSync(file);
  const { error } = await db.storage.from(bucket).upload(storagePath, body, { contentType, upsert: false });
  if (error) throw new Error(`Upload ${bucket}/${storagePath}: ${error.message}`);
  await db
    .from("media_assets")
    .upsert(
      { bucket, path: storagePath, kind: bucket === "documents" ? "pdf" : "image", size_bytes: body.length, mime_type: contentType },
      { onConflict: "bucket,path" },
    );
  return "uploaded";
}

function publicUrl(bucket: string, storagePath: string) {
  return `${url}/storage/v1/object/public/${bucket}/${storagePath.split("/").map(encodeURIComponent).join("/")}`;
}

/** "IMG:img-1.jpg" placeholders in the body become public Storage URLs. */
function resolveImages(html: string | null, slug: string) {
  return html ? html.replace(/IMG:([\w.-]+)/g, (_, f: string) => publicUrl("media", `social/${slug}/${f}`)) : null;
}

/** Same slug, or same title, or same date (±3 days) and country. */
async function findDuplicate(table: "mission_reports" | "posts", item: Item) {
  const dateCol = table === "mission_reports" ? "report_date" : "published_at";
  const { data, error } = await db.from(table).select(`slug, title_en, title_es, country_codes, ${dateCol}`);
  if (error) throw new Error(`${table}: ${error.message}`);
  const rows = (data ?? []) as unknown as Array<Record<string, unknown>>;
  for (const r of rows) {
    if (r.slug === item.slug) return `ya existe (${r.slug})`;
    const titles = [norm(r.title_en as string), norm(r.title_es as string)].filter(Boolean);
    const generic = /^issue \d+$/;
    const mine = [norm(item.title_en), norm(item.title_es)].filter((t) => t && !generic.test(t));
    if (mine.some((t) => titles.includes(t))) return `mismo título que ${r.slug}`;
    const d = r[dateCol] as string | null;
    const sameCountry = ((r.country_codes as string[]) ?? []).some((c) => item.countries.includes(c));
    if (d && sameCountry && daysApart(d.slice(0, 10), item.date) <= 3) return `misma fecha y país que ${r.slug}`;
  }
  return null;
}

async function loadItem(item: Item) {
  const table = item.type === "mission_report" ? "mission_reports" : "posts";
  const dup = await findDuplicate(table, item);
  if (dup) {
    report.push({ what: item.slug, table, result: `saltada: ${dup}` });
    return;
  }

  // Photos
  const dir = path.join(LOCAL, item.slug);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".jpg")) : [];
  for (const f of files) await upload("media", `social/${item.slug}/${f}`, path.join(dir, f), "image/jpeg");
  const cover = item.cover && files.includes(item.cover) ? `social/${item.slug}/${item.cover}` : null;

  // PDF
  let pdf: string | null = null;
  if (item.pdf_source) {
    if (existsSync(item.pdf_source)) {
      pdf = `social/${item.slug}.pdf`;
      await upload("documents", pdf, item.pdf_source, "application/pdf");
    } else {
      report.push({ what: item.slug, table: "documents", result: "PDF no encontrado en esta computadora" });
    }
  }

  const common = {
    slug: item.slug,
    title_en: item.title_en ?? item.title_es ?? item.slug,
    title_es: item.title_es,
    excerpt_en: item.excerpt_en,
    excerpt_es: item.excerpt_es,
    body_en: resolveImages(item.body_en, item.slug),
    body_es: resolveImages(item.body_es, item.slug),
    country_codes: item.countries,
    cover_image_path: cover,
    status: "draft" as const,
  };

  const row =
    table === "mission_reports"
      ? {
          ...common,
          issue_number: item.issue_number,
          series: item.series,
          highlights_en: item.highlights_en,
          highlights_es: item.highlights_es,
          report_date: item.date,
          date_note: item.date_note,
          cover_alt_en: item.cover_alt_en,
          cover_alt_es: item.cover_alt_es,
          pdf_path: pdf,
          published_at: null,
        }
      : {
          ...common,
          cover_alt_en: item.cover_alt_en,
          cover_alt_es: item.cover_alt_es,
          // The original send date. Publishing from /admin keeps it.
          published_at: `${item.date}T12:00:00Z`,
        };

  if (dryRun) {
    report.push({ what: item.slug, table, result: "se subiría como borrador" });
    return;
  }
  const { error } = await db.from(table).insert(row);
  if (error) throw new Error(`${table} ${item.slug}: ${error.message}`);
  report.push({ what: item.slug, table, result: "subida como borrador" });
}

async function loadArticles() {
  const articles = JSON.parse(readFileSync(path.join(ROOT, "articles.json"), "utf8")) as Article[];
  const { data, error } = await db.from("articles").select("slug, title, doi");
  if (error) throw new Error(`articles: ${error.message}`);
  for (const a of articles) {
    const dup = (data ?? []).find((r) => r.slug === a.slug || norm(r.title) === norm(a.title) || (a.doi && r.doi === a.doi));
    if (dup) {
      report.push({ what: a.slug, table: "articles", result: `saltada: ya existe (${dup.slug})` });
      continue;
    }
    if (dryRun) {
      report.push({ what: a.slug, table: "articles", result: "se subiría como borrador" });
      continue;
    }
    const { error: e } = await db.from("articles").insert({ ...a, status: "draft", published_at: null });
    if (e) throw new Error(`articles ${a.slug}: ${e.message}`);
    report.push({ what: a.slug, table: "articles", result: "subida como borrador" });
  }
}

async function main() {
  console.log(dryRun ? "Prueba (no cambia nada)\n" : "Subiendo contenido de Social\n");
  const itemsFile = path.join(LOCAL, "items.json");
  if (existsSync(itemsFile)) {
    const items = JSON.parse(readFileSync(itemsFile, "utf8")) as Item[];
    for (const item of items) await loadItem(item);
  } else {
    console.log("content/social/local/items.json no está en esta computadora: solo se revisan los artículos.\n");
  }
  await loadArticles();

  for (const r of report) console.log(`${r.table.padEnd(16)} ${r.what.padEnd(64)} ${r.result}`);
  const up = report.filter((r) => r.result.startsWith("subida")).length;
  const skip = report.filter((r) => r.result.startsWith("saltada")).length;
  console.log(`\nSubidas: ${up} · Saltadas: ${skip}`);
}

main().catch((err) => {
  console.error("\nError:", err instanceof Error ? err.message : err);
  process.exit(1);
});
