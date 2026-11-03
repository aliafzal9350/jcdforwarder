import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/tools/volumetric-calculator", buildMetadata({
  title: "Volumetric Weight & Chargeable Freight Calculator",
  description:
    "Check whether carriers will bill your shipment by actual weight or volumetric space. Compare Air (1:6000), Courier (1:5000), and Ocean CBM side-by-side.",
  path: "/tools/volumetric-calculator",
}));

export default function VolumetricCalculatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). */}
      <KeywordSeoContent path="/tools/volumetric-calculator" promoteMapH1 />
    </>
  );
}
