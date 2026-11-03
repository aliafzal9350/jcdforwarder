import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/services/rail-freight", buildMetadata({
  title: "China-Europe Railway Express (CR Express Landbridge)",
  description:
    "JCD Forwarder's China-Europe Rail Express service: block-train landbridge freight via Alashankou, Erenhot, and Manzhouli corridors to the EU and UK.",
  path: "/services/rail-freight",
}));

export default function RailFreightLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). */}
      <KeywordSeoContent path="/services/rail-freight" promoteMapH1 />
    </>
  );
}
