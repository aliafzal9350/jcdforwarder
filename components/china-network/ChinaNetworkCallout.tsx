import Link from "next/link";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { NETWORK_LOCATIONS, NETWORK_CITY_LIST, SHENZHEN_WAREHOUSE_SQM } from "@/data/china-network";

type Props =
  /** Sea freight to a destination country (route pages). */
  | { context: "sea"; countryName: string }
  /** Amazon FBA first-leg page. */
  | { context: "fba" };

const SQM = SHENZHEN_WAREHOUSE_SQM.toLocaleString("en-US");

/**
 * Internal link to /china-network for pages where the China side of the shipment matters
 * (US, UK and European sea freight routes, and Amazon FBA first-leg).
 */
export default function ChinaNetworkCallout(props: Props) {
  const title =
    props.context === "sea"
      ? `Your sea freight to ${props.countryName} starts with our own teams in China`
      : "Your FBA first leg is prepared by our own team in China";
  const body =
    props.context === "sea"
      ? `Before a container sails for ${props.countryName}, JCD staff in ${NETWORK_CITY_LIST} collect and check the cargo at origin. LCL orders from several suppliers can be combined in our ${SQM} m² Shenzhen warehouse, which our own team runs, so they ship as one consignment with one set of paperwork.`
      : `Cartons are counted, labelled with FNSKU and carton labels, and palletised to Amazon's rules in our ${SQM} m² Shenzhen warehouse, run by our own team. Our teams in Guangzhou, Yiwu, Foshan and Dongguan coordinate collection from suppliers across southern and eastern China.`;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-[#0b2547] p-6 sm:p-8 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(56,189,248,0.14),transparent_50%)]" />
        <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
          <div className="lg:col-span-3 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 px-3 py-1 text-[11px] font-semibold text-blue-300">
              <MapPin className="h-3.5 w-3.5" /> China operations network
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{body}</p>
            <Link
              href="/china-network"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-sky-200 hover:underline"
            >
              See JCD&apos;s five company-operated locations in China
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
            {NETWORK_LOCATIONS.map((l) => (
              <li
                key={l.slug}
                className={`rounded-xl border px-3 py-2.5 ${
                  l.isHeadquarters ? "border-orange-500/40 bg-orange-500/10 col-span-2 sm:col-span-1 lg:col-span-2" : "border-slate-700 bg-slate-800/60"
                }`}
              >
                <div className="flex items-center gap-1.5 text-sm font-bold">
                  {l.isHeadquarters && <Building2 className="h-3.5 w-3.5 text-orange-400" />}
                  {l.city} <span className="text-xs font-semibold text-slate-400">{l.cityZh}</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  {l.isHeadquarters ? `Head office · ${SQM} m² warehouse` : l.province}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
