import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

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
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). */}
      <KeywordSeoContent path="/services/sea-freight-fcl-lcl" promoteMapH1 />
    </>
  );
}
