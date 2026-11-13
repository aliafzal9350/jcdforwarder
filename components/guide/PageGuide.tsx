import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, Info, Lightbulb } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqPageSchema } from "@/lib/keyword-seo";
import type { GuideBlock, PageGuideData } from "@/data/guides/types";

/** Renders "**bold**" segments inside plain text. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function Paragraphs({ text, className }: { text: string; className: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t, i) => (
          <p key={i} className={className}>
            <Rich text={t} />
          </p>
        ))}
    </>
  );
}

/** Schematic route: China origin on the left, destination on the right, sea and air paths. */
function RouteDiagram({
  origin,
  destination,
  seaLabel,
  seaVia,
  airLabel,
}: Extract<GuideBlock, { type: "route" }>) {
  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
      <svg
        viewBox="0 0 800 275"
        role="img"
        aria-label={`Shipping route from ${origin} to ${destination}: ${seaLabel} by sea${seaVia ? ` via ${seaVia}` : ""}, ${airLabel} by air`}
        className="w-full h-auto"
      >
        <defs>
          <marker id="guide-arrow-sea" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#2563eb" />
          </marker>
          <marker id="guide-arrow-air" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#ea580c" />
          </marker>
        </defs>

        {/* Air path (upper arc) */}
        <path d="M120,135 C280,10 520,10 680,135" fill="none" stroke="#ea580c" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" markerEnd="url(#guide-arrow-air)" />
        <rect x="260" y="22" width="280" height="46" rx="23" fill="#fff7ed" stroke="#fdba74" />
        <text x="400" y="52" textAnchor="middle" fontSize="21" fontWeight="700" fill="#c2410c">
          ✈ Air: {airLabel}
        </text>

        {/* Sea path (lower curve) */}
        <path d="M120,150 C260,255 540,255 680,150" fill="none" stroke="#2563eb" strokeWidth="4" strokeDasharray="12 8" markerEnd="url(#guide-arrow-sea)" />
        <rect x="250" y="188" width="300" height="46" rx="23" fill="#eff6ff" stroke="#93c5fd" />
        <text x="400" y="218" textAnchor="middle" fontSize="21" fontWeight="700" fill="#1d4ed8">
          🚢 Sea: {seaLabel}
        </text>
        {seaVia && (
          <text x="400" y="262" textAnchor="middle" fontSize="17" fill="#64748b">
            via {seaVia}
          </text>
        )}

        {/* Origin node */}
        <circle cx="90" cy="142" r="52" fill="#0f172a" />
        <text x="90" y="147" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">China</text>
        {origin.split(" · ").map((port, i) => (
          <text key={port} x="90" y={216 + i * 19} textAnchor="middle" fontSize="15" fill="#64748b">
            {port}
          </text>
        ))}

        {/* Destination node */}
        <circle cx="710" cy="142" r="52" fill="#1d4ed8" />
        {(() => {
          // Long names (e.g. "Saudi Arabia") wrap onto two lines so they stay inside the circle.
          const words = destination.split(" ");
          const lines = destination.length > 9 && words.length > 1 ? [words.slice(0, -1).join(" "), words[words.length - 1]] : [destination];
          return lines.map((line, i) => (
            <text
              key={line}
              x="710"
              y={149 + (i - (lines.length - 1) / 2) * 21}
              textAnchor="middle"
              fontSize={lines.length > 1 ? 17 : 20}
              fontWeight="700"
              fill="#ffffff"
            >
              {line}
            </text>
          ));
        })()}
      </svg>
      <figcaption className="mt-3 text-xs text-slate-500 dark:text-slate-400 text-center">
        Door-to-door times from pickup in China to delivery, including customs clearance. Schematic, not to scale.
      </figcaption>
    </figure>
  );
}

const calloutStyles = {
  tip: {
    box: "border-emerald-200 bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/30",
    icon: <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden />,
  },
  warning: {
    box: "border-amber-200 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/30",
    icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden />,
  },
  info: {
    box: "border-blue-200 bg-blue-50 dark:border-blue-900/60 dark:bg-blue-950/30",
    icon: <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden />,
  },
} as const;

