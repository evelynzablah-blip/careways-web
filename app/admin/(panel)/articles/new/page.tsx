import Link from "next/link";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { getAdminContext, requireStaff } from "@/lib/admin-auth";
import { getCountryOptions } from "@/lib/admin-data";

export default async function NewArticle() {
  const { supabase } = await requireStaff();
  const { lang, dict } = await getAdminContext();
  const countries = await getCountryOptions(supabase, lang);
  return (
    <div className="max-w-4xl">
      <Link href="/admin/articles" className="text-sm font-semibold text-link hover:underline">
        ← {dict.articles.title}
      </Link>
      <h1 className="mt-2 mb-6 text-3xl font-extrabold text-navy">{dict.articles.newTitle}</h1>
      <ArticleForm article={null} dict={dict} countries={countries} />
    </div>
  );
}
