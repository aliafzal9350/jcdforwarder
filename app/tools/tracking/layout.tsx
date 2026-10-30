import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Track Your Cargo & Express Shipments",
  description:
    "Enter your tracking code or waybill number to open it on the carrier's tracking page, or ask JCD's Shenzhen dispatch team for a status update on WhatsApp.",
  path: "/tools/tracking",
});

export default function TrackingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
