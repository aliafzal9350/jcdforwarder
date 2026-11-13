import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import PageGuide from "@/components/guide/PageGuide";
import { getGuide } from "@/data/guides";

export const metadata: Metadata = withKeywordSeo("/services/sea-freight-fcl-lcl", buildMetadata({
  title: "Ocean Freight FCL & LCL Consolidation",
  description:
    "Sea freight from China: FCL containers and weekly LCL from Shenzhen, Ningbo, Shanghai and Qingdao to 44 countries. Door-to-door DDP available. Free quote.",
  path: "/services/sea-freight-fcl-lcl",
}));

export default function SeaFreightFclLclLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Long-form guide with FAQs and FAQPage schema (content lives in data/guides/sea-freight.ts). */}
      <PageGuide guide={getGuide("/services/sea-freight-fcl-lcl")!} />
    </>
  );
}
