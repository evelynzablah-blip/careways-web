import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { DEFAULT_COVER } from "@/lib/data";
import { countryName, formatDate } from "@/lib/localize";
import type { Locale, SocialItem } from "@/lib/types";
import { cx } from "./ui";

/**
 * Cards for /news, built on the catalog "mother card" from /guia:
 * 14px radius, navy-tinted shadow, ice ring, whole card is the link.
 */

const badgeTone: Record<SocialItem["type"], string> = {
  missions: "bg-ice text-primary",
  updates: "bg-seafoam text-primary",
  articles: "bg-navy-95 text-primary",
};

function Meta({ item, locale, noteLabel }: { item: SocialItem; locale: Locale; noteLabel: string }) {
  const date =
    item.type === "articles"
      ? item.date.slice(0, 4)
      : formatDate(item.date, locale, { year: "numeric", month: "long", day: item.dateNote ? undefined : "numeric" });
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-on-surface-variant">
      <time dateTime={item.date} className="tabular-nums">
        {date}
        {item.dateNote && <span className="sr-only"> ({noteLabel})</span>}
      </time>
      {item.countries.length > 0 && (
        <span className="inline-flex flex-wrap gap-1">
          {item.countries.map((c) => (
            <span key={c} className="rounded-full bg-surface-low px-2 py-0.5">
              {countryName(c, locale)}
            </span>
          ))}
        </span>
      )}
    </p>
  );
}

export async function SocialCard({ item, locale }: { item: SocialItem; locale: Locale }) {
  const t = await getTranslations("social");
  if (item.type === "articles") return <ArticleCard item={item} locale={locale} />;
  const href = item.href ?? "/news";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[14px] bg-white shadow-cw-card ring-1 ring-ice/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-cw-card-hover motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ice">
        <Image
          src={item.cover ?? DEFAULT_COVER}
          alt={item.cover ? item.coverAlt : ""}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <span className={cx("inline-flex self-start rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide", badgeTone[item.type])}>
          {t(item.type)}
        </span>
        <h3 className="text-[17px] font-bold leading-snug text-primary transition-colors group-hover:text-navy-light">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {item.title}
          </Link>
        </h3>
        <Meta item={item} locale={locale} noteLabel={t("dateNote")} />
        {item.excerpt && <p className="line-clamp-3 text-sm leading-relaxed text-on-surface-variant">{item.excerpt}</p>}
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[14px] ring-sky-dark group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}

async function ArticleCard({ item, locale }: { item: SocialItem; locale: Locale }) {
  const t = await getTranslations("social");
  const titleClass = "cw-display text-[1.3rem] leading-snug text-primary";
  return (
    <article className="group relative flex h-full flex-col gap-3 rounded-[14px] bg-white p-5 shadow-cw-card ring-1 ring-ice/60 transition-all duration-300 hover:shadow-cw-card-hover">
      <div className="flex items-center justify-between gap-3">
        <span className={cx("inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide", badgeTone.articles)}>{t("articles")}</span>
        {item.date && <span className="text-sm font-bold tabular-nums text-on-surface-variant">{item.date.slice(0, 4)}</span>}
      </div>
      <h3 className={titleClass}>
        {item.href ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:content-[''] hover:underline focus-visible:outline-none">
            {item.title}
          </a>
        ) : (
          item.title
        )}
      </h3>
      {item.authors && <p className="line-clamp-3 text-sm leading-relaxed text-on-surface-variant">{item.authors}</p>}
      {item.journal && <p className="text-sm font-semibold italic text-primary">{item.journal}</p>}
      {!item.href && item.citation && <p className="text-xs leading-relaxed text-on-surface-variant">{item.citation}</p>}
      {item.countries.length > 0 && <Meta item={{ ...item, date: "" }} locale={locale} noteLabel="" />}
      <p className="mt-auto pt-2 text-sm font-semibold text-link">
        {item.href ? (
          <>
            {t("readArticle")} <span aria-hidden>↗</span>
          </>
        ) : (
          <span className="font-medium text-on-surface-variant">{t("noLink")}</span>
        )}
      </p>
      {item.href && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[14px] ring-sky-dark group-has-[a:focus-visible]:ring-2" />}
    </article>
  );
}

