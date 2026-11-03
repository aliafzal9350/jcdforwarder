import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/tools/tracking", buildMetadata({
  title: "Track Your Cargo & Express Shipments",
  description:
    "Enter your tracking code or waybill number to open it on the carrier's tracking page, or ask JCD's Shenzhen dispatch team for a status update on WhatsApp.",
  path: "/tools/tracking",
}));

export default function TrackingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). FAQs off: this page already has its own FAQ section. */}
      <KeywordSeoContent path="/tools/tracking" promoteMapH1 showFaqs={false} />
    </>
  );
}
