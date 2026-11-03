import type { Metadata } from "next";
import { keywordMetadata } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

const PATH = "/services/ddp-shipping";

// Title + keywords come from the keyword map; the hand-written description is kept.
export const metadata: Metadata = keywordMetadata(PATH, {
  description:
    "JCD Forwarder's Delivered Duty Paid (DDP) shipping from China: all-inclusive door-to-door freight with duties, taxes, and customs clearance prepaid.",
});

export default function DdpShippingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links, rendered on the server.
          FAQs are off because page.tsx already has its own FAQ section (and schema);
          add any new DDP questions there so the page keeps a single FAQPage schema. */}
      <KeywordSeoContent path={PATH} promoteMapH1 showFaqs={false} />
    </>
  );
}
