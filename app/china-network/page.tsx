import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Ship,
  ShieldCheck,
  Truck,
  Warehouse,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";
import { NETWORK_LOCATIONS, NETWORK_CITY_LIST, SHENZHEN_WAREHOUSE_SQM } from "@/data/china-network";
import { TARGET_ROUTES } from "@/data/routes";
import { JsonLd, createBreadcrumbSchema } from "@/components/seo/JsonLd";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";
import ChinaNetworkMap from "@/components/china-network/ChinaNetworkMap";
import LocationCard from "@/components/china-network/LocationCard";
import { keywordMetadata, requireKeywordSeo } from "@/lib/keyword-seo";

const PATH = "/china-network";
const SQM = SHENZHEN_WAREHOUSE_SQM.toLocaleString("en-US");

export const metadata: Metadata = keywordMetadata(PATH);

const CARGO_STEPS = [
  {
    icon: Truck,
    title: "Collection from your supplier",
    text: "Your supplier delivers to our nearest team, or we collect from the factory, in any of our five cities or anywhere else in China.",
  },
  {
    icon: ClipboardCheck,
    title: "Checks and labelling",
    text: "Cartons are counted and checked against your order, and shipping marks, carton labels and Amazon FNSKU labels are applied where needed.",
  },
  {
    icon: Layers,
    title: "Consolidation in Shenzhen",
    text: "Orders from different suppliers can be combined in our Shenzhen warehouse, with up to 7 days of free storage, or shipped straight from the nearest port.",
  },
  {
    icon: Ship,
    title: "Export clearance and departure",
    text: "We clear Chinese export customs, and the cargo leaves by sea, air, rail or express from the port or airport that suits your route.",
  },
];

const MARKET_LINKS = [
  {
    title: "Sea freight from China to the USA",
    href: "/routes/shipping-from-china-to-usa",
    text: "FCL and LCL sea freight to US ports, with door-to-door DDP delivery and customs handled.",
  },
  {
    title: "Sea freight from China to the UK",
    href: "/routes/shipping-from-china-to-uk",
    text: "Containers and LCL to Felixstowe and other UK ports, with UK customs clearance and VAT included.",
  },
  {
    title: "Sea freight from China to Europe",
    href: "/routes/shipping-from-china-to-germany",
    text: "Sailings to Rotterdam, Antwerp and Hamburg for Germany, the Netherlands, France and the rest of the EU.",
    more: [
      { label: "Netherlands", href: "/routes/shipping-from-china-to-netherlands" },
      { label: "France", href: "/routes/shipping-from-china-to-france" },
    ],
  },
  {
    title: "Amazon FBA first-leg shipping",
    href: "/services/amazon-fba-logistics",
    text: "FNSKU labelling, palletising and delivery to Amazon fulfilment centres in the US, UK and EU.",
  },
];

