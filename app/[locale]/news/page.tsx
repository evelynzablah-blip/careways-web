import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FeaturedSocial, SocialCard } from "@/components/site/social";
import { Container, PageHeader, Section, cx } from "@/components/site/ui";
import { Link } from "@/i18n/navigation";
import { DEFAULT_COVER, getSocialItems, socialTypes } from "@/lib/data";
import { countryName } from "@/lib/localize";
import { pageMetadata } from "@/lib/seo";
import type { Locale, SocialType } from "@/lib/types";

export const revalidate = 3600;

type SP = Promise<{ type?: string; country?: string; year?: string }>;

export async function generateMetadata({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: "social" });
  const type = socialTypes.includes(sp.type as SocialType) ? (sp.type as SocialType) : null;
  return pageMetadata({
    locale,
    path: type ? `/news?type=${type}` : "/news",
    title: type ? `${t("title")}: ${t(type)}` : t("title"),
    description: t("intro"),
    image: DEFAULT_COVER,
  });
}

export default async function NewsPage({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: SP }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations("social");

  const type = socialTypes.includes(sp.type as SocialType) ? (sp.type as SocialType) : undefined;
  const all = await getSocialItems(locale);
  const ofType = type ? all.filter((i) => i.type === type) : all;

  // Filter options come from the current tab, so every chip leads somewhere.
  const years = [...new Set(ofType.map((i) => i.date.slice(0, 4)))].sort().reverse();
  const countries = [...new Set(ofType.flatMap((i) => i.countries))].sort((a, b) => countryName(a, locale).localeCompare(countryName(b, locale)));
  const country = sp.country && countries.includes(sp.country) ? sp.country : undefined;
  const year = sp.year && years.includes(sp.year) ? sp.year : undefined;

  const items = ofType.filter((i) => (!country || i.countries.includes(country)) && (!year || i.date.startsWith(year)));
  const [featured, ...rest] = items;
  const groups = rest.reduce<Array<{ year: string; items: typeof rest }>>((acc, i) => {
    const y = i.date.slice(0, 4);
    const last = acc[acc.length - 1];
    if (last && last.year === y) last.items.push(i);
    else acc.push({ year: y, items: [i] });
    return acc;
  }, []);

  const href = (patch: { type?: string; country?: string; year?: string }) => {
    const next = { type, country, year, ...patch };
    const qs = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]).toString();
    return qs ? `/news?${qs}` : "/news";
  };

  const tabs: Array<{ key?: SocialType; label: string; count: number }> = [
    { label: t("all"), count: all.length },
    ...socialTypes.map((k) => ({ key: k, label: t(k), count: all.filter((i) => i.type === k).length })),
  ];

  // Quiet chips: small, borderless, navy only when active.
  const chip = (active: boolean) =>
    cx(
      "inline-flex h-8 shrink-0 items-center rounded-full px-3 text-[13px] font-medium transition-colors",
      active ? "bg-primary text-white" : "bg-surface-low text-on-surface-variant hover:bg-ice/70 hover:text-primary",
    );
  const filtered = Boolean(country || year);

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("intro")}
        media={
          <div className="relative h-52 overflow-hidden rounded-[24px] shadow-e3 ring-1 ring-white/60 md:aspect-[4/3] md:h-auto">
            <Image
              src="/images/site/surgery-team-camera.jpg"
              alt={t("heroAlt")}
              fill
              priority
              sizes="(min-width: 768px) 416px, 100vw"
              className="object-cover"
            />
          </div>
        }
      />

      <Section className="pt-0 md:pt-0">
        <Container>
          {/* Type tabs: text with an aqua underline on the active one. Each is a shareable address. */}
          <nav aria-label={t("tabsLabel")} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <ul className="flex min-w-max gap-6 border-b border-outline-variant/40">
              {tabs.map((tab) => {
                const active = tab.key === type;
                return (
                  <li key={tab.label}>
                    <Link
                      href={href({ type: tab.key, country: undefined, year: undefined })}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        "-mb-px inline-flex min-h-11 items-center gap-1.5 border-b-2 text-[15px] transition-colors",
                        active ? "border-aqua font-semibold text-primary" : "border-transparent font-medium text-on-surface-variant hover:text-primary",
                      )}
                    >
                      {tab.label}
                      <span className="text-xs font-normal tabular-nums text-on-surface-variant/80">{tab.count}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Filters: one light row each, swipeable on phones. */}
          {(countries.length > 0 || years.length > 1) && (
            <div className="mt-4 space-y-2">
              {countries.length > 0 && (
                <div className="flex items-center gap-3" role="group" aria-label={t("country")}>
                  <span className="w-12 shrink-0 text-xs font-medium uppercase tracking-wide text-on-surface-variant/80">{t("country")}</span>
                  <div className="-mr-4 flex gap-1.5 overflow-x-auto pr-4 sm:mr-0 sm:flex-wrap sm:pr-0">
                    <Link href={href({ country: undefined })} className={chip(!country)} aria-current={!country ? "true" : undefined}>
                      {t("any")}
                    </Link>
                    {countries.map((c) => (
                      <Link key={c} href={href({ country: c })} className={chip(country === c)} aria-current={country === c ? "true" : undefined}>
                        {countryName(c, locale)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {years.length > 1 && (
                <div className="flex items-center gap-3" role="group" aria-label={t("year")}>
                  <span className="w-12 shrink-0 text-xs font-medium uppercase tracking-wide text-on-surface-variant/80">{t("year")}</span>
                  <div className="-mr-4 flex gap-1.5 overflow-x-auto pr-4 sm:mr-0 sm:flex-wrap sm:pr-0">
                    <Link href={href({ year: undefined })} className={chip(!year)} aria-current={!year ? "true" : undefined}>
                      {t("any")}
                    </Link>
                    {years.map((y) => (
                      <Link key={y} href={href({ year: y })} className={cx(chip(year === y), "tabular-nums")} aria-current={year === y ? "true" : undefined}>
                        {y}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="mt-4 flex items-center gap-3 text-sm text-on-surface-variant" aria-live="polite">
            <span>{t("count", { count: items.length })}</span>
            {filtered && (
              <Link href={href({ country: undefined, year: undefined })} className="font-semibold text-link hover:underline">
                {t("clear")}
              </Link>
            )}
          </p>

          {!featured ? (
            <div className="mt-8 rounded-[20px] bg-surface-low p-10 text-center ring-1 ring-ice">
              <p className="text-lg text-primary">{all.length ? t("empty") : t("none")}</p>
              {filtered && (
                <Link href={href({ country: undefined, year: undefined })} className="mt-4 inline-block font-semibold text-link hover:underline">
                  {t("clear")}
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="mt-6">
                <FeaturedSocial item={featured} locale={locale} />
              </div>
              {groups.map((g) => (
                <section key={g.year} aria-labelledby={`y-${g.year}`} className="mt-12">
                  <div className="flex items-baseline gap-4 border-b border-ice pb-3">
                    <h2 id={`y-${g.year}`} className="cw-display text-[2.25rem] leading-none text-primary tabular-nums">
                      {g.year}
                    </h2>
                    <span className="text-sm text-on-surface-variant">{t("count", { count: g.items.length })}</span>
                  </div>
                  <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {g.items.map((i) => (
                      <li key={i.key}>
                        <SocialCard item={i} locale={locale} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </>
          )}
        </Container>
      </Section>
    </>
  );
}
