import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { getAdminContext, requireStaff } from "@/lib/admin-auth";
import { getCountryOptions } from "@/lib/admin-data";
import type { Article } from "@/lib/types";
import { deleteArticle } from "../actions";

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireStaff();
  const { lang, dict } = await getAdminContext();
  const [{ data }, countries] = await Promise.all([supabase.from("articles").select("*").eq("id", id).maybeSingle(), getCountryOptions(supabase, lang)]);
  if (!data) notFound();
  const article = data as Article;
  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/articles" className="text-sm font-semibold text-link hover:underline">
            ← {dict.articles.title}
          </Link>
          <h1 className="mt-2 text-3xl font-extrabold text-navy">{dict.articles.editTitle}</h1>
        </div>
        {profile.role === "admin" && <DeleteButton action={deleteArticle} id={article.id} dict={dict} />}
      </div>
      <div className="mt-6">
        <ArticleForm article={article} dict={dict} countries={countries} />
      </div>
    </div>
  );
}