export default function ChinaNetworkPage() {
  const seo = requireKeywordSeo(PATH);
  const { facility } = SITE_CONFIG;

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "About Us", url: `${SITE_CONFIG.url}/about-us` },
    { name: "China Operations Network", url: `${SITE_CONFIG.url}${PATH}` },
  ]);

  const locationsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "JCD Forwarder company-operated locations in China",
    numberOfItems: NETWORK_LOCATIONS.length,
    itemListElement: NETWORK_LOCATIONS.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Place",
        name: `JCD Forwarder ${l.city}${l.isHeadquarters ? " (head office and warehouse)" : ""}`,
        url: `${SITE_CONFIG.url}${PATH}#location-${l.slug}`,
        address: {
          "@type": "PostalAddress",
          ...(l.isHeadquarters ? { streetAddress: facility.hqAddressEn, postalCode: facility.postalCode } : {}),
          addressLocality: l.city,
          addressRegion: l.province,
          addressCountry: "CN",
        },
        ...(l.isHeadquarters
          ? { geo: { "@type": "GeoCoordinates", latitude: facility.coordinates.lat, longitude: facility.coordinates.lng } }
          : {}),
      },
    })),
  };

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={locationsSchema} />

      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-16 lg:pb-20 border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/40 via-slate-950 to-slate-950 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/about-us" className="hover:underline">About Us</Link>
            <span>/</span>
            <span className="text-slate-300">China Network</span>
          </nav>

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/30 px-3 py-1 text-xs font-semibold text-blue-300">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              <span>JCD Forwarder China Operations Network</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">{seo.h1}</h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              JCD Forwarder runs its own locations in {NETWORK_CITY_LIST}, staffed by our own team. Our head office
              and a {SQM} m² warehouse are in Shenzhen, so your cargo is collected, checked and prepared for export by
              the same company that ships it.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl("Hello JCD Forwarder, I would like a quote. My suppliers are in: ")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Get a Quote on WhatsApp</span>
              </a>
              <a
                href="#network-map"
                className="flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-6 py-3.5 text-sm font-bold text-slate-200 transition-all"
              >
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>View the Network Map</span>
              </a>
            </div>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800/80">
              <div>
                <dt className="sr-only">Locations</dt>
                <dd className="text-3xl font-black text-white">{NETWORK_LOCATIONS.length}</dd>
                <dd className="text-xs text-slate-400 mt-1">Company-operated locations</dd>
              </div>
              <div>
                <dt className="sr-only">Warehouse</dt>
                <dd className="text-3xl font-black text-orange-400">{SQM} m²</dd>
                <dd className="text-xs text-slate-400 mt-1">Shenzhen warehouse, our own team</dd>
              </div>
              <div>
                <dt className="sr-only">Provinces</dt>
                <dd className="text-3xl font-black text-blue-400">2</dd>
                <dd className="text-xs text-slate-400 mt-1">Provinces: Guangdong &amp; Zhejiang</dd>
              </div>
              <div>
                <dt className="sr-only">Established</dt>
                <dd className="text-3xl font-black text-emerald-400">2015</dd>
                <dd className="text-xs text-slate-400 mt-1">Founded in Shenzhen</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. MAP */}
      <section id="network-map" className="scroll-mt-24 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 mb-8 max-w-3xl">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Network Map</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Where Our Teams Operate in China</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Four of our locations are in the Pearl River Delta in Guangdong, China&apos;s largest manufacturing and
            export region. The fifth is in Yiwu, Zhejiang, home to the world&apos;s largest small-commodities market.
            For suppliers anywhere else, we collect and ship through{" "}
            <Link href="/origins" className="font-semibold text-blue-700 dark:text-blue-400 hover:underline">
              seven main origin hubs
            </Link>
            .
          </p>
        </div>
        <ChinaNetworkMap />
      </section>

      {/* 3. LOCATIONS */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/60 border-t border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10 max-w-3xl">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Locations</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Our Five Operating Locations</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Each location is run by JCD Forwarder staff, not a subcontracted agent, and works with the factories and
              markets around it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NETWORK_LOCATIONS.map((l) => (
              <LocationCard key={l.slug} location={l} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHENZHEN WAREHOUSE */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 text-xs font-bold">
              <Warehouse className="h-3.5 w-3.5" /> Shenzhen Warehouse
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              About {SQM} m² of Warehouse Space in Shenzhen, Run by Our Own Team
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Our Shenzhen warehouse is leased general logistics space of about {SQM} m² in the same building as our
              head office in Bao&apos;an District. It is operated by JCD Forwarder&apos;s own staff, who receive supplier
              deliveries, check and label cartons, build pallets and consolidate orders before export.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {facility.warehouseServices.map((srv) => (
                <li key={srv} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-600" /> Facility at a Glance
            </h3>
            <dl className="space-y-3 text-sm">
              {[
                ["Warehouse area", `About ${SQM} m² (leased)`],
                ["Warehouse type", "General logistics warehouse"],
                ["Operated by", "JCD Forwarder's own team"],
                ["Free consolidation storage", "Up to 7 days"],
                ["Shenzhen Bao'an Airport (SZX)", "About 12 km"],
                ["Shekou & Yantian container terminals", "About 35 km"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                  <dd className="font-semibold text-right text-slate-900 dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-xs space-y-1">
              <div className="font-bold text-slate-900 dark:text-white">Warehouse address</div>
              <address className="not-italic text-slate-600 dark:text-slate-300 leading-relaxed">{facility.hqAddressEn}</address>
              <div className="text-slate-400 font-mono">{facility.hqAddressZh}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW CARGO MOVES */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/60 border-t border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 mb-10 max-w-3xl">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">From Factory to Departure</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">How Your Cargo Moves Through Our Network</h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARGO_STEPS.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-black text-slate-300 dark:text-slate-700">0{i + 1}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">{step.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. MARKETS (internal links) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 mb-10 max-w-3xl">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Destinations</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Ship from Our Network to Your Market</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Cargo collected by our teams in China ships door to door to {TARGET_ROUTES.length} countries. These are
            our most-used routes.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MARKET_LINKS.map((m) => (
            <div key={m.href} className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:border-blue-400 transition-colors">
              <div className="h-10 w-10 mb-4 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                {m.href.includes("amazon") ? <Plane className="h-5 w-5" /> : <Ship className="h-5 w-5" />}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                <Link href={m.href} className="hover:text-blue-700 dark:hover:text-blue-400">
                  {m.title}
                </Link>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex-1">{m.text}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                <Link href={m.href} className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 hover:underline">
                  View route <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {m.more?.map((x) => (
                  <Link key={x.href} href={x.href} className="text-slate-500 dark:text-slate-400 hover:text-blue-700 hover:underline">
                    {x.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Keyword-map H2/H3 sections and FAQs (copy lives in lib/keyword-seo-content.ts). */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <KeywordSeoContent path={PATH} />
      </div>

      {/* 7. CALL TO ACTION */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black">Ship with a Forwarder That Has Its Own Team in China</h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto">
            Tell us where your suppliers are and where the goods are going. Our dispatch desk in Shenzhen replies with
            an all-inclusive quote, usually within 2 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-xl bg-white text-blue-600 hover:bg-blue-50 px-7 py-4 text-sm font-bold shadow-lg transition-all hover:scale-105"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Our Team</span>
            </Link>
            <a
              href={getWhatsAppUrl("Hello JCD Forwarder, I would like a quote. My suppliers are in: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-blue-800 hover:bg-blue-900 text-white border border-blue-400 px-7 py-4 text-sm font-bold transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Our Dispatch Desk</span>
            </a>
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs text-blue-200">
            <ShieldCheck className="h-3.5 w-3.5" /> NVOCC filing {SITE_CONFIG.credentials.nvoccLicenseNumber} · {SITE_CONFIG.credentials.legalNameEn}
          </p>
        </div>
      </section>
    </div>
  );
}
