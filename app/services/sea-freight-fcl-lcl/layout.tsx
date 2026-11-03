import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/services/sea-freight-fcl-lcl", buildMetadata({
  title: "Ocean Freight FCL & LCL Consolidation",
  description:
    "JCD Forwarder's ocean freight services: 20GP/40GP/40HQ/45HQ FCL container booking and weekly LCL consolidation from China's major ports.",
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
