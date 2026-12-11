import Link from "next/link";
import { StatusBadge } from "@/components/admin/fields";
import { getAdminContext, requireStaff } from "@/lib/admin-auth";
import type { Article } from "@/lib/types";

export default async function ArticlesList() {
  const { supabase } = await requireStaff();
  const { dict } = await getAdminContext();
  const { data } = await supabase.from("articles").select("id, title, journal, year, status").order("year", { ascending: false });
  const articles = (data ?? []) as Article[];

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">{dict.articles.title}</h1>
          <p className="mt-1 text-muted">{dict.articles.intro}</p>
        </div>
        <Link href="/admin/articles/new" className="rounded-full bg-navy px-5 py-2.5 font-semibold text-white hover:bg-navy-700">
          + {dict.articles.newTitle}
        </Link>
      </div>
      {articles.length === 0 ? (
        <p className="mt-10 rounded-2xl bg-white p-10 text-center text-muted ring-1 ring-line">{dict.common.empty}</p>
      ) : (
        <ul className="mt-8 divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">
          {articles.map((a) => (
            <li key={a.id}>
              <Link href={`/admin/articles/${a.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 hover:bg-sky-50">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-navy">{a.title}</span>
                  <span className="block text-sm text-muted">{[a.journal, a.year].filter(Boolean).join(" · ")}</span>
                </span>
                <StatusBadge status={a.status} dict={dict} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
