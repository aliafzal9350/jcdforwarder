import { ADSENSE_CLIENT } from "@/lib/adsense";

// Authorizes Google to sell ad space on this domain. f08c47fec0942fa0 is Google's fixed TAG certification ID.
export function GET() {
  if (!ADSENSE_CLIENT) {
    return new Response("Not found", { status: 404 });
  }
  const publisherId = ADSENSE_CLIENT.replace(/^ca-/, "");
  return new Response(`google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
