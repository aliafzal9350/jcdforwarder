import Image from "next/image";
import { CHINA_MAP, PRD_MAP } from "@/components/china-network/chinaMapGeometry";
import { NETWORK_LOCATIONS, NETWORK_CITY_LIST, type NetworkCitySlug } from "@/data/china-network";

// Land shapes are static SVG files (public/images/china-network, built by scripts/build-china-map.mjs)
// so the browser caches them; markers and labels are drawn inline on top, in the same viewBox.

const LABEL = "fill-slate-800 font-semibold";
const HALO = "stroke-white [paint-order:stroke]";
const PROVINCE_LABEL = `fill-blue-800/70 text-[15px] font-semibold uppercase tracking-[0.18em] max-sm:hidden ${HALO}`;

/** Label placement in the Pearl River Delta detail map (dx/dy from the marker, text anchor). */
const PRD_LABELS: Record<Exclude<NetworkCitySlug, "yiwu">, { dx: number; dy: number; anchor: "start" | "end" }> = {
  guangzhou: { dx: 12, dy: -10, anchor: "start" },
  foshan: { dx: -12, dy: 20, anchor: "end" },
  dongguan: { dx: 12, dy: -8, anchor: "start" },
  shenzhen: { dx: 14, dy: 18, anchor: "start" },
};

function Marker({ x, y, hq, r }: { x: number; y: number; hq?: boolean; r: number }) {
  return (
    <g>
      {hq && <circle cx={x} cy={y} r={r * 2.1} className="fill-orange-500/20" />}
      <circle
        cx={x}
        cy={y}
        r={r}
        className={`${hq ? "fill-brand-orange" : "fill-blue-600"} stroke-white`}
        strokeWidth={r * 0.45}
      />
    </g>
  );
}

/**
 * Map of JCD's five company-operated locations: China (standard boundaries, with the South China
 * Sea islands inset) plus a Pearl River Delta detail, where four of the five cities sit within ~100 km.
 */
