/**
 * Long-form guide content for key pages (country routes and core services).
 *
 * A guide is plain data: headings, paragraphs and a few rich blocks (images, tables,
 * steps, worked cost examples, a route diagram). components/guide/PageGuide.tsx renders it
 * as server HTML, so every word is readable by Google without JavaScript.
 *
 * Write text in plain sentences. "**bold**" is supported inside paragraphs and list items.
 */

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | {
      type: 'image';
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][]; note?: string }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'callout'; tone: 'tip' | 'warning' | 'info'; title: string; text: string }
  | {
      type: 'cost';
      title: string;
      lines: { label: string; value: string; detail?: string }[];
      total: { label: string; value: string };
      note?: string;
    }
  | { type: 'stats'; items: { value: string; label: string }[] }
  | { type: 'links'; title: string; items: { label: string; href: string; text: string }[] }
  | {
      type: 'route';
      /** Schematic China -> destination diagram with a sea path and an air path. */
      origin: string;
      destination: string;
      seaLabel: string;
      seaVia?: string;
      airLabel: string;
    };

export interface GuideSection {
  /** Anchor id, used by the table of contents. */
  id: string;
  h2: string;
  blocks: GuideBlock[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface PageGuideData {
  /** Page path, e.g. "/routes/shipping-from-china-to-uk". */
  path: string;
  /** Small label above the guide title. */
  eyebrow: string;
  /** Guide heading (rendered as H2; the page keeps its own H1). */
  title: string;
  /** Opening paragraphs, separated by blank lines. */
  intro: string;
  /** "Last reviewed" date shown under the title, ISO format. */
  reviewed: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
}
