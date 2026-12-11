"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { saveArticle } from "@/app/admin/(panel)/articles/actions";
import { cx } from "@/components/site/ui";
import type { AdminDict } from "@/lib/admin-i18n";
import type { Article, Status } from "@/lib/types";
import { Card, CountryCheckboxes, Field, inputClass, StatusBadge, type SaveState } from "./fields";

export function ArticleForm({
  article,
  dict,
  countries,
}: {
  article: Article | null;
  dict: AdminDict;
  countries: Array<{ code: string; label: string }>;
}) {
  const router = useRouter();
  const [state, action] = useActionState<SaveState, FormData>(saveArticle, {});
  const f = dict.articles.fields;
  const id = state.id ?? article?.id ?? "";
  const status = state.status ?? article?.status ?? null;

  useEffect(() => {
    if (state.ok && state.id && !article) router.replace(`/admin/articles/${state.id}`);
  }, [state.ok, state.id, article, router]);

  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <Card>
        <Field label={f.title} required>
          <input name="title" required defaultValue={article?.title ?? ""} className={`${inputClass} text-lg font-semibold`} />
        </Field>
        <Field label={f.authors}>
          <textarea name="authors" rows={3} defaultValue={article?.authors ?? ""} className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
          <Field label={f.journal}>
            <input name="journal" defaultValue={article?.journal ?? ""} className={inputClass} />
          </Field>
          <Field label={f.year}>
            <input name="year" type="number" min={1900} max={2100} defaultValue={article?.year ?? ""} className={inputClass} />
          </Field>
        </div>
        <Field label={f.url} hint={f.urlHint}>
          <input name="url" type="url" pattern="https://.*" defaultValue={article?.url ?? ""} className={inputClass} />
        </Field>
        <Field label={f.doi}>
          <input name="doi" defaultValue={article?.doi ?? ""} className={`${inputClass} font-mono text-sm`} />
        </Field>
        <Field label={f.citation}>
          <textarea name="citation" rows={3} defaultValue={article?.citation ?? ""} className={inputClass} />
        </Field>
        <CountryCheckboxes options={countries} selected={article?.country_codes ?? []} dict={dict} />
        <Field label={dict.common.slug} hint={dict.common.slugHint}>
          <input name="slug" defaultValue={article?.slug ?? ""} pattern="[a-z0-9]+(-[a-z0-9]+)*" className={`${inputClass} font-mono text-sm`} />
        </Field>
      </Card>
      <ArticleSaveBar dict={dict} status={status} state={state} />
    </form>
  );
}

function ArticleSaveBar({ dict, status, state }: { dict: AdminDict; status: Status | null; state: SaveState }) {
  const { pending } = useFormStatus();
  const btn = "rounded-full px-5 py-2.5 font-semibold disabled:opacity-60";
  return (
    <div className="sticky bottom-0 z-20 -mx-4 mt-8 border-t border-line bg-white/95 px-4 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
      <div className="flex flex-wrap items-center gap-3">
        {status && <StatusBadge status={status} dict={dict} />}
        <button type="submit" name="intent" value="save" disabled={pending} className={cx(btn, "text-navy ring-1 ring-line hover:bg-sky-50")}>
          {status === "published" ? dict.common.update : dict.common.saveDraft}
        </button>
        {status === "published" ? (
          <button type="submit" name="intent" value="unpublish" disabled={pending} className={cx(btn, "text-navy ring-1 ring-line hover:bg-sun/50")}>
            {dict.common.unpublish}
          </button>
        ) : (
          <button type="submit" name="intent" value="publish" disabled={pending} className={cx(btn, "bg-navy text-white hover:bg-navy-700")}>
            {dict.common.publish}
          </button>
        )}
        <span role="status" aria-live="polite" className="text-sm">
          {pending ? "…" : state.ok ? <span className="text-teal-700">{dict.common.saved}</span> : state.error ? <span className="text-red-700">{dict.common.error}: {state.error}</span> : null}
        </span>
      </div>
    </div>
  );
}
