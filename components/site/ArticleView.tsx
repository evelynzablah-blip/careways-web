import { getTranslations } from "next-intl/server";
import { localized } from "@/lib/localize";
import { sanitizeRichText } from "@/lib/sanitize";
import { mediaUrl } from "@/lib/storage";
import type { Locale, Post, SocialItem } from "@/lib/types";
import { PublicationFooter, PublicationHero } from "./social";
import { FallbackNote } from "./ui";

/**
 * Shared by the public update page (/blog/[slug]) and the admin preview.
 * Photo and summary first, then the full story at a comfortable reading
 * width, then donate and related publications.
 */
export async function ArticleView({ post, locale, related = [] }: { post: Post; locale: Locale; related?: SocialItem[] }) {
  const common = await getTranslations("common");
  const blog = await getTranslations("blog");
  const title = localized(post, "title", locale);
  const body = localized(post, "body", locale);
  const excerpt = localized(post, "excerpt", locale).value;

  return (
    <article>
      <PublicationHero
        type="updates"
        title={title.value}
        kicker={post.category}
        date={(post.published_at ?? post.updated_at).slice(0, 10)}
        countries={post.country_codes ?? []}
        excerpt={excerpt}
        cover={mediaUrl(post.cover_image_path)}
        coverAlt={localized(post, "cover_alt", locale).value || title.value}
        locale={locale}
      />
      <div className="mx-auto w-full max-w-[44rem] px-5 py-12 sm:px-6">
        <FallbackNote show={title.fallback || body.fallback}>{common("availableInEnglish")}</FallbackNote>
        {post.author_name && <p className="mb-6 text-sm font-semibold text-on-surface-variant">{blog("by", { author: post.author_name })}</p>}
        <div className="prose-cw" dangerouslySetInnerHTML={{ __html: sanitizeRichText(body.value) }} />
      </div>
      <PublicationFooter related={related} locale={locale} />
    </article>
  );
}
