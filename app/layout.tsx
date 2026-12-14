import type { Metadata } from "next";
import Script from "next/script";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/data/siteConfig";
import { LanguageProvider } from "@/context/LanguageContext";
import { QuoteModalProvider } from "@/components/quote/QuoteModalContext";
import { QuoteWizardModal } from "@/components/quote/QuoteWizardModalLazy";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SupportChatWidget } from "@/components/chat/SupportChatWidgetLazy";
import { ActivityToast } from "@/components/activity/ActivityToastLazy";
import { JsonLd, createOrganizationSchema, createWebsiteSchema } from "@/components/seo/JsonLd";
import { MicrosoftClarity } from "@/components/analytics/MicrosoftClarity";
import { ADSENSE_CLIENT } from "@/lib/adsense";
import { CLARITY_PROJECT_ID } from "@/lib/clarity";
import { GA_BOOTSTRAP, GA_MEASUREMENT_ID } from "@/lib/analytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ogImage = { url: `${SITE_CONFIG.url}/images/og-default.jpg`, width: 1200, height: 630, alt: SITE_CONFIG.shortName };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.shortName} | China DDP Freight Forwarding & NVOCC Carrier`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  authors: [{ name: SITE_CONFIG.credentials.legalNameEn }],
  creator: SITE_CONFIG.credentials.legalNameEn,
  publisher: SITE_CONFIG.credentials.legalNameEn,
  alternates: { canonical: SITE_CONFIG.url },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.shortName} | Verified China Freight Forwarder & NVOCC Carrier`,
    description: SITE_CONFIG.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.shortName} | Verified China Freight Forwarder & NVOCC Carrier`,
    description: SITE_CONFIG.description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  // Server-rendered site-ownership tag for AdSense review (the script below is injected client-side).
  ...(ADSENSE_CLIENT && { other: { "google-adsense-account": ADSENSE_CLIENT } }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", "font-sans", inter.variable, geistMono.variable)}>
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <JsonLd schema={createOrganizationSchema()} />
        <JsonLd schema={createWebsiteSchema()} />
        {CLARITY_PROJECT_ID && <MicrosoftClarity projectId={CLARITY_PROJECT_ID} />}
        <LanguageProvider>
          <QuoteModalProvider>
            <Navbar />
            <main className="flex-1 w-full">{children}</main>
            <Footer />
            <QuoteWizardModal />
            <SupportChatWidget />
            <ActivityToast />
          </QuoteModalProvider>
        </LanguageProvider>
      </body>
      {/* Google Analytics 4: consent defaults + config first, then gtag.js once the page is idle
          (keeps it out of the load window PageSpeed measures). */}
      <Script id="ga4-bootstrap" strategy="afterInteractive">
        {GA_BOOTSTRAP}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="lazyOnload" />
      {/* AdSense + Google's consent message (Privacy & messaging), which the footer's cookie-settings button reopens. */}
      {ADSENSE_CLIENT && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
    </html>
  );
}
