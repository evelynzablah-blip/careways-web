import "server-only";
import { cache } from "react";
import { getPublicClient } from "@/lib/supabase/public";
import { getServiceClient } from "@/lib/supabase/admin";
import type { Article, Locale, MapLocation, MissionReport, Partner, Post, SiteSettings, SocialItem, SocialType, TeamMember } from "@/lib/types";
import { localized } from "@/lib/localize";
import { mediaUrl, reportPdfUrl } from "@/lib/storage";
import { seedTeam } from "@/content/seed/team";
import { seedMapLocations } from "@/content/seed/map";
import { seedReports } from "@/content/seed/reports";
import { seedPartners } from "@/content/seed/partners";
import { defaultSettings } from "@/content/seed/settings";

/**
 * Public read layer. When Supabase is configured, everything is read from
 * the database (RLS returns only published/visible rows). Before that, or if
 * a query fails, pages fall back to the seed content in /content/seed so the
 * preview always renders.
 */

function warn(scope: string, error: unknown) {
  console.error(`[data:${scope}]`, error);
}

export const POSTS_PER_PAGE = 9;

/**
 * Local preview of drafts: only with `npm run dev` AND CW_DEV_DRAFTS=1.
 * Never active in production builds.
 */
const DRAFT_PREVIEW = process.env.NODE_ENV === "development" && process.env.CW_DEV_DRAFTS === "1";
const VISIBLE = DRAFT_PREVIEW ? ["published", "draft"] : ["published"];
function contentClient() {
  return (DRAFT_PREVIEW && getServiceClient()) || getPublicClient();
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const settings: SiteSettings = { ...defaultSettings };
  const db = getPublicClient();
  if (db) {
    const { data, error } = await db.from("site_settings").select("key, value");
    if (error) warn("settings", error);
    for (const row of data ?? []) {
      if (row.key in settings && typeof row.value === "string") {
        (settings as unknown as Record<string, string>)[row.key] = row.value;
      }
    }
  }
  if (process.env.GIVEWP_DONATION_URL) settings.givewp_url = process.env.GIVEWP_DONATION_URL;
  return settings;
});

export const getTeam = cache(async (): Promise<TeamMember[]> => {
  const db = getPublicClient();
  if (!db) return seedTeam.filter((m) => m.visible);
  const { data, error } = await db.from("team_members").select("*").eq("visible", true).order("sort_order");
  if (error) {
    warn("team", error);
    return seedTeam;
  }
  return data as TeamMember[];
});

export const getMapLocations = cache(async (): Promise<MapLocation[]> => {
  const db = getPublicClient();
  if (!db) return seedMapLocations.filter((m) => m.visible);
  const { data, error } = await db.from("map_locations").select("*").eq("visible", true).order("sort_order");
  if (error) {
    warn("map", error);
    return seedMapLocations;
  }
  return data as MapLocation[];
});

export async function getMapLocationBySlug(slug: string) {
  return (await getMapLocations()).find((l) => l.slug === slug) ?? null;
}

export const getSponsors = cache(async (): Promise<Partner[]> => {
  const db = getPublicClient();
  if (!db) return seedPartners.filter((p) => p.visible && p.type === "sponsor");
  const { data, error } = await db
    .from("partners")
    .select("*")
    .eq("visible", true)
    .eq("type", "sponsor")
    .order("sort_order");
  if (error) {
    warn("partners", error);
    return seedPartners;
  }
  return data as Partner[];
});

export const getReports = cache(async (): Promise<MissionReport[]> => {
  const db = contentClient();
  if (!db) return seedReports;
  const { data, error } = await db
    .from("mission_reports")
    .select("*")
    .in("status", VISIBLE)
    .order("report_date", { ascending: false });
  if (error) {
    warn("reports", error);
    return seedReports;
  }
  return data as MissionReport[];
});

export async function getReportBySlug(slug: string) {
  return (await getReports()).find((r) => r.slug === slug) ?? null;
}

export const getPublishedPosts = cache(async (): Promise<Post[]> => {
  const db = contentClient();
  if (!db) return [];
  const { data, error } = await db
    .from("posts")
    .select("*")
    .in("status", VISIBLE)
    .order("published_at", { ascending: false });
  if (error) {
    warn("posts", error);
    return [];
  }
  return data as Post[];
});

export async function getPostBySlug(slug: string) {
  return (await getPublishedPosts()).find((p) => p.slug === slug) ?? null;
}

export interface PostFilters {
  q?: string;
  category?: string;
  country?: string;
  page?: number;
}