/** The newest publication of the current view, large, at the top of /news. */
export async function FeaturedSocial({ item, locale }: { item: SocialItem; locale: Locale }) {
  const t = await getTranslations("social");
  if (item.type === "articles") return <ArticleCard item={item} locale={locale} />;
  return (
    <article className="group relative isolate overflow-hidden rounded-[28px] bg-night shadow-e3">
      <div className="grid md:grid-cols-[1.25fr_1fr]">
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[380px]">
          <Image
            src={item.cover ?? DEFAULT_COVER}
            alt={item.cover ? item.coverAlt : ""}
            fill
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="flex flex-col justify-center gap-4 p-6 text-white sm:p-8 md:p-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-aqua">
            {t("latest")} · {t(item.type)}
          </p>
          <h2 className="cw-display text-[1.9rem] leading-[1.12] md:text-[2.4rem]">
            <Link href={item.href ?? "/news"} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {item.title}
            </Link>
          </h2>
          <p className="text-sm text-white/75">
            <time dateTime={item.date}>{formatDate(item.date, locale, { year: "numeric", month: "long", day: item.dateNote ? undefined : "numeric" })}</time>
            {item.countries.length > 0 && <> · {item.countries.map((c) => countryName(c, locale)).join(", ")}</>}
          </p>
          {item.excerpt && <p className="line-clamp-4 leading-relaxed text-white/85">{item.excerpt}</p>}
          <span aria-hidden className="mt-2 inline-flex items-center gap-2 self-start rounded-full bg-aqua px-5 py-2.5 text-sm font-semibold text-night">
            {t("read")} →
          </span>
        </div>
      </div>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[28px] ring-aqua group-has-[a:focus-visible]:ring-2" />
    </article>
  );
}

/* ── Pieces shared by the newsletter and update pages ─────────────────── */

/** Cover, title, date, countries and summary first, then the PDF button. */
export async function PublicationHero({
  type,
  title,
  date,
  dateNote,
  countries,
  excerpt,
  cover,
  coverAlt,
  pdf,
  kicker,
  locale,
}: {
  type: "missions" | "updates";
  title: string;
  date: string;
  dateNote?: boolean;
  countries: string[];
  excerpt?: string | null;
  cover: string | null;
  coverAlt: string;
  pdf?: string | null;
  kicker?: string | null;
  locale: Locale;
}) {
  const t = await getTranslations("social");
  return (
    <header className="bg-gradient-to-b from-surface-low to-white">
      <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex flex-wrap items-center gap-1.5 text-on-surface-variant">
            <li>
              <Link href="/news" className="font-semibold text-link hover:underline">
                {t("title")}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/news?type=${type}`} className="font-semibold text-link hover:underline">
                {t(type)}
              </Link>
            </li>
          </ol>
        </nav>
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-ice shadow-e3">
            <Image src={cover ?? DEFAULT_COVER} alt={cover ? coverAlt : ""} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div className="min-w-0">
            {kicker && <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">{kicker}</p>}
            <h1 className="cw-display mt-2 text-[2.1rem] leading-[1.08] text-primary [text-wrap:balance] md:text-[2.9rem]">{title}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-on-surface-variant">
              <time dateTime={date} className="font-semibold tabular-nums">
                {formatDate(date, locale, { year: "numeric", month: "long", day: dateNote ? undefined : "numeric" })}
              </time>
              {dateNote && <span>({t("dateNote")})</span>}
              {countries.map((c) => (
                <span key={c} className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-ice">
                  {countryName(c, locale)}
                </span>
              ))}
            </p>
            {excerpt && <p className="mt-5 text-lg leading-relaxed text-on-surface">{excerpt}</p>}
            {pdf && (
              <a
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-white shadow-e2 transition hover:brightness-110"
              >
                <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5">
                  <path d="M10 3v9m0 0 3.5-3.5M10 12 6.5 8.5M4 15.5h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t("downloadPdf")}
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

/** Donate band and two or three related publications. */
export async function PublicationFooter({ related, locale }: { related: SocialItem[]; locale: Locale }) {
  const t = await getTranslations("social");
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        <aside className="relative overflow-hidden rounded-[28px] bg-night px-6 py-10 text-white shadow-e3 sm:px-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="cw-display text-[1.8rem] leading-tight">{t("supportTitle")}</h2>
              <p className="mt-2 max-w-2xl text-white/80">{t("supportBody")}</p>
            </div>
            <Link
              href="/donate"
              className="inline-flex min-h-14 items-center justify-center self-start rounded-full bg-sunbeam px-8 text-[1.0625rem] font-semibold text-night shadow-e2 transition hover:-translate-y-0.5 hover:bg-sunbeam-deep motion-reduce:hover:translate-y-0"
            >
              {t("donate")}
            </Link>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="related-title" className="cw-display text-[2rem] text-primary">
              {t("related")}
            </h2>
            <Link href="/news" className="text-sm font-semibold text-link hover:underline">
              {t("backToSocial")} →
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((i) => (
              <li key={i.key}>
                <SocialCard item={i} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
