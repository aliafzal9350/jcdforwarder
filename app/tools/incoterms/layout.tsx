import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/tools/incoterms", buildMetadata({
  title: "Incoterms 2020 Decision & Comparison Guide",
  description:
    "Compare EXW, FOB, CIF, DDU, and DDP terms to see who pays for shipping, who handles customs, and where risk transfers between you and your Chinese supplier.",
  path: "/tools/incoterms",
}));

export default function IncotermsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). */}
      <KeywordSeoContent path="/tools/incoterms" promoteMapH1 />
    </>
  );
}
