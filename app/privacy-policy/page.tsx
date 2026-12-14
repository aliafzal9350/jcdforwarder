import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";
import { CLARITY_PROJECT_ID } from "@/lib/clarity";

// Bump this whenever the policy text changes.
const LAST_UPDATED = CLARITY_PROJECT_ID ? "14 December 2026" : "7 December 2026";

const { credentials, facility, contact } = SITE_CONFIG;

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${credentials.legalNameEn} (JCD Forwarder) collects, uses and protects personal information, including cookies, the website chat assistant and Google AdSense advertising.`,
  path: "/privacy-policy",
});

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-36 space-y-3">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
        {children}
      </div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-blue-600 dark:text-blue-400 hover:underline break-words"
    >
      {children}
    </a>
  );
}

const MAIL = (
  <a
    href={`mailto:${contact.email}?subject=Privacy%20Request`}
    className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
  >
    {contact.email}
  </a>
);

const TOC = [
  ["who-we-are", "Who we are"],
  ["information-we-collect", "Information we collect"],
  ["how-we-use", "How we use information"],
  ["cookies", "Cookies and local storage"],
  ["advertising", "Advertising (Google AdSense)"],
  ["sharing", "Who we share information with"],
  ["transfers", "International transfers"],
  ["retention", "How long we keep information"],
  ["security", "Security"],
  ["your-rights", "Your privacy rights"],
  ["children", "Children"],
  ["third-party-sites", "Third-party websites"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
] as const;

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-16 pb-16 border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-4">
            <Link className="hover:underline" href="/">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Privacy Policy</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Privacy Policy</h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              This policy explains what personal information JCD Forwarder collects when you visit jcdforwarder.com or ask us to
              ship cargo, why we collect it, who we share it with, and the choices you have, including how advertising cookies work on this site.
            </p>
            <p className="text-xs text-slate-400">Last updated: {LAST_UPDATED}</p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <nav aria-label="Contents" className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">Contents</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside text-slate-600 dark:text-slate-400">
            {TOC.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline">{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <Section id="who-we-are" title="1. Who we are">
          <p>
            jcdforwarder.com is operated by <strong>{credentials.legalNameEn}</strong> ({credentials.legalNameZh}), trading as{" "}
            <strong>JCD Forwarder</strong> (&quot;JCD&quot;, &quot;we&quot;, &quot;us&quot;). We are the company responsible for
            (the &quot;controller&quot; or &quot;personal information handler&quot; of) the personal information described in this policy.
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Registered address: {facility.hqAddressEn}</li>
            <li>NVOCC filing number: {credentials.nvoccLicenseNumber} (Shenzhen Municipal Transportation Bureau)</li>
            <li>Email: {MAIL}</li>
            <li>Phone / WhatsApp: {contact.phoneDisplay}</li>
          </ul>
          <p>
            This policy covers this website and the enquiries and shipments that come through it. It does not cover third-party
            platforms we also use, such as Alibaba.com, WhatsApp, LinkedIn, Facebook or Instagram, which have their own privacy policies.
          </p>
        </Section>

        <Section id="information-we-collect" title="2. Information we collect">
          <h3 className="font-bold text-slate-900 dark:text-white">Information you give us</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Quote and contact requests:</strong> your name, company name, phone number, email address, and cargo details such as
              product description, weight, volume, origin and destination. Our quote forms do not send this information to our servers.
              They open your own email app or WhatsApp with the message filled in, and we receive it only when you choose to send it.
            </li>
            <li>
              <strong>Chat assistant:</strong> the messages you type into the chat window on this site. See &quot;Our chat assistant&quot; below.
            </li>
            <li>
              <strong>Messages:</strong> anything you send us by email, WhatsApp, phone, or through our social media and Alibaba pages.
            </li>
            <li>
              <strong>Shipment information</strong> when you become a customer: shipper and consignee names, addresses and contact details,
              commercial invoices, packing lists, HS codes, customs and tax identifiers (for example EORI, VAT or importer numbers), Amazon FBA
              shipment IDs, and payment and billing records. Customs authorities and carriers require this information to move your cargo.
            </li>
          </ul>

          <h3 className="font-bold text-slate-900 dark:text-white pt-2">Our chat assistant</h3>
          <p>
            The chat window on this site is an automated assistant, not a person. When you send a message, our server passes it, together
            with the earlier messages in the same conversation, to our AI service provider{" "}
            <ExternalLink href="https://groq.com/privacy-policy">Groq, Inc.</ExternalLink> (United States) to generate a reply.
            We do not save chat conversations on our own systems, and the conversation is cleared when you restart the chat or close the page.
            Please do not type passwords, payment details or other sensitive information into the chat. To reach a person, use WhatsApp or email.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white pt-2">Information collected automatically</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Server logs:</strong> our web server records each request&apos;s IP address, browser type, device, page requested,
              referring page and time. We use these logs to keep the site running, secure it and fix errors.
            </li>
            <li>
              <strong>Website analytics:</strong> we use Google Analytics to understand how visitors use this site, for example which pages
              are viewed, how long visits last, the type of device and browser, the approximate location (country or city, derived from your
              IP address) and how you arrived at the site. Google Analytics does not give us your name or contact details, and we do not use
              it to identify you. You can opt out with the{" "}
              <ExternalLink href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out browser add-on</ExternalLink>.
            </li>
            {CLARITY_PROJECT_ID && (
              <li>
                <strong>Microsoft Clarity:</strong> we use heatmaps and session recordings to see how visitors interact with the site.
                Clarity records activity such as clicks, scrolling and navigation. We mask content in our contact and quote forms,
                support chat, shipment tracking and document generators. See the{" "}
                <ExternalLink href="https://privacy.microsoft.com/privacystatement">Microsoft Privacy Statement</ExternalLink>.
              </li>
            )}
            <li>
              <strong>Cookies and similar technologies</strong>, described in section 4, including analytics cookies and advertising cookies set by Google and its partners.
            </li>
          </ul>

          <h3 className="font-bold text-slate-900 dark:text-white pt-2">Our online tools</h3>
          <p>
            The volumetric, container loading, flight route and unit calculators, and the proforma invoice and packing list generators,
            run entirely in your browser. We do not receive or store what you type into them. The World Seaport Map loads map images from
            CARTO and OpenFreeMap, so those providers receive your IP address when you use the map.
          </p>
        </Section>

        <Section id="how-we-use" title="3. How we use information">
          <ul className="list-disc pl-5 space-y-1">
            <li>To answer your enquiries, including through the chat assistant, and to prepare freight quotes (legal basis: steps taken at your request before a contract).</li>
            <li>To book, ship, clear customs for and deliver your cargo, and to invoice you (legal basis: performance of our contract with you).</li>
            <li>To meet customs, tax, export-control, sanctions and anti-fraud obligations, and to keep records required by law (legal basis: legal obligation).</li>
            <li>To run, secure and improve this website (legal basis: our legitimate interests).</li>
            <li>To measure how the website is used with Google Analytics (legal basis: your consent where required, otherwise our legitimate interests).</li>
            <li>To show advertising on this website, including personalised ads where you have agreed (legal basis: your consent where required, otherwise our legitimate interests).</li>
            <li>To send you service updates. We send marketing messages only where you have agreed or where the law allows, and you can opt out at any time.</li>
          </ul>
          <p>We do not use your information for automated decision-making that has legal or similarly significant effects on you.</p>
        </Section>

        <Section id="cookies" title="4. Cookies and local storage">
          <p>Cookies are small text files that a website stores in your browser. Local storage works in a similar way. This site uses:</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white">
                <tr>
                  <th className="p-3 font-bold">Name</th>
                  <th className="p-3 font-bold">Set by</th>
                  <th className="p-3 font-bold">Purpose</th>
                  <th className="p-3 font-bold">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-mono text-xs">NEXT_LOCALE (cookie), jcd_locale (local storage)</td>
                  <td className="p-3">JCD Forwarder</td>
                  <td className="p-3">Remembers whether you chose English or Chinese. Strictly necessary for the feature you selected.</td>
                  <td className="p-3">12 months</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-xs">_ga, _ga_HNM3GQ57KS</td>
                  <td className="p-3">Google Analytics</td>
                  <td className="p-3">Distinguish visitors and sessions so we can count page views and see how the site is used.</td>
                  <td className="p-3">Up to 2 years</td>
                </tr>
                {CLARITY_PROJECT_ID && (
                  <tr>
                    <td className="p-3 font-mono text-xs">_clck, _clsk</td>
                    <td className="p-3">Microsoft Clarity</td>
                    <td className="p-3">Recognise return visits and connect page views into a session, subject to your cookie settings.</td>
                    <td className="p-3">Up to 1 year</td>
                  </tr>
                )}
                <tr>
                  <td className="p-3 font-mono text-xs">Google advertising cookies (for example IDE, DSID, __gads, __gpi)</td>
                  <td className="p-3">Google and its advertising partners</td>
                  <td className="p-3">Serve and measure ads, limit how often you see an ad, prevent fraud and, with your consent, personalise ads.</td>
                  <td className="p-3">Up to 13 months</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-xs">Consent cookies (for example FCCDCF, FCNEC)</td>
                  <td className="p-3">Google consent management</td>
                  <td className="p-3">Remember your cookie and advertising choices.</td>
                  <td className="p-3">Up to 13 months</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            If you are in the European Economic Area, the United Kingdom or Switzerland, analytics and advertising cookies are off by default
            and are only used after you consent. You can change your choice at any time with the &quot;Privacy and cookie settings&quot; link at the bottom of every page.
            You can also block or delete cookies in your browser settings. If you do, some features may not work and ads will be less relevant.
          </p>
        </Section>

        <Section id="advertising" title="5. Advertising (Google AdSense)">
          <p>
            We use Google AdSense to show ads on this website. Third-party vendors, including Google, use cookies to serve ads based on your
            prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to
            you based on your visits to this site and/or other sites on the internet. Third parties may also place and read cookies in your
            browser, or use web beacons, to collect information when ads are served on this website.
          </p>
          <p>
            To learn how Google uses information from sites that show its ads, see{" "}
            <ExternalLink href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites or apps that use our services
            </ExternalLink>
            . Google&apos;s own privacy policy is at{" "}
            <ExternalLink href="https://policies.google.com/privacy">policies.google.com/privacy</ExternalLink>.
          </p>
          <p>You can opt out of personalised advertising:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              For Google ads, visit <ExternalLink href="https://adssettings.google.com">Google Ads Settings</ExternalLink>.
            </li>
            <li>
              For other participating vendors, visit{" "}
              <ExternalLink href="https://www.aboutads.info/choices/">www.aboutads.info/choices</ExternalLink> (United States) or{" "}
              <ExternalLink href="https://www.youronlinechoices.eu/">www.youronlinechoices.eu</ExternalLink> (Europe).
            </li>
          </ul>
          <p>
            Other ad networks and vendors certified by Google may also serve ads on this site through Google. You can see the full list of these
            companies, with links to their websites and privacy policies, in our cookie consent window or in{" "}
            <ExternalLink href="https://support.google.com/admanager/answer/9012903">Google&apos;s list of ad technology providers</ExternalLink>.
            If you opt out, you will still see ads, but they will not be based on your interests.
          </p>
        </Section>

        <Section id="sharing" title="6. Who we share information with">
          <p>We do not sell your personal information for money. To provide our services we share it with:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Logistics partners:</strong> airlines, shipping lines, railway operators, trucking and courier companies, warehouses, destination agents and Amazon fulfilment centres that handle your cargo.</li>
            <li><strong>Customs brokers and government authorities:</strong> Chinese export customs, destination customs and tax authorities, as required to clear and deliver your shipment.</li>
            <li><strong>Service providers:</strong> our chat assistant provider (Groq, Inc.), email and messaging providers (including WhatsApp, operated by Meta), web hosting, and payment and banking providers, who process information for us.</li>
            <li>
              <strong>Analytics {CLARITY_PROJECT_ID ? "providers" : "provider"}:</strong> Google provides Google Analytics.
              {CLARITY_PROJECT_ID && " Microsoft provides Clarity heatmaps and session recordings."}
            </li>
            <li><strong>Advertising partners:</strong> Google and its certified partners, as described in section 5.</li>
            <li><strong>Others when required:</strong> courts, regulators or law enforcement where the law requires it, or to protect our rights, our customers or the public.</li>
            <li><strong>A buyer of our business</strong>, if we are involved in a merger or sale, subject to this policy.</li>
          </ul>
          <p>
            Under some US state laws (for example California), letting advertising partners use cookies for personalised ads can count as
            &quot;sharing&quot; or &quot;selling&quot; personal information. You can opt out using the &quot;Privacy and cookie settings&quot; link,
            Google Ads Settings, or a Global Privacy Control signal in your browser.
          </p>
        </Section>

        <Section id="transfers" title="7. International transfers">
          <p>
            We are based in the People&apos;s Republic of China, and our staff, systems and records are located there. Chat messages are
            processed by our chat assistant provider in the United States, and website analytics and advertising data by Google, which
            may process it in the United States and other countries. International shipping also means your information is sent to the
            countries your cargo passes through or is delivered to. Where the law requires it, for example under the EU and UK GDPR or
            China&apos;s Personal Information Protection Law, we use appropriate safeguards for these transfers, such as the transfer being
            necessary to perform your shipping contract, or standard contractual clauses.
          </p>
        </Section>

        <Section id="retention" title="8. How long we keep information">
          <ul className="list-disc pl-5 space-y-1">
            <li>Enquiries that do not lead to a shipment: up to 24 months after our last contact, then deleted.</li>
            <li>Shipment, customs, invoice and accounting records: for the periods required by Chinese customs, tax and accounting laws, and as long as needed to handle claims or disputes.</li>
            <li>Chat conversations: not stored by us after the reply is sent.</li>
            <li>Server logs: up to 12 months.</li>
            <li>Google Analytics data: up to 14 months, then deleted automatically by Google.</li>
            {CLARITY_PROJECT_ID && (
              <li>Microsoft Clarity data: recordings are generally kept for 30 days. Heatmap data and some recordings may be kept for up to 9 months.</li>
            )}
            <li>Cookies: as shown in the table in section 4.</li>
          </ul>
        </Section>

        <Section id="security" title="9. Security">
          <p>
            We use reasonable technical and organisational measures to protect personal information, including HTTPS encryption on this website
            and access controls on our systems. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.
          </p>
        </Section>

        <Section id="your-rights" title="10. Your privacy rights">
          <p>Depending on where you live, you may have the right to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>access the personal information we hold about you and receive a copy;</li>
            <li>correct inaccurate information;</li>
            <li>ask us to delete your information;</li>
            <li>object to or restrict how we use it, including for direct marketing;</li>
            <li>receive your information in a portable format;</li>
            <li>withdraw consent at any time, without affecting earlier processing;</li>
            <li>opt out of the &quot;sale&quot; or &quot;sharing&quot; of personal information and of targeted advertising (US state laws);</li>
            <li>complain to your local data protection authority.</li>
          </ul>
          <p>
            These rights come from laws such as the EU and UK GDPR, the California Consumer Privacy Act and China&apos;s Personal Information
            Protection Law. To use them, email {MAIL}. We will reply within 30 days. We may need to confirm your identity first,
            and we will not treat you differently for using your rights.
          </p>
        </Section>

        <Section id="children" title="11. Children">
          <p>
            This website is for businesses and adult importers. It is not directed to children under 16, and we do not knowingly collect their
            personal information. If you believe a child has given us personal information, contact us and we will delete it.
          </p>
        </Section>

        <Section id="third-party-sites" title="12. Third-party websites">
          <p>
            This site links to other websites and apps, including WhatsApp, LinkedIn, Facebook, Instagram, Alibaba.com, Google Maps and
            carrier tracking pages. We are not responsible for their privacy practices. Please read their privacy policies before giving them information.
          </p>
        </Section>

        <Section id="changes" title="13. Changes to this policy">
          <p>
            We may update this policy from time to time. When we do, we will change the &quot;Last updated&quot; date at the top of this page.
            If we make significant changes, we will make them clear on this website.
          </p>
        </Section>

        <Section id="contact" title="14. Contact us">
          <p>For any question about this policy or your personal information, contact:</p>
          <address className="not-italic rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-1 text-sm">
            <div className="font-bold text-slate-900 dark:text-white">{credentials.legalNameEn}</div>
            <div>{facility.hqAddressEn}</div>
            <div>Email: {MAIL}</div>
            <div>Phone / WhatsApp: {contact.phoneDisplay}</div>
            <div className="pt-2">
              Or use our <Link href="/contact" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">contact page</Link>.
            </div>
          </address>
        </Section>
      </div>
    </div>
  );
}
