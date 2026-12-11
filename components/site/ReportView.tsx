import { getTranslations } from "next-intl/server";
import { localized, localizedList } from "@/lib/localize";
import { sanitizeRichText } from "@/lib/sanitize";
import { mediaUrl, reportPdfUrl } from "@/lib/storage";
import type { Locale, MissionReport, SocialItem } from "@/lib/types";
import { PublicationFooter, PublicationHero } from "./social";
import { FallbackNote } from "./ui";

/**
 * Shared by the public report page and the admin preview.
 * Order (Dec 2026): photo and summary first, highlights, the full story at a
 * comfortable reading width, PDF, then donate and related publications.
 */
export async function ReportView({ report, locale, related = [] }: { report: MissionReport; locale: Locale; related?: SocialItem[] }) {
  const t = await getTranslations("newsletters");
  const s = await getTranslations("social");
  const common = await getTranslations("common");
  const title = localized(report, "title", locale);
  const body = localized(report, "body", locale);
  const excerpt = localized(report, "excerpt", locale).value;
  const highlights = localizedList(report, "highlights", locale);
  const pdf = reportPdfUrl(report);
  const cover = mediaUrl(report.cover_image_path);
  const fullTitle = report.series && /^Issue \d+$/.test(report.title_en) ? `${report.series}, ${title.value}` : title.value;

  return (
    <article>
      <PublicationHero
        type="missions"
        title={fullTitle}
        kicker={report.series && fullTitle !== `${report.series}, ${title.value}` ? report.series : null}
        date={report.report_date}
        dateNote={Boolean(report.date_note)}
        countries={report.country_codes ?? []}
        excerpt={excerpt}
        cover={cover}
        coverAlt={localized(report, "cover_alt", locale).value || title.value}
        pdf={pdf}
        locale={locale}
      />

      <div className="mx-auto w-full max-w-[44rem] px-5 py-12 sm:px-6">
        <FallbackNote show={title.fallback || (Boolean(body.value) && body.fallback)}>{common("availableInEnglish")}</FallbackNote>

        {highlights.length > 0 && (
          <section aria-labelledby="highlights-title" className="rounded-[20px] bg-surface-low p-6 ring-1 ring-ice sm:p-8">
            <h2 id="highlights-title" className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary">
              {body.value ? s("inThisPublication") : t("inThisIssue")}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-on-surface">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {body.value && <div className="prose-cw mt-10" dangerouslySetInnerHTML={{ __html: sanitizeRichText(body.value) }} />}

        {pdf && (
          <p className="mt-10 border-t border-ice pt-6 text-on-surface-variant">
            <a href={pdf} target="_blank" rel="noopener noreferrer" className="font-semibold text-link hover:underline">
              {t("openPdf")} <span aria-hidden>↗</span>
            </a>
          </p>
        )}
      </div>

      <PublicationFooter related={related} locale={locale} />
    </article>
  );
}
