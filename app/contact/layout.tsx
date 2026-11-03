import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/contact", buildMetadata({
  title: "Contact JCD Forwarder | Direct Dispatch & RFQ Desk",
  description:
    "Reach JCD Forwarder's 24/7 dispatch desk directly by WhatsApp, phone, or email for freight quotes, booking support, and customs questions.",
  path: "/contact",
  absoluteTitle: true,
}));

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). */}
      <KeywordSeoContent path="/contact" promoteMapH1 />
    </>
  );
}
