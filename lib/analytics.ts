/**
 * Google Analytics 4 (property "jcdforwarder.com", web stream G-HNM3GQ57KS).
 * Loaded from app/layout.tsx. Page views for client-side navigations are recorded by GA4's
 * enhanced measurement ("page changes based on browser history events"), which is on by default.
 */
export const GA_MEASUREMENT_ID = "G-HNM3GQ57KS";

// EEA, UK and Switzerland: consent is required before analytics/ad cookies (GDPR, ePrivacy).
// Google Consent Mode v2 defaults these regions to "denied"; Google's consent message
// (AdSense Privacy & messaging) updates the choice once the visitor answers.
const CONSENT_REQUIRED_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV",
  "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
];

/** Inline bootstrap: consent defaults first, then the GA4 config. Runs before gtag.js loads. */
export const GA_BOOTSTRAP = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
  region: ${JSON.stringify(CONSENT_REQUIRED_REGIONS)}, wait_for_update: 500
});
gtag('consent', 'default', {
  ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'
});
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');
`;
