/**
 * Google AdSense publisher ID, e.g. "ca-pub-1234567890123456", from NEXT_PUBLIC_ADSENSE_CLIENT.
 * Drives the AdSense script + verification meta tag (app/layout.tsx) and /ads.txt (app/ads.txt/route.ts).
 * Undefined until a well-formed ID is set, so nothing ad-related ships before the account exists.
 */
const raw = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

export const ADSENSE_CLIENT = raw && /^ca-pub-\d{16}$/.test(raw) ? raw : undefined;
