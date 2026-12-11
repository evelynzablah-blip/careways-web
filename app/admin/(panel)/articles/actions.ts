"use server";

import { redirect } from "next/navigation";
import type { SaveState } from "@/components/admin/fields";
import { requireStaff } from "@/lib/admin-auth";
import { friendlyDbError, list, optStr, resolvePublishing, revalidateSite, slugify, str } from "@/lib/admin-actions-util";

export async function saveArticle(_: SaveState, formData: FormData): Promise<SaveState> {
  const { supabase, user } = await requireStaff();
  const id = str(formData, "id") || null;
  const intent = str(formData, "intent") || "save";

  const title = str(formData, "title");
  if (!title) return { error: "title", at: Date.now() };
  const yearRaw = str(formData, "year");
  const year = yearRaw ? Number.parseInt(yearRaw, 10) : null;
  const url = optStr(formData, "url");
  if (url && !/^https:\/\//.test(url)) return { error: "link: https://", at: Date.now() };
  const slug = slugify(str(formData, "slug") || `${title.slice(0, 60)}-${year ?? ""}`);

  let current: { status: "draft" | "published"; published_at: string | null } | null = null;
  if (id) {
    const { data } = await supabase.from("articles").select("status, published_at").eq("id", id).maybeSingle();
    current = data;
  }

  const row = {
    slug,
    title,
    authors: optStr(formData, "authors"),
    journal: optStr(formData, "journal"),
    year: year && Number.isFinite(year) ? year : null,
    url,
    doi: optStr(formData, "doi"),
    citation: optStr(formData, "citation"),
    country_codes: list(formData, "country_codes"),
    ...resolvePublishing(intent, current),
  };

  const result = id
    ? await supabase.from("articles").update(row).eq("id", id).select("id, status").single()
    : await supabase.from("articles").insert({ ...row, created_by: user.id }).select("id, status").single();

  if (result.error) return { error: friendlyDbError(result.error.message), at: Date.now() };
  revalidateSite();
  return { ok: true, id: result.data.id, status: result.data.status, intent, at: Date.now() };
}

export async function deleteArticle(formData: FormData) {
  const { supabase } = await requireStaff({ admin: true });
  await supabase.from("articles").delete().eq("id", str(formData, "id"));
  revalidateSite();
  redirect("/admin/articles");
}
