import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqPageSchema, getKeywordFaqs, getKeywordSeo, type Heading } from "@/lib/keyword-seo";
import { seoContent } from "@/lib/keyword-seo-content";

/** Renders copy as one or more paragraphs; a blank line ("\n\n") starts a new paragraph. */
function Copy({ text, className }: { text: string; className: string }) {
  const parts = text.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
  return (
    <>
      {parts.map((t, i) => (
        <p key={i} className={className}>
          {t}
        </p>
      ))}
    </>
  );
}

type Props = {
  /** Page path, e.g. "/routes/shipping-from-china-to-usa" */
  path: string;
  /** Also render headings that have no copy yet. Use only while previewing locally. */
  showEmpty?: boolean;
  /**
   * Render the FAQ block and its FAQPage schema. Set to false when the page already
   * renders its own FAQ section (merge getKeywordFaqs() into it instead), so the page
   * never outputs two FAQPage schemas.
   */
  showFaqs?: boolean;
  /**
   * Render the related-pages link block. Off by default: the keyword map's anchors pointed at
   * unrelated pages (e.g. "Shipping Agent China to UK" -> the sea freight page), which reads as
   * keyword-anchor spam. Turn on per page only after checking every link in internalLinks.
   */
  showLinks?: boolean;
  linksTitle?: string;
  /**
   * Extra H2 placed before the map's H2s. Used when the page keeps its own H1 but still
   * wants to target the map's H1 keyword (e.g. route pages). Its copy is looked up in
   * lib/keyword-seo-content.ts under the same heading text, like any other section.
   */
  leadingH2?: string;
  /** Shortcut for leadingH2 = the keyword map's H1 text for this page. */
  promoteMapH1?: boolean;
};

/**
 * Renders keyword-map H2/H3 sections with their copy, optional FAQs (+ schema)
 * and internal links. The H1 stays in the page itself.
 */
export default function KeywordSeoContent({
  path,
  showEmpty = false,
  showFaqs = true,
  showLinks = false,
  linksTitle = "Related Shipping Services",
  leadingH2,
  promoteMapH1 = false,
}: Props) {
  const seo = getKeywordSeo(path);
  if (!seo) return null;

  const content = seoContent[path] ?? {};
  const copy = (heading: string) => content.sections?.[heading]?.trim() ?? "";
  const visible = (h: Heading) => showEmpty || copy(h.text) !== "";

  const lead = leadingH2 ?? (promoteMapH1 ? seo.h1 : undefined);
  const h2List = [...seo.h2];
  if (lead && !h2List.some((h) => h.text.toLowerCase() === lead.toLowerCase())) {
    h2List.unshift({ text: lead, keyword: lead.toLowerCase(), volume: null, h3: [] });
  }

  const sections = h2List
    .map((h2) => ({ h2, h3s: h2.h3.filter(visible) }))
    .filter(({ h2, h3s }) => visible(h2) || h3s.length > 0);
  const extraH3s = seo.h3Extra.filter(visible);
  const faqs = showFaqs ? getKeywordFaqs(path) : [];
  const intro = content.intro?.trim();
  const links = showLinks ? seo.internalLinks : [];

  if (!intro && sections.length === 0 && extraH3s.length === 0 && faqs.length === 0 && links.length === 0) {
    return null;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10 text-slate-900 dark:text-slate-100">
      {intro && (
        <div className="space-y-4 max-w-3xl">
          <Copy text={intro} className="text-base text-slate-600 dark:text-slate-400 leading-relaxed" />
        </div>
      )}

      {sections.map(({ h2, h3s }) => (
        <div key={h2.text} className="space-y-4 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{h2.text}</h2>
          {copy(h2.text) && (
            <Copy text={copy(h2.text)} className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed" />
          )}
          {h3s.map((h3) => (
            <div key={h3.text} className="space-y-2 pt-2">
              <h3 className="text-lg font-semibold">{h3.text}</h3>
              {copy(h3.text) && (
                <Copy text={copy(h3.text)} className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed" />
              )}
            </div>
          ))}
        </div>
      ))}

      {extraH3s.map((h3) => (
        <div key={h3.text} className="space-y-2 max-w-4xl">
          <h3 className="text-lg font-semibold">{h3.text}</h3>
          {copy(h3.text) && (
            <Copy text={copy(h3.text)} className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed" />
          )}
        </div>
      ))}

      {faqs.length > 0 && (
        <div className="space-y-4 max-w-4xl">
          <JsonLd schema={buildFaqPageSchema(faqs)} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {faqs.map((f) => (
              <details key={f.question} className="group px-5 py-4">
                <summary className="cursor-pointer text-sm font-semibold list-none">{f.question}</summary>
                <div className="mt-3 space-y-3">
                  <Copy text={f.answer} className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed" />
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {links.length > 0 && (
        <nav aria-label="Related pages" className="space-y-3">
          <h2 className="text-lg font-bold">{linksTitle}</h2>
          <ul className="flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.href + l.anchor}>
                <Link
                  href={l.href}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-blue-700 dark:text-blue-400 hover:border-blue-400 transition-colors"
                >
                  {l.anchor}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
