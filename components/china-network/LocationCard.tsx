import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Factory, MapPin, Ship } from "lucide-react";
import type { NetworkLocation } from "@/data/china-network";

const PHOTO_DIR = path.join(process.cwd(), "public", "images", "china-network");
const PHOTO_EXTENSIONS = ["webp", "jpg", "jpeg", "png"];

/** Public URL of the office photo for a city, or null until one is added (checked at build time). */
function officePhoto(slug: string): string | null {
  for (const ext of PHOTO_EXTENSIONS) {
    if (fs.existsSync(path.join(PHOTO_DIR, `${slug}.${ext}`))) return `/images/china-network/${slug}.${ext}`;
  }
  return null;
}

export default function LocationCard({ location }: { location: NetworkLocation }) {
  const photo = officePhoto(location.slug);
  const hq = location.isHeadquarters;

  return (
    <article
      id={`location-${location.slug}`}
      className={`scroll-mt-28 flex flex-col overflow-hidden rounded-2xl border bg-white dark:bg-slate-900 shadow-sm ${
        hq ? "border-orange-300 dark:border-orange-900/70 ring-1 ring-orange-200/60 dark:ring-orange-900/40" : "border-slate-200 dark:border-slate-800"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {photo ? (
          <Image
            src={photo}
            alt={`JCD Forwarder office in ${location.city}, ${location.province}`}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          // Shown until the real office photo is added (see data/china-network.ts).
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0b2547] to-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.18),transparent_55%)]" />
            <span
              aria-hidden="true"
              className="absolute -right-2 -bottom-6 text-[7.5rem] leading-none font-black text-white/[0.07] select-none"
            >
              {location.cityZh}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                <MapPin className="h-3.5 w-3.5" />
                {location.province} · {location.provinceZh}
              </div>
              <div className="mt-1 text-3xl font-black tracking-tight">
                {location.city} <span className="text-lg font-bold text-slate-400">{location.cityZh}</span>
              </div>
            </div>
          </div>
        )}
        <span
          className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${
            hq ? "bg-brand-orange text-white" : "bg-white/95 text-blue-700 dark:bg-slate-950/90 dark:text-blue-300"
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          {location.role}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{location.heading}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{location.summary}</p>

        <div className="space-y-3 text-xs">
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <Factory className="h-3.5 w-3.5 text-blue-600" /> Goods commonly shipped
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {location.industries.map((i) => (
                <li key={i} className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-1 text-slate-700 dark:text-slate-300">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <Ship className="h-3.5 w-3.5 text-blue-600" /> Nearest export gateways
            </div>
            <p className="text-slate-600 dark:text-slate-400">{location.gateways.join(" · ")}</p>
          </div>
        </div>

        {location.originHref && (
          <Link
            href={location.originHref}
            className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
          >
            Shipping from {location.city}: ports, transit times and costs
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}
