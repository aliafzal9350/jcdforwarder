import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Chinese Origin Hubs & Export Gateways",
  description:
    "Explore JCD Forwarder's 7 Chinese sourcing hubs: factory pickup coverage, port and airport gateways, and consolidation at our 5,000 m² leased warehouse in Shenzhen.",
  path: "/origins",
});

export default function OriginsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
