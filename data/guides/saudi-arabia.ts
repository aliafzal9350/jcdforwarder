import type { PageGuideData } from './types';

/**
 * China -> Saudi Arabia guide.
 * Customs facts checked November 2026 (ZATCA, FASAH, SABER/SASO, 15% VAT, GCC tariff).
 * Transit times are JCD Forwarder service estimates (data/routes.ts).
 */
export const saudiArabiaGuide: PageGuideData = {
  path: '/routes/shipping-from-china-to-saudi-arabia',
  eyebrow: 'China to Saudi Arabia shipping guide',
  title: 'Shipping from China to Saudi Arabia: Freight, Customs and SABER',
  reviewed: '2026-11-13',
  intro: `China is Saudi Arabia's largest trading partner, and goods move between the two every day by sea through Jeddah and Dammam and by air into Riyadh and Jeddah. The freight itself is straightforward. What decides whether your shipment clears in hours or sits at the port for weeks is the paperwork, above all the **SABER certificates** that Saudi customs checks for almost every consignment.

This guide explains how long shipping from China to Saudi Arabia takes, which port to use, what duty and VAT you pay, and how SABER works, so your goods arrive on time and without surprise costs.`,
  sections: [
    {
      id: 'at-a-glance',
      h2: 'China to Saudi Arabia shipping at a glance',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '6–9 days', label: 'Air freight, door to door' },
            { value: '30–40 days', label: 'Sea freight, door to door' },
            { value: '3–6 days', label: 'Express courier' },
            { value: '15%', label: 'Saudi import VAT' },
          ],
        },
        {
          type: 'route',
          origin: 'Shenzhen · Ningbo · Shanghai',
          destination: 'Saudi Arabia',
          seaLabel: '30–40 days',
          seaVia: 'Jeddah (Red Sea) or Dammam (Arabian Gulf)',
          airLabel: '6–9 days',
        },
        {
          type: 'table',
          caption: 'Shipping options from China to Saudi Arabia',
          head: ['Mode', 'Door-to-door time', 'Best for'],
          rows: [
            ['Sea freight (FCL / LCL)', '30–40 days', 'Larger orders, heavy goods, building materials, furniture'],
            ['Air freight', '6–9 business days', 'Urgent stock, electronics, fashion, high-value goods'],
            ['Express courier', '3–6 business days', 'Samples and small parcels'],
          ],
          note: 'Times run from pickup in China to delivery and include customs clearance once SABER certificates are in place.',
        },
      ],
    },
    {
      id: 'sea-freight',
      h2: 'Sea freight from China to Saudi Arabia',
      blocks: [
        {
          type: 'image',
          src: '/images/guides/container-port-yard.webp',
          alt: 'Containers at a port terminal ready for shipping to Saudi Arabia',
          width: 1200,
          height: 474,
        },
        {
          type: 'p',
          text: `Saudi Arabia has two coasts, and choosing the right port saves days of trucking:

**Jeddah Islamic Port** on the Red Sea is the Kingdom's busiest port and the natural gateway for Jeddah, Makkah, Madinah and the western region. **King Abdulaziz Port in Dammam** on the Arabian Gulf serves the Eastern Province and is the usual choice for **Riyadh**, which is linked to Dammam by road and rail. **King Abdullah Port** north of Jeddah is a modern alternative on the Red Sea.

The ocean voyage from Shenzhen takes roughly **20 to 26 days to Jeddah** and **22 to 30 days to Dammam**. Door to door, including pickup in China, export customs, Saudi clearance and delivery, plan for **30 to 40 days**.`,
        },
        {
          type: 'callout',
          tone: 'info',
          title: 'Red Sea or Gulf?',
          text: 'Ships to Jeddah pass the Bab el-Mandeb strait at the southern end of the Red Sea. When security there is uncertain, some services are adjusted at short notice. Dammam, reached through the Strait of Hormuz, is the alternative for Riyadh and the east. We confirm the routing when we book your container.',
        },
        {
          type: 'p',
          text: `**LCL** (shared container) suits orders of roughly 2 to 15 CBM and is charged per cubic metre. Above that, a **20ft or 40ft container (FCL)** is usually cheaper per unit and faster, because the goods are sealed at your factory and not handled again until delivery.`,
        },
      ],
    },
    {
      id: 'air-freight',
      h2: 'Air freight from China to Saudi Arabia',
      blocks: [
        {
          type: 'image',
          src: '/images/guides/air-freighter-loading.webp',
          alt: 'Air cargo being loaded for a flight from China to Riyadh',
          width: 1200,
          height: 485,
        },
        {
          type: 'p',
          text: `Air cargo flies from **Guangzhou (CAN)**, **Shenzhen (SZX)** and **Hong Kong (HKG)** to **Riyadh (RUH)**, **Jeddah (JED)** and **Dammam (DMM)**. The flight takes about 8 to 9 hours; door to door, including customs clearance and delivery, allow **6 to 9 business days**.

Air freight is charged on chargeable weight: the higher of the actual weight and the volumetric weight (length × width × height in cm ÷ 6,000). Products with lithium batteries travel on our certified battery channel with a UN38.3 test summary and safety data sheet.`,
        },
      ],
    },
    {
      id: 'saber',
      h2: 'SABER certificates: the key to Saudi customs',
      blocks: [
        {
          type: 'p',
          text: `**SABER** is the online conformity platform of the Saudi Standards, Metrology and Quality Organization (**SASO**). Since 2018, Saudi customs only clears products that are registered on SABER. There are two certificates to know:`,
        },
        {
          type: 'table',
          caption: 'SABER certificates explained',
          head: ['Certificate', 'What it is', 'When you need it'],
          rows: [
            ['Product Certificate of Conformity (PCoC)', 'Confirms a product meets the Saudi technical regulation for its category, after assessment by a SASO-approved certification body', 'Once per product (usually valid for one year) for regulated goods such as electronics, toys and building materials'],
            ['Shipment Certificate (SCoC)', 'Links a specific shipment to the product certificates (or self-declarations) of the goods inside it', 'For every consignment, before it arrives in Saudi Arabia'],
          ],
          note: 'Products that are not covered by a technical regulation use a self-declaration in SABER instead of a third-party product certificate, but still need a shipment certificate.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Register the product in SABER', text: 'The Saudi importer (or its agent) registers each product with its HS code and technical details.' },
            { title: 'Get the product certificate', text: 'For regulated goods, a SASO-approved certification body reviews test reports and issues the PCoC. Unregulated goods use a self-declaration.' },
            { title: 'Request the shipment certificate', text: 'Before shipping, the SCoC is requested in SABER for the products and quantities in this consignment.' },
            { title: 'Ship and clear', text: 'The SCoC number goes on the customs declaration in FASAH, and customs checks it on arrival.' },
          ],
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Start SABER before the goods leave China',
          text: 'A shipment that arrives without valid SABER certificates cannot be cleared and starts building up storage charges at the port. Send us your product list and HS codes when you place the order, and we will check what each item needs before we book the freight.',
        },
      ],
    },
    {
      id: 'duty-and-vat',
      h2: 'Saudi import duty and VAT',
      blocks: [
        {
          type: 'p',
          text: `Saudi Arabia applies the **GCC Common Customs Tariff**. Most goods pay **5% customs duty** on the CIF value (goods plus freight and insurance), but some product groups have higher rates and some, such as many basic foods and medical items, are duty-free. The exact rate depends on the HS code, so we check it for every product.

On top of duty, **15% VAT** is charged on the CIF value plus duty. Customs duty and VAT are administered by the **Zakat, Tax and Customs Authority (ZATCA)**.`,
        },
        {
          type: 'cost',
          title: 'Worked example: SAR 50,000 of household goods by sea',
          lines: [
            { label: 'Goods value', value: 'SAR 50,000' },
            { label: 'Freight and insurance to Saudi Arabia', value: 'SAR 5,000' },
            { label: 'CIF value', value: 'SAR 55,000', detail: 'Goods + freight + insurance' },
            { label: 'Customs duty at 5%', value: 'SAR 2,750', detail: 'SAR 55,000 × 5%' },
            { label: 'VAT at 15%', value: 'SAR 8,662.50', detail: '(SAR 55,000 + SAR 2,750) × 15%' },
          ],
          total: { label: 'Duty and VAT payable', value: 'SAR 11,412.50' },
          note: 'Illustration only, assuming a 5% duty rate. Your rate depends on the HS code of each product.',
        },
        {
          type: 'p',
          text: `Low-value personal shipments up to **SAR 1,000** are generally exempt from customs duty, but VAT still applies. Commercial imports pay duty and VAT whatever the value.`,
        },
      ],
    },
    {
      id: 'customs-documents',
      h2: 'Documents and importer requirements',
      blocks: [
        {
          type: 'list',
          items: [
            '**Saudi Commercial Registration (CR)** for the importer, registered on **FASAH**, the national customs single window.',
            '**Commercial invoice** with full product descriptions, HS codes, quantities and values, matching the SABER records.',
            '**Packing list** with carton count, weights and dimensions.',
            '**Certificate of origin** showing the goods were made in China.',
            '**Bill of lading or air waybill.**',
            '**SABER shipment certificate** for the consignment, and product certificates where required.',
            '**Extra approvals** for some goods: SFDA for food, cosmetics and medical products; other authorities for restricted items.',
          ],
        },
        {
          type: 'p',
          text: `Consumer products sold in Saudi Arabia must also be **labelled in Arabic** (English can be added), and electrical goods must meet Saudi plug and voltage standards (230 V, 60 Hz). Once everything is in order, compliant shipments can clear quickly: ZATCA's target is to release goods within hours, and most standard shipments clear in one to three working days.`,
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'No Saudi company yet?',
          text: 'Commercial imports need a Saudi importer with a CR. If you are selling to a Saudi buyer, they normally act as importer. Tell us how your sale is set up before booking, and we will confirm whether the shipment can go door to door with duties and VAT included.',
        },
      ],
    },
    {
      id: 'amazon-sa',
      h2: 'Shipping to Amazon.sa and e-commerce in Saudi Arabia',
      blocks: [
        {
          type: 'p',
          text: `Amazon.sa runs fulfilment centres around **Riyadh, Jeddah and Dammam**; Amazon assigns the destination when you create your shipment plan. Stock must already be imported and cleared, carry Arabic labelling where required, and meet SABER rules, because Amazon will not accept non-compliant inventory. We prepare cartons and labels in China and deliver to the assigned fulfilment centre after clearance.`,
        },
        {
          type: 'links',
          title: 'Related services and tools',
          items: [
            { label: 'Sea freight from China', href: '/services/sea-freight-fcl-lcl', text: 'FCL and LCL explained, with container sizes and costs.' },
            { label: 'Air freight from China', href: '/services/air-freight', text: 'Transit times, chargeable weight and battery rules.' },
            { label: 'China HS code finder', href: '/tools/china-hs-code', text: 'Find the HS code that sets your duty rate and SABER category.' },
            { label: 'Amazon FBA shipping', href: '/services/amazon-fba-logistics', text: 'How we prepare stock for Amazon fulfilment centres.' },
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How long does shipping from China to Saudi Arabia take?',
      answer: 'Door to door, air freight takes about 6 to 9 business days, sea freight about 30 to 40 days and express courier about 3 to 6 business days. The ocean voyage alone is about 20 to 26 days to Jeddah and 22 to 30 days to Dammam.',
    },
    {
      question: 'Which port should I use: Jeddah or Dammam?',
      answer: 'Use Jeddah Islamic Port for Jeddah, Makkah, Madinah and the west. Use King Abdulaziz Port in Dammam for Riyadh and the Eastern Province, which saves a long truck journey across the country.',
    },
    {
      question: 'What is a SABER certificate?',
      answer: 'SABER is the Saudi conformity platform run by SASO. Regulated products need a Product Certificate of Conformity, and every consignment needs a Shipment Certificate before customs will clear it.',
    },
    {
      question: 'What is the import duty from China to Saudi Arabia?',
      answer: 'Most goods pay 5% customs duty on the CIF value under the GCC Common Customs Tariff, though some products have higher rates and some are duty-free. 15% VAT is then charged on the CIF value plus duty.',
    },
    {
      question: 'Do I need a commercial registration to import into Saudi Arabia?',
      answer: 'Yes. Commercial imports need a Saudi importer with a Commercial Registration (CR) registered on the FASAH customs platform. If you sell to a Saudi buyer, the buyer usually acts as importer.',
    },
    {
      question: 'Do products need Arabic labels in Saudi Arabia?',
      answer: 'Consumer products sold in Saudi Arabia must carry Arabic labelling; English can be added alongside. Amazon.sa also requires compliant labels before it accepts stock.',
    },
    {
      question: 'Is there a duty-free limit for small parcels to Saudi Arabia?',
      answer: 'Low-value personal shipments up to SAR 1,000 are generally exempt from customs duty, but 15% VAT still applies. Commercial imports pay duty and VAT regardless of value.',
    },
  ],
};