export async function searchPosts(filters: PostFilters) {
  const all = await getPublishedPosts();
  const q = filters.q?.trim().toLowerCase();
  const filtered = all.filter((p) => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.country && !p.country_codes?.includes(filters.country)) return false;
    if (q) {
      const hay = [p.title_en, p.title_es, p.excerpt_en, p.excerpt_es, p.author_name]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const page = Math.max(1, filters.page ?? 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  return {
    posts: filtered.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE),
    total: filtered.length,
    page,
    totalPages,
    categories: [...new Set(all.map((p) => p.category).filter((c): c is string => Boolean(c)))].sort(),
    countries: [...new Set(all.flatMap((p) => p.country_codes ?? []))].sort(),
  };
}

export async function getRelatedForCountry(code: string) {
  const [reports, posts] = await Promise.all([getReports(), getPublishedPosts()]);
  return {
    reports: reports.filter((r) => r.country_codes?.includes(code)),
    posts: posts.filter((p) => p.country_codes?.includes(code)),
  };
}

export const getPublishedArticles = cache(async (): Promise<Article[]> => {
  const db = contentClient();
  if (!db) return [];
  const { data, error } = await db
    .from("articles")
    .select("*")
    .in("status", VISIBLE)
    .order("year", { ascending: false });
  if (error) {
    warn("articles", error);
    return [];
  }
  return data as Article[];
});

/** Shown when a newsletter or update has no cover of its own. */
export const DEFAULT_COVER = "/images/social/default-cover.jpg";

function reportToItem(r: MissionReport, locale: Locale): SocialItem {
  const title = localized(r, "title", locale).value;
  return {
    key: `m-${r.id}`,
    type: "missions",
    title: r.series && /^Issue \d+$/.test(r.title_en) ? `${r.series}, ${title}` : title,
    date: r.report_date,
    dateNote: Boolean(r.date_note),
    countries: r.country_codes ?? [],
    excerpt: localized(r, "excerpt", locale).value,
    cover: mediaUrl(r.cover_image_path),
    coverAlt: localized(r, "cover_alt", locale).value || title,
    href: `/newsletters/${r.slug}`,
    external: false,
    pdf: reportPdfUrl(r),
  };
}

function postToItem(p: Post, locale: Locale): SocialItem {
  const title = localized(p, "title", locale).value;
  return {
    key: `u-${p.id}`,
    type: "updates",
    title,
    date: (p.published_at ?? p.created_at).slice(0, 10),
    dateNote: false,
    countries: p.country_codes ?? [],
    excerpt: localized(p, "excerpt", locale).value,
    cover: mediaUrl(p.cover_image_path),
    coverAlt: localized(p, "cover_alt", locale).value || title,
    href: `/blog/${p.slug}`,
    external: false,
    pdf: null,
  };
}

function articleToItem(a: Article): SocialItem {
  return {
    key: `a-${a.id}`,
    type: "articles",
    title: a.title,
    date: a.year ? `${a.year}-01-01` : (a.published_at ?? a.created_at).slice(0, 10),
    dateNote: false,
    countries: a.country_codes ?? [],
    excerpt: "",
    cover: null,
    coverAlt: a.title,
    href: a.url && /^https:\/\//.test(a.url) ? a.url : null,
    external: true,
    pdf: null,
    authors: a.authors,
    journal: a.journal,
    citation: a.citation,
  };
}

/** Everything published, newest first, as cards for /news. */
export async function getSocialItems(locale: Locale): Promise<SocialItem[]> {
  const [reports, posts, articles] = await Promise.all([getReports(), getPublishedPosts(), getPublishedArticles()]);
  return [
    ...reports.map((r) => reportToItem(r, locale)),
    ...posts.map((p) => postToItem(p, locale)),
    ...articles.map(articleToItem),
  ].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/**
 * Two or three related publications for the end of a newsletter or update:
 * same country first, then closest in date. Articles are left out (no page).
 */
export async function getRelatedSocial(locale: Locale, current: { key: string; countries: string[]; date: string }, limit = 3) {
  const all = (await getSocialItems(locale)).filter((i) => i.type !== "articles" && i.key !== current.key);
  const t = Date.parse(current.date);
  return all
    .map((i) => ({
      i,
      shared: i.countries.filter((c) => current.countries.includes(c)).length,
      gap: Math.abs(Date.parse(i.date) - t),
    }))
    .sort((a, b) => b.shared - a.shared || a.gap - b.gap)
    .slice(0, limit)
    .map((x) => x.i);
}

export const socialTypes: SocialType[] = ["missions", "updates", "articles"];