export default function ChinaNetworkMap() {
  const { width, height, scsBox: scs, prdOnMain, cities } = CHINA_MAP;
  const yiwu = cities.yiwu;
  const shenzhen = NETWORK_LOCATIONS.find((l) => l.isHeadquarters)!;

  return (
    <figure className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* China */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-sky-50/70 p-3 sm:p-4">
          <div className="relative">
            <Image src={CHINA_MAP.src} alt="" width={width} height={height} unoptimized className="w-full h-auto" />
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="absolute inset-0 w-full h-full"
              role="img"
              aria-labelledby="china-map-title china-map-desc"
            >
              <title id="china-map-title">Map of JCD Forwarder&apos;s company-operated locations in China</title>
              <desc id="china-map-desc">
                {`JCD Forwarder operates in ${NETWORK_CITY_LIST}. Shenzhen is the head office and warehouse. Shenzhen, Guangzhou, Foshan and Dongguan are in the Pearl River Delta, Guangdong province; Yiwu is in Zhejiang province.`}
              </desc>

              <text x={yiwu[0] + 6} y={yiwu[1] + 62} className={PROVINCE_LABEL} strokeWidth={3}>
                Zhejiang
              </text>
              <text x={prdOnMain.x - 70} y={prdOnMain.y - 30} className={PROVINCE_LABEL} strokeWidth={3}>
                Guangdong
              </text>

              {/* Pearl River Delta: four locations, shown in detail in the panel beside this map */}
              <a href="#location-shenzhen" aria-label="Pearl River Delta locations: Shenzhen, Guangzhou, Foshan and Dongguan">
                <rect
                  x={prdOnMain.x - 8}
                  y={prdOnMain.y - 8}
                  width={prdOnMain.w + 16}
                  height={prdOnMain.h + 16}
                  rx={6}
                  className="fill-orange-500/10 stroke-brand-orange"
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
                {(["guangzhou", "foshan", "dongguan"] as const).map((c) => (
                  <circle key={c} cx={cities[c][0]} cy={cities[c][1]} r={3.6} className="fill-blue-600 stroke-white" strokeWidth={1.2} />
                ))}
                <circle cx={cities.shenzhen[0]} cy={cities.shenzhen[1]} r={4.6} className="fill-brand-orange stroke-white" strokeWidth={1.4} />
                <text
                  x={prdOnMain.x - 14}
                  y={prdOnMain.y + prdOnMain.h + 34}
                  textAnchor="end"
                  className={`${LABEL} text-[19px] max-sm:text-[34px] ${HALO}`}
                  strokeWidth={4}
                >
                  Pearl River Delta
                </text>
                <text
                  x={prdOnMain.x - 14}
                  y={prdOnMain.y + prdOnMain.h + 56}
                  textAnchor="end"
                  className={`fill-slate-600 text-[15px] max-sm:hidden ${HALO}`}
                  strokeWidth={4}
                >
                  4 locations, see detail
                </text>
              </a>

              {/* Yiwu */}
              <a href="#location-yiwu" aria-label="Yiwu, Zhejiang">
                <Marker x={yiwu[0]} y={yiwu[1]} r={7} />
                <text x={yiwu[0] - 14} y={yiwu[1] + 7} textAnchor="end" className={`${LABEL} text-[21px] max-sm:text-[38px] ${HALO}`} strokeWidth={4}>
                  Yiwu
                </text>
              </a>

              <text x={scs.x + scs.w - 6} y={scs.y + scs.h - 7} textAnchor="end" className="fill-slate-500 text-[10px]">
                South China Sea Islands
              </text>
            </svg>
          </div>
        </div>

        {/* Pearl River Delta detail */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-sky-50/70 p-3 sm:p-4 flex flex-col">
          <div className="flex items-center justify-between gap-2 px-1 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Pearl River Delta detail</span>
            <span className="text-[11px] text-slate-500">Guangdong province</span>
          </div>
          <div className="relative overflow-hidden rounded-xl">
            <Image src={PRD_MAP.src} alt="" width={PRD_MAP.width} height={PRD_MAP.height} unoptimized className="w-full h-auto" />
            <svg
              viewBox={`0 0 ${PRD_MAP.width} ${PRD_MAP.height}`}
              className="absolute inset-0 w-full h-full"
              role="img"
              aria-label="Detail map of the Pearl River Delta showing JCD Forwarder's locations in Shenzhen, Guangzhou, Foshan and Dongguan"
            >
              <text x={PRD_MAP.cities.hongkong[0]} y={PRD_MAP.cities.hongkong[1] + 4} textAnchor="middle" className="fill-slate-500 text-[13px] italic">
                Hong Kong
              </text>
              <text x={PRD_MAP.cities.macau[0] - 6} y={PRD_MAP.cities.macau[1] + 4} textAnchor="end" className="fill-slate-500 text-[13px] italic">
                Macau
              </text>

              {(Object.keys(PRD_LABELS) as (keyof typeof PRD_LABELS)[]).map((slug) => {
                const [x, y] = PRD_MAP.cities[slug];
                const label = PRD_LABELS[slug];
                const loc = NETWORK_LOCATIONS.find((l) => l.slug === slug)!;
                return (
                  <a key={slug} href={`#location-${slug}`} aria-label={`${loc.city}: ${loc.role}`}>
                    <Marker x={x} y={y} r={loc.isHeadquarters ? 8 : 6.5} hq={loc.isHeadquarters} />
                    <text x={x + label.dx} y={y + label.dy} textAnchor={label.anchor} className={`${LABEL} text-[18px] ${HALO}`} strokeWidth={4}>
                      {loc.city}
                    </text>
                    {loc.isHeadquarters && (
                      <text
                        x={x + label.dx}
                        y={y + label.dy + 18}
                        textAnchor={label.anchor}
                        className={`fill-orange-700 text-[13px] font-semibold ${HALO}`}
                        strokeWidth={4}
                      >
                        Head office &amp; warehouse
                      </text>
                    )}
                  </a>
                );
              })}
            </svg>
          </div>
          <p className="px-1 pt-3 text-xs text-slate-600 leading-relaxed">
            Four of our five locations sit within about 100 km of each other in the Pearl River Delta, close to the
            ports of Shekou, Yantian and Nansha and the airports of Shenzhen, Guangzhou and Hong Kong.
          </p>
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-brand-orange ring-2 ring-orange-500/25" />
          {shenzhen.city}: {shenzhen.role.toLowerCase()}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          Company-operated location
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-4 rounded-sm bg-blue-200" />
          Provinces and cities with a JCD location
        </span>
      </figcaption>
    </figure>
  );
}
