import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/tools/shipping-unit-converter", buildMetadata({
  title: "Shipping & Freight Unit Converter",
  description:
    "Instantly convert weight, length, volume, and box sizes between metric (kg, cm, CBM) and imperial (lbs, inches, cu ft) units used in international trade.",
  path: "/tools/shipping-unit-converter",
}));

export default function ShippingUnitConverterLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). */}
      <KeywordSeoContent path="/tools/shipping-unit-converter" promoteMapH1 />
    </>
  );
}
