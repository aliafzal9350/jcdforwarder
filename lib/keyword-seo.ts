import type { Metadata } from "next";
import pages from "@/data/keyword-seo-pages.json";
import { buildMetadata } from "@/lib/seo";
import { withMetaOverride } from "@/lib/meta-overrides";
import { seoContent } from "@/lib/keyword-seo-content";

export type Heading = { text: string; keyword: string; volume: number | null };
export type H2 = Heading & { h3: Heading[] };

export type PageSeo = {
  url: string;
  type: string;
  isNew: boolean;
  title: string;
  description: string;
  h1: string;
  h1Keyword: string;
  h2: H2[];
  h3Extra: Heading[];
  internalLinks: { anchor: string; href: string }[];
  /** Secondary keywords to work naturally into the page copy. */
  bodyKeywords: string[];
  /** Question-style keywords. Write the answers in lib/keyword-seo-content.ts. */
  faqIdeas: string[];
  note?: string;
};

export type SimpleFaq = { question: string; answer: string };

const data = pages as Record<string, PageSeo>;

/** Keyword-map data for a path, or undefined if the path is not in the map. */
export function getKeywordSeo(path: string): PageSeo | undefined {
  return data[path];
}

/** Same as getKeywordSeo, but throws at build time if the path is missing. */
export function requireKeywordSeo(path: string): PageSeo {
  const p = data[path];
  if (!p) {
    throw new Error(`No keyword-map entry for "${path}". Check data/keyword-seo-pages.json.`);
  }
  return p;
}

/**
 * Page metadata driven by the keyword map, built through the site's existing
 * buildMetadata() so canonical, Open Graph image and Twitter card stay consistent.
 * Pass `description` to keep a hand-written description instead of the generated one.
 */
export function keywordMetadata(path: string, opts: { description?: string } = {}): Metadata {
  const p = requireKeywordSeo(path);
  // No meta keywords: Google ignores the tag and it only publishes the keyword list to competitors.
  return buildMetadata({
    title: p.title,
    description: opts.description ?? p.description,
    path,
    absoluteTitle: true,
  });
}

/**
 * Wraps a page's existing metadata: keeps its description, canonical, Open Graph image
 * etc., and swaps in the keyword-map title (absolute, already branded) and keywords.
 * Returns the metadata unchanged when the path is not in the keyword map.
 */
export function withKeywordSeo(path: string, base: Metadata): Metadata {
  // Drop any meta keywords the page defined (Google ignores them).
  const { keywords: _unused, ...rest } = base;
  void _unused;
  const p = getKeywordSeo(path);
  if (!p) return withMetaOverride(path, rest);
  // The meta-tag sheet (lib/meta-overrides.ts) is applied last, so it wins over the keyword-map title.
  return withMetaOverride(path, {
    ...rest,
    title: { absolute: p.title },
    ...(rest.openGraph ? { openGraph: { ...rest.openGraph, title: p.title } } : {}),
    ...(rest.twitter ? { twitter: { ...rest.twitter, title: p.title } } : {}),
  });
}

/**
 * Keyword-map path for an origin hub slug. Accepts either "shenzhen" or
 * "shipping-from-shenzhen" style slugs.
 */
export function originSeoPath(slug: string): string {
  const direct = `/origins/${slug}`;
  if (data[direct]) return direct;
  return `/origins/shipping-from-${slug.replace(/^shipping-from-/, "")}`;
}

/** Primary keyword plus heading keywords, de-duplicated (max 15). */
export function metaKeywords(p: PageSeo): string[] {
  const all = [
    p.h1Keyword,
    ...p.h2.map((h) => h.keyword),
    ...p.h2.flatMap((h) => h.h3.map((x) => x.keyword)),
    ...p.h3Extra.map((h) => h.keyword),
  ].map((k) => k.replace(/\?$/, "").trim());
  return Array.from(new Set(all)).slice(0, 15);
}

/** FAQs from lib/keyword-seo-content.ts that have an answer written. */
export function getKeywordFaqs(path: string): SimpleFaq[] {
  return (seoContent[path]?.faqs ?? [])
    .filter((f) => f.q.trim() && f.a.trim())
    .map((f) => ({ question: f.q.trim(), answer: f.a.trim() }));
}

/** Schema.org FAQPage for a list of question/answer pairs. */
export function buildFaqPageSchema(faqs: SimpleFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** For dynamic routes: slugsUnder("/routes/") -> ["shipping-from-china-to-usa", ...] */
export function slugsUnder(prefix: string): string[] {
  return Object.keys(data)
    .filter((k) => k.startsWith(prefix))
    .map((k) => k.slice(prefix.length));
}

