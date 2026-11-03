import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { withKeywordSeo } from "@/lib/keyword-seo";
import KeywordSeoContent from "@/components/seo/KeywordSeoContent";

export const metadata: Metadata = withKeywordSeo("/tools/proforma-invoice-generator", buildMetadata({
  title: "Free Proforma & Commercial Invoice Generator",
  description:
    "Generate a compliant international proforma or commercial invoice with automated subtotal calculation, freight apportionment, Incoterms, and printable PDF export.",
  path: "/tools/proforma-invoice-generator",
}));

export default function ProformaInvoiceGeneratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Keyword-map H2/H3 sections and internal links (copy lives in lib/keyword-seo-content.ts). FAQs off: this page already has its own FAQ section. */}
      <KeywordSeoContent path="/tools/proforma-invoice-generator" promoteMapH1 showFaqs={false} />
    </>
  );
}