function Block({ block }: { block: GuideBlock }) {
  const text = "text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed";
  switch (block.type) {
    case "p":
      return <Paragraphs text={block.text} className={text} />;
    case "h3":
      return <h3 className="text-lg sm:text-xl font-semibold pt-2 text-slate-900 dark:text-white">{block.text}</h3>;
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag className={`space-y-2 ${block.ordered ? "list-decimal pl-5" : ""}`}>
          {block.items.map((item) => (
            <li key={item} className={`${text} ${block.ordered ? "" : "flex gap-2.5"}`}>
              {!block.ordered && <CheckCircle2 className="w-4 h-4 mt-1 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden />}
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ListTag>
      );
    }
    case "image":
      return (
        <figure className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(max-width: 896px) 100vw, 896px"
            className="w-full h-auto"
          />
          {block.caption && (
            <figcaption className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">{block.caption}</figcaption>
          )}
        </figure>
      );
    case "table":
      return (
        <div className="space-y-2">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[520px] text-left text-sm">
              {block.caption && <caption className="sr-only">{block.caption}</caption>}
              <thead className="bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200">
                <tr>
                  {block.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
                {block.rows.map((row) => (
                  <tr key={row.join("|")}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                          {cell}
                        </th>
                      ) : (
                        <td key={i} className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          {cell}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="text-xs text-slate-500 dark:text-slate-400">{block.note}</p>}
        </div>
      );
    case "steps":
      return (
        <ol className="relative space-y-5 border-l-2 border-blue-200 dark:border-blue-900 ml-3">
          {block.items.map((step, i) => (
            <li key={step.title} className="pl-7 relative">
              <span className="absolute -left-[15px] top-0 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                {i + 1}
              </span>
              <h4 className="font-semibold text-slate-900 dark:text-white">{step.title}</h4>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <Rich text={step.text} />
              </p>
            </li>
          ))}
        </ol>
      );
    case "callout": {
      const s = calloutStyles[block.tone];
      return (
        <div className={`flex gap-3 rounded-2xl border p-4 sm:p-5 ${s.box}`}>
          {s.icon}
          <div className="space-y-1">
            <p className="font-semibold text-slate-900 dark:text-white">{block.title}</p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <Rich text={block.text} />
            </p>
          </div>
        </div>
      );
    }
    case "cost":
      return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <p className="px-5 py-3 bg-slate-900 text-white text-sm font-semibold">{block.title}</p>
          <dl className="divide-y divide-slate-200 dark:divide-slate-800">
            {block.lines.map((line) => (
              <div key={line.label} className="flex items-start justify-between gap-4 px-5 py-3">
                <dt className="text-sm text-slate-700 dark:text-slate-300">
                  {line.label}
                  {line.detail && <span className="block text-xs text-slate-500 dark:text-slate-400">{line.detail}</span>}
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-slate-900 dark:text-white whitespace-nowrap">{line.value}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-4 px-5 py-4 bg-blue-50 dark:bg-blue-950/40">
              <dt className="text-sm font-bold text-blue-900 dark:text-blue-200">{block.total.label}</dt>
              <dd className="text-base font-bold tabular-nums text-blue-900 dark:text-blue-200 whitespace-nowrap">{block.total.value}</dd>
            </div>
          </dl>
          {block.note && <p className="px-5 py-3 text-xs text-slate-500 dark:text-slate-400">{block.note}</p>}
        </div>
      );
    case "stats":
      return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {block.items.map((s) => (
            <div key={s.label} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <p className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-400">{s.value}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      );
    case "route":
      return <RouteDiagram {...block} />;
    case "links":
      return (
        <div className="space-y-3">
          <p className="text-sm font-bold text-slate-900 dark:text-white">{block.title}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {block.items.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-400 transition-colors"
                >
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400">
                    {l.label}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                  <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

type Props = {
  guide: PageGuideData;
  /**
   * Render the FAQ list and its FAQPage schema. Route pages pass false and merge
   * guide.faqs into their own FAQ accordion, so the page outputs one FAQPage schema.
   */
  showFaqs?: boolean;
};

/** Long-form guide with a table of contents, rendered entirely on the server. */
export default function PageGuide({ guide, showFaqs = true }: Props) {
  const reviewed = new Date(`${guide.reviewed}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <section className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0 max-w-4xl space-y-12 text-slate-900 dark:text-slate-100">
          <header className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">{guide.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{guide.title}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Reviewed by the JCD Forwarder operations team · <time dateTime={guide.reviewed}>{reviewed}</time>
            </p>
            <Paragraphs text={guide.intro} className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed" />
          </header>

          {/* Table of contents for small screens */}
          <nav aria-label="On this page" className="lg:hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-sm font-bold mb-3">On this page</p>
            <ol className="space-y-2 text-sm list-decimal pl-5">
              {guide.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-blue-700 dark:text-blue-400 hover:underline">
                    {s.h2}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{section.h2}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </section>
          ))}

          {showFaqs && guide.faqs.length > 0 && (
            <section id="faq" className="scroll-mt-24 space-y-5">
              <JsonLd schema={buildFaqPageSchema(guide.faqs)} />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                {guide.faqs.map((f) => (
                  <details key={f.question} className="group px-5 py-4">
                    <summary className="cursor-pointer text-sm sm:text-base font-semibold">{f.question}</summary>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sticky table of contents for large screens */}
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="text-sm font-bold mb-3">On this page</p>
            <ol className="space-y-2.5 text-sm">
              {guide.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400">
                    {s.h2}
                  </a>
                </li>
              ))}
              {showFaqs && guide.faqs.length > 0 && (
                <li>
                  <a href="#faq" className="text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400">
                    FAQs
                  </a>
                </li>
              )}
            </ol>
          </nav>
        </aside>
      </div>
    </section>
  );
}
