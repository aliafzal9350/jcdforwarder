import type { PageGuideData } from './types';

/**
 * Air freight from China guide (/services/air-freight).
 * Door-to-door times come from data/routes.ts. Lithium battery rules checked against the
 * 2026 IATA DGR state-of-charge change (UN 3481 at max 30% SoC from 1 January 2026).
 */
export const airFreightGuide: PageGuideData = {
  path: '/services/air-freight',
  eyebrow: 'Air freight from China guide',
  title: 'Air Freight from China: Transit Times, Costs and Battery Rules',
  reviewed: '2026-11-13',
  intro: `Air freight gets goods from a Chinese factory to almost any major market in about a week. It costs more than sea freight, but for urgent stock, product launches and small, valuable goods, that speed often pays for itself.

Below we explain how air freight from China works, how long it takes to the main destinations, how the price is calculated, and what you need to know about shipping products with lithium batteries, which is where most air shipments run into problems.`,
  sections: [
    {
      id: 'how-it-works',
      h2: 'How air freight from China works',
      blocks: [
        {
          type: 'image',
          src: '/images/guides/air-freighter-loading.webp',
          alt: 'Pallets of air cargo being loaded onto a cargo aircraft in China',
          width: 1200,
          height: 485,
          caption: 'Cargo is built onto airline pallets and loaded on freighters or in the hold of passenger flights.',
        },
        {
          type: 'p',
          text: `Air cargo from South China leaves mainly from **Shenzhen (SZX)**, **Guangzhou (CAN)** and **Hong Kong (HKG)**, and from **Shanghai Pudong (PVG)** in the east. It flies either on dedicated freighter aircraft or in the hold of passenger flights.

We book space under fixed agreements with airlines, so your cargo has a seat even in busy weeks. On the day of departure, your cartons are security-screened, built onto airline pallets and handed to the airline. After landing, they are cleared through customs and delivered by UPS, FedEx, DPD or truck, or taken straight to an Amazon warehouse.`,
        },
        {
          type: 'table',
          caption: 'JCD Forwarder air freight services',
          head: ['Service', 'Door-to-door time', 'How it works', 'Best for'],
          rows: [
            ['Priority Air DDP', '5–7 business days', 'Direct widebody flights from Shenzhen and Guangzhou', 'Urgent stock and launches'],
            ['Economy Air DDP', '8–12 business days', 'Routing via inland airports such as Zhengzhou and Nanchang, about 15–25% cheaper', 'Regular restocking'],
            ['Battery channel', '7–10 business days', 'Certified lithium battery routing via Hong Kong or Weihai', 'Electronics and battery products'],
          ],
        },
      ],
    },
    {
      id: 'transit-times',
      h2: 'Air freight transit times from China',
      blocks: [
        {
          type: 'table',
          caption: 'Door-to-door air freight times from China to main markets',
          head: ['Destination', 'Arrival airports', 'Door-to-door'],
          rows: [
            ['United Kingdom', 'London Heathrow', '5–7 days (via Guangzhou)'],
            ['United States', 'Los Angeles, Chicago, New York', '7–12 business days'],
            ['Canada', 'Vancouver, Toronto', '7–11 business days'],
            ['Germany', 'Frankfurt, Liège', '8–12 business days'],
            ['Netherlands', 'Amsterdam, Liège', '8–11 business days'],
            ['France', 'Paris CDG, Liège', '8–12 business days'],
            ['Australia', 'Sydney, Melbourne', '5–8 business days'],
            ['United Arab Emirates', 'Dubai DXB, Al Maktoum DWC', '5–8 business days'],
            ['Japan', 'Tokyo Narita and Haneda, Osaka', '3–5 business days'],
          ],
          note: 'From pickup in China to delivery, including customs clearance. The flight itself is only 4 to 14 hours; most of the time is spent on pickup, screening, connections and clearance.',
        },
      ],
    },
    {
      id: 'air-freight-cost',
      h2: 'How air freight cost from China is calculated',
      blocks: [
        {
          type: 'p',
          text: `Air freight is priced **per kilogram of chargeable weight**. Because aircraft run out of space before they run out of weight, airlines charge light, bulky cargo by its size. The chargeable weight is the higher of:`,
        },
        {
          type: 'list',
          items: [
            '**Actual weight:** what the cargo weighs on the scale, including packaging.',
            '**Volumetric weight:** length × width × height in cm ÷ 6,000. One cubic metre therefore counts as at least 167 kg.',
          ],
        },
        {
          type: 'cost',
          title: 'Worked example: chargeable weight for 20 cartons',
          lines: [
            { label: 'Carton size', value: '50 × 40 × 30 cm' },
            { label: 'Actual weight per carton', value: '8 kg' },
            { label: 'Volumetric weight per carton', value: '10 kg', detail: '50 × 40 × 30 ÷ 6,000' },
            { label: 'Chargeable weight per carton', value: '10 kg', detail: 'The higher of 8 kg and 10 kg' },
          ],
          total: { label: 'Chargeable weight for 20 cartons', value: '200 kg' },
          note: 'The shipment weighs 160 kg but is billed as 200 kg. Smaller, fuller cartons would bring the bill down.',
        },
        {
          type: 'links',
          title: 'Calculate it yourself',
          items: [
            { label: 'Volumetric weight calculator', href: '/tools/volumetric-calculator', text: 'Enter carton sizes and weights to get the chargeable weight.' },
            { label: 'Air freight time calculator', href: '/tools/air-freight-time-calculator', text: 'Estimate door-to-door air transit time to your destination.' },
          ],
        },
        { type: 'h3', text: 'What else affects the price' },
        {
          type: 'list',
          items: [
            '**Weight breaks.** The rate per kilo usually falls as the shipment grows, at steps such as 45, 100, 300, 500 and 1,000 kg.',
            '**Route and service.** Direct flights cost more than economy routings with a connection.',
            '**Fuel and security surcharges**, which airlines adjust regularly.',
            '**Season.** Space is tight before Chinese New Year and from October to December, when e-commerce volumes peak.',
            '**Duties and taxes** at destination, which are included in DDP prices.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Air or sea?',
          text: 'Compare the extra freight cost with what a delay would cost you. If running out of stock means lost sales or a lower Amazon ranking, air usually pays off for the first part of an order, with the rest following by sea. For heavy goods that can wait, sea is several times cheaper per unit.',
        },
      ],
    },
    {
      id: 'lithium-batteries',
      h2: 'Shipping products with lithium batteries by air',
      blocks: [
        {
          type: 'image',
          src: '/images/guides/air-cargo-flight.webp',
          alt: 'Cargo aircraft in flight above the clouds',
          width: 1200,
          height: 670,
        },
        {
          type: 'p',
          text: `Lithium batteries are classed as dangerous goods under the IATA Dangerous Goods Regulations, and many flights do not accept them at all. That is why we run a separate, certified battery channel. Before we can book, the factory must provide:`,
        },
        {
          type: 'list',
          items: [
            '**UN38.3 test summary** proving the battery passed the UN transport tests.',
            '**Safety data sheet (MSDS/SDS)** for the battery.',
            '**Battery details:** chemistry (lithium ion or lithium metal), watt-hour rating and how the battery is packed.',
            '**Packaging** that passes a 1.2-metre drop test, with the correct lithium battery mark on each carton.',
          ],
        },
        {
          type: 'table',
          caption: 'How lithium ion batteries are classified for air transport',
          head: ['How the battery travels', 'UN number', 'Main rule'],
          rows: [
            ['Battery on its own (power banks, spare batteries)', 'UN 3480', 'Cargo aircraft only; state of charge no more than 30%'],
            ['Packed with equipment (in the same box, not installed)', 'UN 3481', 'From 1 January 2026, state of charge no more than 30% for batteries above 2.7 Wh'],
            ['Contained in equipment (installed in the device)', 'UN 3481', 'Battery must be protected against short circuit and the device against switching on'],
          ],
          note: 'Simplified overview. Exact limits depend on watt-hours, quantity per package and the airline. We check every battery shipment before booking.',
        },
        {
          type: 'callout',
          tone: 'warning',
          title: 'Do not declare batteries as general cargo',
          text: 'Undeclared batteries are found at X-ray screening. The shipment is then stopped, can be returned or destroyed, and fines can follow. Tell us about any battery, however small, and we will route it correctly.',
        },
      ],
    },
    {
      id: 'process',
      h2: 'The air freight process, step by step',
      blocks: [
        {
          type: 'steps',
          items: [
            { title: 'Quote', text: 'Send us product, carton sizes, weights, pickup city, destination and whether there are batteries. We reply with an itemised quote, usually within 2 hours.' },
            { title: 'Pickup', text: 'Around Shenzhen we can often collect on the day you book. Cargo goes to our warehouse to be checked, weighed and measured.' },
            { title: 'Export customs and screening', text: 'We file the export declaration. The airline or a regulated agent X-rays and security-screens the cargo.' },
            { title: 'Air waybill and flight', text: 'The air waybill (AWB) is issued, the cargo is built onto airline pallets and flies. You receive the AWB number for tracking.' },
            { title: 'Pre-arrival data', text: 'Shipment data is sent to the destination before departure where required, such as ICS2 for the EU or ACAS for the US.' },
            { title: 'Clearance and delivery', text: 'After landing, the cargo is cleared, with duties and taxes paid on DDP, and delivered by courier, truck or to Amazon.' },
          ],
        },
      ],
    },
    {
      id: 'packing',
      h2: 'Packing tips for air cargo',
      blocks: [
        {
          type: 'list',
          items: [
            'Use carton sizes that fit your product closely. Empty space is paid for through volumetric weight.',
            'Keep cartons under 23 kg if they are going to Amazon or a parcel carrier.',
            'Put products on a pallet only when the shipment is large enough. A pallet adds weight and volume.',
            'Mark every carton with shipping marks and carton numbers (for example 1/20, 2/20) so nothing is left behind at transfer points.',
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How long does air freight from China take?',
      answer: 'Door to door, Priority Air DDP takes about 5 to 7 business days, Economy Air DDP about 8 to 12 business days and our battery channel about 7 to 10 business days, depending on destination.',
    },
    {
      question: 'How is air freight from China charged?',
      answer: 'Per kilogram of chargeable weight, which is the higher of actual weight and volumetric weight (length × width × height in cm ÷ 6,000). Rates also depend on route, service level, season and weight break.',
    },
    {
      question: 'What is the minimum for air freight?',
      answer: 'Airlines have a minimum charge per shipment, so air freight usually makes sense from about 45 kg. Below that, express courier is often cheaper and faster.',
    },
    {
      question: 'Is air freight cheaper than express courier?',
      answer: 'For shipments above roughly 50 to 100 kg, air freight is usually cheaper per kilogram than DHL, FedEx or UPS express. Express is better for samples and small parcels.',
    },
    {
      question: 'Can I ship power banks or lithium batteries by air from China?',
      answer: 'Yes, through our certified battery channel. Batteries need a UN38.3 test summary, a safety data sheet, approved packaging and labels. Batteries shipped on their own (UN 3480) and, since 1 January 2026, lithium ion batteries packed with equipment (UN 3481) must be at no more than 30% state of charge.',
    },
    {
      question: 'Does the price include import duty and taxes?',
      answer: 'On our DDP services, yes. Freight, customs clearance, import duty and VAT or GST are included in one price, so nothing is billed on arrival.',
    },
    {
      question: 'Can you deliver air freight to Amazon FBA warehouses?',
      answer: 'Yes. We check FBA labels and carton rules in China and deliver to Amazon fulfilment centres in the US, UK, EU, Canada, Australia, Japan and the UAE.',
    },
  ],
};
