// Page copy for keyword-map pages. Headings come from data/keyword-seo-pages.json.
//
// - sections: keep each heading key exactly as written and replace "" with the paragraph.
// - faqs: questions are pre-filled from the keyword map; fill in the answer (a).
//   FAQs with an empty answer are not rendered and are not added to the FAQPage schema.
//   Where several questions are near-duplicates, keep one and delete the rest.
// - Headings with empty copy are hidden on the live site (preview them with showEmpty).
// Re-running scripts/convert_map.py does NOT overwrite this file.

export type PageContent = {
  intro?: string;
  sections?: Record<string, string>;
  faqs?: { q: string; a: string }[];
};

export const seoContent: Record<string, PageContent> = {
  "/": {
    intro: "",
    sections: {
      "China Freight Forwarder": "JCD Forwarder is the trading name of Shenzhen Jiechengda International Freight Forwarding Co., Ltd., a China freight forwarder founded in April 2015 and licensed as an NVOCC under number GD20240307220907. We help importers, wholesalers and Amazon sellers move goods from Chinese factories to their door, by air, sea, rail, truck or express courier.\n\nOur headquarters and our 5,000 m² leased general logistics warehouse, operated by our own team, are in Bao'an, Shenzhen, minutes from Shenzhen airport and the Hong Kong border. From there we cover seven origin hubs across China (Shenzhen, Guangzhou, Yiwu, Ningbo, Shanghai, Qingdao and Tianjin) and deliver to 44 destination countries.\n\nMost of our customers choose DDP (Delivered Duty Paid). That means one agreed price covers pickup, export customs, international freight, import clearance, duties, taxes and final delivery, so there are no surprise invoices when the goods arrive.",
      "China Shipping Agent": "A China shipping agent is your team on the ground in China. Instead of chasing several suppliers, trucking companies and customs brokers yourself, you give us the supplier contacts and we handle the rest.\n\nIn practice that means: collecting cargo from each factory, checking carton counts and labels when it arrives at our warehouse, preparing the export declaration, booking space with the airline or shipping line, and keeping you updated until the goods are delivered. You talk to one person on WhatsApp, phone or email, available 24/7 in English, Mandarin and Cantonese.",
      "China Import Freight Forwarder Near Me": "You do not need a forwarder in your own city to import from China. What matters is having a reliable team close to your suppliers. Our staff are based in Shenzhen and work with factories across Guangdong, Zhejiang, Jiangsu and Fujian, while you manage everything remotely by WhatsApp or email, from any country.",
      "Reliable Freight Forwarder China": "Reliability comes from contracts and procedures, not promises. We book ocean freight with major carriers such as COSCO, Evergreen, Maersk and Matson, and hold block-space agreements with airlines for air cargo, so space is available even in busy months.\n\nEvery shipment follows a written standard operating procedure: containers are sealed with ISO 17712 high-security seals, weights are verified (VGM) before loading, and pre-arrival filings such as US ISF or EU ICS2 are submitted on time so the cargo is not held at destination.",
      "International Freight Forwarder China": "We cover every main export route from China: direct flights from Shenzhen (SZX), Guangzhou (CAN), Hong Kong (HKG) and Shanghai (PVG); full-container and LCL sailings from Yantian, Shekou, Nansha, Ningbo, Shanghai and Qingdao; China-Europe block trains; cross-border trucking; and DHL, FedEx and UPS express for samples and urgent parcels.",
      "Professional Freight Forwarder China": "Most delays at customs are caused by paperwork. Our team prepares commercial invoices, packing lists and HS codes, checks product compliance before the goods leave China, and arranges UN38.3 and MSDS documents for lithium batteries. We also issue export customs documents your supplier can use to claim its export VAT rebate.",
      "Best China Shipping Agent": "There is no single best shipping agent for everyone, but the good ones share three things. First, they are licensed: ask for the company name and NVOCC or freight forwarding licence number, and check it. Second, they give you a written, itemized quote, so you can see exactly what is included. Third, they are easy to reach when something goes wrong.\n\nWe are happy to be checked on all three. Our NVOCC licence is GD20240307220907, every quote is itemized, and our rating on Alibaba is 4.7 out of 5 from 48 verified buyer reviews.",
      "Shipping Cost from China": "Shipping cost from China depends on five things: the transport mode, the chargeable weight or volume, the route, the season, and whether you want DDP delivery with duties included.\n\nAir freight is charged on chargeable weight, which is the higher of the actual weight and the volumetric weight (length × width × height in cm ÷ 6000). Sea LCL is charged per cubic metre (CBM), and FCL per container. Prices also rise in busy periods, especially in the weeks before Chinese New Year and in the autumn peak season before Christmas.\n\nTo get an exact price, send us the product, carton sizes, total weight, pickup city and destination. We usually reply with an all-inclusive quote within 2 hours.",
      "Cheap Shipping Agent in China": "The cheapest quote is not always the cheapest shipment. Low headline prices often leave out destination charges, customs fees or duties, which then appear on a separate invoice. We keep costs down in ways that do not create surprises later.",
      "Find Shipping Agent in China": "When you compare shipping agents in China, ask each one the same questions: Are you licensed? Do you have your own warehouse? Is the price door to door, and does it include duties and taxes? Who do I contact if the shipment is delayed? Clear written answers to these questions tell you more than any advertisement.",
      "Cheap Freight Forwarder China": "Three practical ways to lower your freight cost: consolidate goods from several suppliers into one shipment using our free 7-day warehouse storage; choose economy air or sea when your timeline allows; and plan shipments early so you avoid peak-season surcharges.",
    },
  },
  "/services/air-freight": {
    intro: "",
    sections: {
      "Air Freight from China": "Air freight from China is the right choice when speed matters more than cost: new product launches, stock-outs, high-value goods and seasonal items that must arrive on time. JCD Forwarder ships air cargo from Shenzhen (SZX), Guangzhou (CAN), Hong Kong (HKG) and Shanghai (PVG) to 44 destination countries, with main gateways including Liege, Los Angeles, London Heathrow and Frankfurt.\n\nWe offer three air services. Priority Air DDP uses direct widebody flights from Shenzhen and Guangzhou and delivers in about 5 to 7 business days. Economy Air DDP routes through inland airports such as Zhengzhou and Nanchang, costs about 15% to 25% less, and delivers in about 8 to 12 business days. Our certified battery channel via Hong Kong or Weihai handles lithium batteries and electronics in about 7 to 10 business days.",
      "Air Freight Cost from China": "Air freight cost from China is calculated per kilogram of chargeable weight, which is the higher of the actual weight and the volumetric weight. Airlines use a divisor of 6000: multiply length × width × height in cm and divide by 6000. That means 1 cubic metre of cargo is charged as at least 167 kg.\n\nThe rate per kilogram depends on the route, the service level, fuel surcharges and the season. DDP delivery adds import duty and taxes at destination, which we include in one price.",
      "Secure Air Freight for Luxury Goods from China": "For high-value goods, every carton is weighed, checked and photographed at our Shenzhen warehouse before departure. Where possible we use direct or priority flights to limit handling, and all-risk cargo insurance is available.",
      "Air Freight Quote from China": "To get an accurate air freight quote, send us the product description, carton sizes and number of cartons, total weight, pickup city and delivery address, and tell us whether the goods contain batteries. We reply with an itemized quote, normally within 2 hours.",
      "Air Freight Rates from China": "Air rates are not fixed. They change with fuel prices, airline capacity and demand, so every quote reflects current space and flight cut-offs.",
      "Air Freight Quotes from China": "",
      "Current Air Freight Rates from China": "Rates usually rise in the weeks before Chinese New Year, when factories rush to ship before closing, and again in the autumn peak season before Black Friday and Christmas. Booking a week or two ahead in these periods helps secure space.",
      "Cheap Air Freight from China": "The simplest ways to make air freight cheaper are to choose Economy Air DDP when you can wait a few extra days, to pack cartons tightly so volumetric weight stays low, and to combine orders from several suppliers into one shipment at our warehouse, using up to 7 days of free storage.",
      "Air Freight Forwarder China": "As an air freight forwarder in China we handle the full process: booking space under fixed block-space agreements, collecting cargo, X-ray and security screening, export customs, issuing the air waybill, building pallets to airline rules, and sending customs data to the destination before the aircraft lands. After landing, cargo is broken down, cleared and handed to UPS, FedEx, DPD or a bonded truck for delivery.",
      "Same-day Pickup Air Freight Forwarder in China": "Around Shenzhen, our drivers can often collect from factories on the day you book, so cargo reaches the warehouse in time for the next flight cut-off.",
      "China Air Freight Forwarder for Urgent Cargo": "For urgent cargo, such as a stock-out or a missed production deadline, Priority Air DDP uses direct widebody flights from Shenzhen and Guangzhou and delivers in about 5 to 7 business days. For samples and very small parcels, express courier with DHL, FedEx or UPS can be faster still.",
    },
    faqs: [
      { q: "How long does air freight from China take?", a: "Priority Air DDP takes about 5 to 7 business days, Economy Air DDP about 8 to 12 business days, and our battery channel about 7 to 10 business days, door to door." },
      { q: "How much does air freight from China cost?", a: "It is charged per kilogram of chargeable weight, the higher of actual and volumetric weight (L × W × H in cm ÷ 6000). The rate depends on route, service and season, so we confirm it in a written quote." },
      { q: "Is air freight still coming from China?", a: "Yes. We ship air cargo from Shenzhen, Guangzhou, Hong Kong and Shanghai every day on scheduled freighters and passenger aircraft." },
      { q: "Can I ship lithium batteries by air from China?", a: "Yes, on our certified battery channel via Hong Kong or Weihai. The factory must provide a UN38.3 test summary and an MSDS, and cartons must pass a 1.2-metre drop test and carry the correct battery labels." },
      { q: "When is air freight better than sea freight?", a: "Choose air when the goods are urgent, light or high in value. For heavy or bulky orders that can wait a few weeks, sea freight is usually much cheaper." },
    ],
  },
  "/services/sea-freight-fcl-lcl": {
    intro: "",
    sections: {
      "Sea Freight from China": "Sea freight is the most cost-effective way to ship larger orders from China. JCD Forwarder ships from China's main ports, including Yantian and Shekou in Shenzhen, Nansha in Guangzhou, Ningbo, Shanghai and Qingdao, with carriers such as COSCO, Evergreen, Maersk and Matson.\n\nYou can book a full container (FCL) when you have enough cargo, or share space in a consolidated container (LCL) and pay only for the cubic metres you use. As a licensed NVOCC (GD20240307220907), we issue our own bills of lading and manage the shipment from factory to final delivery, including DDP.",
      "Sea Freight Shipping from China": "Every FCL shipment follows our documented process: space is confirmed with the carrier, an empty container is delivered to your factory, cargo is loaded with weight evenly spread and secured, and the container is sealed with an ISO 17712 high-security seal. The gross weight is verified (VGM) at the terminal, export customs is cleared, and the bill of lading is issued once the vessel sails.\n\nBefore arrival we submit the required pre-arrival filings, such as US ISF (10+2) or EU ICS2, so the cargo can be released quickly.",
      "Shipping Cost by Sea from China": "Sea freight cost depends on FCL or LCL, the container size, the port pair, the season and any surcharges such as peak-season fees. LCL is charged per cubic metre (CBM); FCL is charged per container regardless of how full it is.",
      "How Long Does Sea Freight Take from China": "Port-to-port sea freight from China usually takes about 14 to 35 days depending on the destination: around 12 to 16 days to the US West Coast, 23 to 32 days to the UK and Northern Europe, and longer to the US East Coast. Door-to-door delivery adds time for loading, customs clearance and trucking at destination.",
      "Best Sea Freight Rates from China": "",
      "Sea Freight Transit Times from China": "Also plan for the time before the ship sails. Containers usually need to be at the port a few days before departure, and around Chinese New Year factories and trucking companies close for several weeks.",
      "Best Sea Freight Forwarding Services from China": "",
      "Sea Freight Forwarder China": "As your sea freight forwarder in China, we book space, arrange trucking from the factory, prepare export documents, track the vessel, and organise customs clearance and delivery at destination. If you need DDP, duties and taxes are included in your price.",
      "Cost of a Shipping Container from China": "The cost of a shipping container from China depends on the container type, the route and current market rates. As a guide to capacity, a 20GP holds about 28 CBM of cargo, a 40GP about 58 CBM, a 40HQ about 68 CBM and a 45HQ about 76 CBM. Our 3D container calculator shows how many of your cartons will fit.",
      "Current Cost of Shipping Container from China": "Container rates can change month to month with fuel prices, carrier capacity and seasonal demand, so we confirm a current all-in rate for each shipment rather than publishing a fixed price list.",
      "LCL Shipping from China": "LCL (Less than Container Load) is ideal when your order is too small for a full container. Suppliers deliver to our Shenzhen warehouse, where every carton is scanned, measured and weighed, checked for damage, and labeled, with FNSKU labeling available for Amazon sellers. Your cartons are then consolidated with other cargo going to the same port.\n\nYou get 7 days of free storage while other orders arrive, which makes it easy to combine goods from several factories into one shipment.",
      "Cheap FCL Shipping Agent Services from China": "Once your cargo fills most of a container, FCL is usually cheaper per unit than LCL. Many importers find the switch makes sense somewhere around 13 to 15 CBM, but it depends on the route, so we compare both options in your quote.",
    },
    faqs: [
      { q: "How long does sea freight from China take?", a: "Port-to-port transit is usually about 14 to 35 days depending on the destination port. Allow extra days for loading in China and customs clearance and delivery at destination." },
      { q: "How much is sea freight from China?", a: "It depends on FCL or LCL, the container size, the route and the season. LCL is billed per cubic metre and FCL per container. Contact us for a current all-in quote." },
      { q: "What is the difference between FCL and LCL?", a: "FCL means you book a whole container for your goods. LCL means your cartons share a container with other shippers and you pay by cubic metre. FCL is usually cheaper per unit for larger orders; LCL suits smaller ones." },
      { q: "How much cargo fits in a 40ft container?", a: "As a guide, a 40GP holds about 58 CBM and a 40HQ about 68 CBM of cargo. The exact amount depends on carton sizes and weight limits; our container calculator shows how your cartons will fit." },
    ],
  },
  "/services/amazon-fba-logistics": {
    intro: "",
    sections: {
      "Shipping from China to Amazon FBA Cost": "The cost of shipping from China to Amazon FBA depends on the marketplace you sell in, air or sea, the chargeable weight or volume, the duty on your products, and how much prep work your cartons need. We quote one all-in DDP price that covers freight, customs, duties, FBA prep and delivery to the fulfillment center, so you can calculate your margin before you order.\n\nTo keep FBA shipping costs down, many sellers send a small first batch by air to start selling quickly, and the main stock by sea to the same fulfillment center.",
      "Amazon Freight Forwarder China": "As an Amazon freight forwarder in China, we ship first-leg inventory from your factories to Amazon fulfillment centers in the US, UK, Europe, Canada and Japan. Delivery appointments are booked through Amazon's carrier systems (CARP / ISA), which helps avoid refused deliveries and extra fees.",
      "China Freight Forwarder Lost Amazon": "",
      "Amazon FBA Freight Forwarder China": "Amazon is strict about how inventory arrives, and each marketplace has its own rules. For example, in the US standard cartons should weigh no more than 50 lb (about 22.7 kg), while in the UK and EU the limit is 23 kg. Pallets must also match the marketplace: GMA 48 × 40 inch pallets for the US, 1,200 × 1,000 mm for the UK and EPAL 1,200 × 800 mm for the EU.\n\nWe check all of this in Shenzhen before the goods leave China, so problems are fixed early instead of at the Amazon dock.",
      "FBA Freight Forwarder China": "Our Shenzhen warehouse handles FBA prep before departure: FNSKU barcode labeling, replacing damaged factory cartons with strong export cartons, polybagging with suffocation warnings for apparel and soft toys, drop testing, and AQL quality inspection.",
      "China FBA Shipping Agent in Sea Freight": "For larger restocks, FBA sea freight is the lowest-cost option. We consolidate cartons from several suppliers into LCL or full containers. On arrival, the cargo is cleared, palletized to Amazon's rules and delivered to the fulfillment center on a booked appointment.",
      "FBA Freight Sea Forwarder in China": "",
      "China Shipping Agent FBA": "",
      "China FBA Freight Forwarder Logistics": "",
      "FBA Shipping DDP from China": "With FBA DDP shipping, we act as importer of record and pay duties and taxes for you, so in most cases you do not need your own customs bond or import registration in the destination country.",
      "Cheap Air Freight from China to Amazon": "For a lower-cost air option, Economy Air DDP routes through inland Chinese airports and is typically 15% to 25% cheaper than priority air, while still delivering straight to Amazon.",
    },
    faqs: [
      { q: "Can you label my products with FNSKU barcodes in China?", a: "Yes. Our Shenzhen warehouse applies FNSKU and carton labels, replaces damaged boxes and palletizes to Amazon's rules before the goods leave China." },
      { q: "Which Amazon marketplaces do you deliver to?", a: "We deliver first-leg inventory to Amazon fulfillment centers in the US, UK, Europe, Canada and Japan." },
      { q: "What is the maximum carton weight for Amazon FBA?", a: "In the US, standard cartons should not exceed 50 lb (about 22.7 kg). In the UK and EU the limit is 23 kg. Heavier cartons need team-lift or mechanical-lift labels." },
    ],
  },
  "/services/ddp-shipping": {
    intro: "",
    sections: {
      "DDP Shipping from China": "DDP (Delivered Duty Paid) shipping from China means one fixed price covers everything: supplier pickup, export customs in China, air or ocean freight, destination customs clearance, import duties and taxes, and final delivery to your address or an Amazon fulfillment center.\n\nDDP is popular with e-commerce sellers and first-time importers because it removes the two biggest unknowns in importing: the final landed cost and the customs paperwork. You agree the price before the goods ship, and you do not receive separate invoices from customs or the destination port.",
      "What Is DDP Shipping from China": "DDP is one of the Incoterms 2020 rules. It puts the most responsibility on the shipping side: the goods are delivered to the buyer's named address, cleared for import, with all duties and taxes paid.\n\nWith JCD Forwarder, our licensed entity acts as the importer of record for the clearance, so in most cases you do not need your own import licence, customs bond or foreign tax registration. Your goods simply arrive at your door.",
      "DDP Shipping Service from China": "Our DDP service follows five steps: collection from your suppliers and consolidation in Shenzhen (days 1 to 2), export customs declaration (day 2), air or ocean transport, customs pre-clearance and duty payment at destination, and final delivery by UPS, FedEx, DPD, DHL or Amazon's carrier system.",
      "Fast DDP Shipping Agent from China": "",
      "DDP Air Freight from China": "DDP air freight uses scheduled widebody freighters and typically delivers door to door in about 5 to 8 days. Customs data is sent before the aircraft lands so goods can be released quickly.",
      "Reliable DDP Shipping Agent from China": "",
      "Door to Door Shipping Agent in China": "As a door-to-door shipping agent, our drivers collect from factories in Guangdong, Zhejiang, Jiangsu and Fujian. At our Bao'an warehouse we count and check the cartons, replace damaged boxes, and palletize the goods before departure.",
      "DDP Shipping Agent in China": "",
      "Shipping from China and Custom Clearing Agent": "We combine freight and customs clearance in one service. Our brokers file the export declaration in China and submit electronic pre-clearance at destination before the goods arrive, then pay duties and VAT under our own bond.",
      "China Shipping Clearing Agent": "Because we file official export declarations, your Chinese supplier also receives the export documents it needs to claim its export VAT rebate.",
      "Best Door to Door Shipping Agent from China": "",
      "DDP Shipping Calculator": "",
    },
  },
  "/services/rail-freight": {
    intro: "",
    sections: {
      "China Railway Freight Forwarder": "As a China railway freight forwarder and contracted CR Express operator, JCD Forwarder ships containers on China-Europe block trains from hubs such as Xi'an, Chengdu, Chongqing, Zhengzhou, Wuhan, Yiwu, Changsha and Suzhou.",
      "Custom Railway Freight Forwarder in China": "",
      "Latvian Freight Forwarder LCL Rail China to Riga": "",
      "China Rail Freight Forwarder": "Rail freight is faster than ocean and costs less than air. Trains cross through Alashankou/Khorgos, Erenhot or Manzhouli and reach Poland and Germany in about 14 to 22 days on the rail leg, depending on the corridor.",
    },
  },
  "/services/trucking-freight": {
    intro: "",
    sections: {
      "LTL Freight Forwarder in China": "Our LTL (less than truckload) service consolidates smaller consignments from several suppliers into our hubs in Shenzhen, Yiwu or Ningbo, with daily departures and barcode-scanned sorting. It suits multi-supplier orders and shipments under about 10 CBM.",
    },
  },
  "/services/express-courier": {
    intro: "",
    sections: {
      "DHL Air Freight from China": "DHL Express Worldwide typically delivers in 2 to 4 business days and is a strong choice for the EU, the UK and the Middle East.",
      "Delivery Express/shipping Agent in China": "We handle the export paperwork, packaging checks and courier booking, and send you the tracking number as soon as the parcel leaves China.",
      "Custom Delivery Express/shipping Agent in China": "",
      "Express Shipping from China": "Express shipping from China uses our contracted DHL Express, FedEx and UPS accounts for samples, documents, spare parts and other urgent small shipments, with collection from your factory or our Shenzhen hub.",
      "How Long Does Express Shipping Take from China": "DHL Express and FedEx International Priority usually take 2 to 4 business days, UPS Worldwide Saver 3 to 5 business days, and our battery express channel via Hong Kong 4 to 6 business days.",
    },
  },
  "/routes/shipping-from-china-to-usa": {
    intro: "",
    sections: {
      "Air Freight from China to USA": "Air freight from China to the USA is the best choice when stock is urgent or the goods are light and valuable. Our general Air DDP service flies from Guangzhou (CAN), Shanghai (PVG), Hangzhou (HGH) and Nanchang (KHN) to Los Angeles (LAX), Chicago (ORD) and New York (JFK), and delivers door to door in about 8 to 12 business days, including customs clearance.\n\nProducts with lithium batteries, such as power banks and electronics, travel on a separate certified channel via Hong Kong (HKG) or the Weihai-Incheon sea-air route, with UN38.3 and MSDS documents checked before departure. This channel takes about 7 to 10 business days to Los Angeles.\n\nFinal delivery is made by UPS or FedEx, or straight into an Amazon fulfillment center.",
      "Freight Forwarder from China to USA": "As your freight forwarder from China to the USA, we manage the whole chain in one booking: factory pickup, warehouse checks in Shenzhen, Chinese export customs, air or ocean transport, US customs clearance and final delivery to your warehouse, your customer or Amazon.\n\nUS Customs and Border Protection (CBP) has strict filing rules, and missing one can delay a shipment for days. We handle them for you: the ISF (10+2) filing at least 24 hours before an ocean shipment leaves China, the customs bond required for formal entries, and product rules such as FDA registration for cosmetics, medical devices and food-contact items, and FCC certification for wireless electronics.",
      "Shipping Agent in China to USA": "Our shipping agents collect cargo from your suppliers in Guangdong, Zhejiang, Jiangsu and Fujian. At our Shenzhen warehouse every carton is counted, weighed and checked, and we send you photos before the goods leave China. If a supplier sends the wrong quantity or damaged cartons, it is fixed in China, not after the goods reach the US.",
      "DDP Shipping from China to USA": "With DDP (Delivered Duty Paid) shipping from China to the USA, we act as the importer for customs clearance and pay the duties, tariffs and fees for you. You agree one all-in price before the goods ship.\n\nThis matters more than ever. The US has suspended its $800 de minimis exemption, so low-value shipments no longer enter duty-free, and many Chinese products also carry additional Section 301 tariffs. A DDP price lets you know your true landed cost upfront instead of discovering duty bills on arrival.",
      "Shipping from China to US Cost": "The cost of shipping from China to the US depends on the weight and volume of your cargo, air or sea, the destination state, how fast you need it, and the duty rate for your products under the US tariff schedule. Because duty depends on the product's HS code, two shipments of the same size can have very different landed costs.\n\nWe quote an all-inclusive price that covers freight, US customs clearance, duties and delivery, normally within 2 hours of receiving your cargo details.",
      "Shipping Cost from China to USA per kg": "Air freight is priced per kilogram of chargeable weight. Chargeable weight is the higher of the actual weight and the volumetric weight, calculated as length × width × height in cm ÷ 6000. For example, ten cartons of 50 × 40 × 40 cm have a volumetric weight of about 133 kg, so if they weigh 90 kg in total you are charged for 133 kg. Packing cartons tightly can lower your cost per kg.",
      "Cost of Shipping from China to USA": "Beyond freight, the full cost of shipping from China to the USA includes US customs clearance, import duties and any extra tariffs on your product, the Merchandise Processing Fee, and final delivery. Our DDP quotes include all of these in one figure.",
      "Shipping Price from China to US": "Prices change through the year. They usually rise before Chinese New Year, when factories close for several weeks, and in the autumn peak season ahead of Black Friday and Christmas. Booking early in these periods helps secure space and better rates.",
      "Sea Freight from China to USA": "Sea freight from China to the USA is the lowest-cost option for larger orders. We offer two main services:\n\nFast ocean (Sea DDP via Matson or similar express lines): from Shenzhen Yantian, Dachan Bay, Shanghai and Ningbo to Long Beach and Los Angeles, about 12 to 14 days at sea and about 25 to 30 days door to door, with quick container pickup after arrival.\n\nStandard ocean (FCL and LCL): from Shenzhen, Ningbo, Shanghai and Qingdao to Los Angeles, Oakland, New York and Savannah, about 30 to 40 days door to door. This is the most economical option for bulk cargo.",
      "How Long Does Sea Freight Take from China to USA": "Typical port-to-port times are about 12 to 14 days from Shenzhen Yantian to Long Beach, 13 to 15 days from Shanghai to Los Angeles, and 26 to 30 days from Ningbo to New York / New Jersey. Door-to-door delivery adds time for loading in China, customs clearance and trucking in the US, so allow about 25 to 40 days in total depending on the service and the delivery address.",
      "Sea Freight Rates from China to USA": "Sea freight rates move with demand, fuel costs and carrier capacity, so we confirm a current rate for each shipment. For smaller loads, LCL lets you pay only for the cubic metres you use; once your cargo fills most of a container, a full container is usually cheaper per unit.",
      "Freight Forwarder China to USA Amazon": "We ship Amazon FBA inventory from China to US fulfillment centers such as ONT8 (Moreno Valley), LGB3 (Eastvale), LAX9 (Fontana), GYR2 (Phoenix), IND9 (Indianapolis), DFW7 (Dallas) and TEB9 (Somerset).\n\nBefore departure, our Shenzhen warehouse applies FNSKU and carton labels, checks that each box stays within Amazon's 23 kg carton limit, and builds pallets to Amazon US rules (GMA-style 48 × 40 inch pallets, no taller than 72 inches). Delivery appointments are booked through Amazon's carrier system, which helps avoid rejected deliveries and extra fees.",
    },
    faqs: [
      { q: "How much does shipping from China to US cost?", a: "It depends on weight, volume, air or sea, the US delivery address and the duty on your products. Send us your carton sizes, weight, product and pickup city, and we will reply with an all-inclusive DDP price, normally within 2 hours." },
      { q: "How long does air freight take from China to US?", a: "Our general Air DDP service takes about 8 to 12 business days door to door. Battery products on our certified channel take about 7 to 10 business days to Los Angeles." },
      { q: "How long is sea freight from China to USA?", a: "Fast ocean services take about 25 to 30 days door to door to the West Coast. Standard FCL and LCL take about 30 to 40 days, depending on the port and delivery address." },
      { q: "How to calculate shipping cost from China to USA?", a: "For air freight, multiply length × width × height in cm and divide by 6000 to get volumetric weight, then use the higher of volumetric and actual weight. For sea LCL, add up the cubic metres of all cartons. Our free volumetric calculator does this for you." },
      { q: "Do I still pay duty on small shipments from China to the US?", a: "Yes. The US has suspended its $800 de minimis duty-free exemption, so duties now apply to low-value shipments too. With DDP shipping, these duties are included in your quote." },
      { q: "Do I need a US customs bond or ISF filing?", a: "Formal commercial imports need a customs bond, and ocean shipments need an ISF (10+2) filing at least 24 hours before departure from China. On our DDP service we take care of both." },
    ],
  },
  "/routes/shipping-from-china-to-uk": {
    intro: "",
    sections: {
      "Your Shipping Agent in China for UK Imports": "JCD Forwarder is a shipping agent in China for UK importers, wholesalers and Amazon sellers. Our team in Shenzhen collects your goods from suppliers, checks them at our warehouse, handles Chinese export customs and ships them to the UK by air, sea, rail or express courier.\n\nOn arrival, cargo is cleared with HM Revenue & Customs (HMRC) through the Customs Declaration Service (CDS) and delivered by DPD or UPS, or straight to an Amazon UK fulfillment center. With DDP, UK import VAT and duty are included in your price.",
      "Sea Freight from China to UK": "Sea freight is the most economical way to ship larger orders from China to the UK. Containers leave Shenzhen Yantian, Ningbo and Shanghai for the Port of Felixstowe and London Gateway. The ocean voyage takes about 23 to 28 days, and door-to-door delivery about 40 to 45 days, including UK customs clearance and delivery.\n\nAfter arrival, cargo is unloaded at a bonded UK warehouse and either sent on as parcels by DPD or delivered on pallets to your warehouse or Amazon.",
      "How Sea Freight Rates Work: FCL vs LCL": "Sea freight rates to the UK depend on FCL or LCL, container size, the departure port and the season. LCL is charged per cubic metre, so it suits orders of a few cubic metres; once you can fill most of a container, FCL usually costs less per unit. We confirm current rates in every quote.",
      "Air Freight from China to UK": "Air freight is the fastest way to ship from China to the UK. General cargo flies from Guangzhou (CAN), Shenzhen (SZX) and Nanchang (KHN) to London Heathrow (LHR), with door-to-door delivery in about 5 to 7 days via Guangzhou or 7 to 10 days via Nanchang, including bonded customs clearance.\n\nFor lithium battery products we use a certified channel via Hong Kong (about 6 to 8 days) or the Weihai-Korea sea-air bridge (about 8 to 10 days), with UN38.3 and MSDS documents checked before departure.",
      "Economy Air Freight via Nanchang": "For lower-cost air freight, our economy routing through Nanchang (KHN) costs less than direct flights from Guangzhou and still delivers in about 7 to 10 days. Packing cartons tightly also helps, because air freight is charged on the higher of actual and volumetric weight.",
      "What Shipping from China to the UK Costs": "The cost of shipping from China to the UK depends on the transport mode, chargeable weight or volume, the season and your products. On top of freight, UK imports pay customs duty under the UK Global Tariff and 20% import VAT, calculated on the value of the goods plus freight, insurance and duty.\n\nOur DDP quotes include freight, clearance, duty and VAT in one price, so you know your landed cost before you ship.",
      "Container Sizes: 20GP, 40GP and 40HQ": "The cost of a container from China to the UK depends on the size (20GP, 40GP or 40HQ), the route, for example Shenzhen Yantian to Felixstowe (about 23 to 28 days at sea), and current market rates. As a guide, a 20GP holds about 28 CBM of cargo, a 40GP about 58 CBM and a 40HQ about 68 CBM. Our container loading calculator shows how your cartons will fit.",
      "How Air Freight Is Priced per kg": "Air freight to the UK is priced per kilogram of chargeable weight: the higher of the actual weight and the volumetric weight (length × width × height in cm ÷ 6000).\n\nFor example, 10 cartons of 50 × 40 × 40 cm weighing 12 kg each have an actual weight of 120 kg. Each carton has a volumetric weight of about 13.3 kg (50 × 40 × 40 ÷ 6000), so the shipment is charged on about 133 kg. Light, bulky goods are charged on volume, so tight packing lowers the price. Our volumetric weight calculator does this sum for you.",
      "DDP Shipping: Duty and VAT Included": "With DDP shipping from China to the UK, our side handles the import formalities and pays duty and VAT for you. UK commercial imports need an EORI number starting with \"GB\", a declaration through CDS, and products that meet UK rules, such as UKCA marking (or CE marking where it is still accepted) for electronics, toys and machinery. We check these points before the goods leave China.",
      "When a 40ft Container Saves Money": "A 40ft container is usually the most cost-effective option for large orders, because the price per cubic metre is lower than in a 20ft container. A 40HQ (high cube) adds about 30 cm of height and around 10 CBM of extra space, which suits light, bulky goods.",
      "Five Ways to Ship from China to the UK": "As your China to UK freight forwarder, we offer five services so you can match speed to budget: air (about 5 to 10 days), battery air (about 6 to 10 days), sea (about 40 to 45 days), China-Europe rail via the Channel Tunnel (about 45 to 50 days) and express courier (about 3 to 5 business days) for samples.",
      "Delivery to Amazon UK Fulfilment Centres": "For Amazon UK we deliver to fulfillment centers such as LBA4 (Doncaster), BHX4 (Coventry), LTN4 (Dunstable), MAN1 (Manchester), EDI4 (Dunfermline) and BRS1 (Bristol), with delivery appointments booked through Amazon's carrier system. UK Amazon pallets must be 1,200 × 1,000 mm and individual cartons no heavier than 23 kg.",
      "The Cheapest Way to Ship to the UK": "The cheapest way to ship from China to the UK is usually sea freight, followed by rail. Rail runs on China-Europe block trains from Yiwu, Chengdu and Chongqing and costs far less than air while being more stable than sea in busy seasons.",
    },
    faqs: [
      { q: "How long does air freight take from China to UK?", a: "About 5 to 7 days door to door via Guangzhou, or 7 to 10 days via Nanchang. Battery products take about 6 to 10 days on our certified channel." },
      { q: "How long is sea freight from China to UK?", a: "The ocean voyage takes about 23 to 28 days, and door-to-door delivery about 40 to 45 days including UK customs clearance." },
      { q: "How much does shipping cost from China to UK?", a: "It depends on weight, volume, transport mode and your products. UK imports also pay customs duty and 20% import VAT. Send us your cargo details for an all-inclusive DDP quote, normally within 2 hours." },
      { q: "Do I need an EORI number to import from China to the UK?", a: "Commercial imports into the UK need an EORI number starting with GB. You can apply for one free of charge on GOV.UK. If you do not have one yet, tell us when you ask for a quote and we will explain how your shipment can be cleared on our DDP service." },
      { q: "What import duty and VAT do I pay on goods from China to the UK?", a: "Customs duty is set by the UK Global Tariff and depends on the commodity code of your product. You can look up the rate on the GOV.UK Trade Tariff, or send us the product details and we will check it. Import VAT is 20%, charged on the value of the goods plus freight, insurance and duty. On our DDP service, duty and VAT are included in your quote." },
      { q: "Is there a duty-free limit for goods from China to the UK?", a: "Consignments worth £135 or less pay no customs duty, but 20% VAT still applies. Above £135, normal customs duty and import VAT are charged." },
      { q: "Can I reclaim the import VAT?", a: "UK VAT-registered businesses can usually reclaim import VAT, for example through postponed VAT accounting on their VAT return, when the goods are imported under their own EORI and VAT number. If you want to reclaim VAT, tell us before the goods ship so we can agree how the shipment is cleared." },
      { q: "Which UK ports and airports do you ship to?", a: "Sea containers arrive at the Port of Felixstowe or London Gateway. Air cargo lands at London Heathrow (LHR). After customs clearance, goods are delivered anywhere in the UK by DPD or UPS, or on pallets to your warehouse." },
      { q: "Can you deliver to Amazon UK fulfilment centres?", a: "Yes. We deliver to Amazon UK fulfilment centres such as LBA4 (Doncaster), BHX4 (Coventry), LTN4 (Dunstable), MAN1 (Manchester), EDI4 (Dunfermline) and BRS1 (Bristol), and book the delivery appointment. Pallets must be 1,200 × 1,000 mm and single cartons no heavier than 23 kg." },
      { q: "Can I ship lithium batteries from China to the UK?", a: "Yes, on our certified battery channel: by air via Hong Kong (about 6 to 8 days) or the Weihai-Korea sea-air route (about 8 to 10 days). Batteries can also go by sea. Every battery shipment needs UN38.3 test reports and an MSDS, which we check before departure." },
      { q: "Do my products need UKCA marking?", a: "Many electronics, toys and machinery sold in the UK need UKCA marking, and CE marking is still accepted for many goods. We check product labels and documents before the goods leave China, so the shipment is not held at UK customs." },
      { q: "Can I ship from China to the UK by rail?", a: "Yes. China-Europe block trains leave Yiwu, Chengdu and Chongqing and reach a UK depot via Duisburg and the Channel Tunnel. Door to door takes about 45 to 50 days. Rail costs far less than air and is a stable alternative to sea in busy seasons." },
    ],
  },
  "/routes/shipping-from-china-to-canada": {
    intro: "",
    sections: {
      "Sea Freight from China to Canada": "Sea freight from China to Canada departs from Shenzhen (YTN), Shanghai (SGH) and Ningbo (NGB) to Port of Vancouver (CAVAN) and Prince Rupert (CAPRR). The ocean voyage takes about 14–18 days, and door-to-door delivery about 25–35 days. Included: Direct Canadian Pacific / CN Rail intermodal bridge to Toronto & Montreal; DDP all-in rates.",
      "Freight Forwarder China to Canada": "As your freight forwarder from China to Canada, we move cargo into main gateways such as Vancouver (CAVAN), Prince Rupert (CAPRR), Vancouver (YVR) and Toronto Pearson (YYZ). Our team prepares the documents the Canada Border Services Agency (CBSA) expects, so shipments clear without delays. Key requirement: CBSA CARM (Customer Accounting and Risk Management) registration required.",
      "Air Freight from China to Canada": "Air freight from China to Canada departs from Shenzhen (SZX), Guangzhou (CAN) and Hong Kong (HKG) and arrives at Vancouver (YVR) and Toronto (YYZ). Door-to-door delivery takes about 7–11 business days, with a flight time of about 11–13 hours. Included: CBSA customs pre-clearance; Final delivery via Canada Post / UPS Canada.",
      "Sea Freight from China to Canada Price": "Sea freight charges to Canada depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Best Freight Forwarder China to Canada": "",
      "Air Freight Rates from China to Canada": "Air freight to Canada is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Shipping Agent China to Canada": "",
      "Shipping Cost from China to Canada": "The cost of shipping from China to Canada depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Canada: 5% GST, or 13–15% HST in some provinces. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "DDP Shipping from China to Canada": "Imports into Canada are cleared by the Canada Border Services Agency (CBSA). Duty and tax are calculated as follows: Customs Duty = FOB Value x Tariff Rate; GST = (FOB Value + Duty) x 5% (+ Provincial PST/HST). Requirements include: CBSA CARM (Customer Accounting and Risk Management) registration required; Electronic e-Manifest filing by carrier prior to arrival at Canadian ports. With our DDP service, we pay these duties and taxes for you.",
      "Calculate Shipping Cost from China to Canada": "",
      "Cost of Shipping Container from China to Canada": "The cost of shipping a container from China to Canada depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Yantian to Port of Vancouver (14–16 days). Use our container loading calculator to see how much fits, then ask for a quote.",
      "Cheap Shipping from China to Canada": "",
    },
    faqs: [
      { q: "How much does shipping cost from China to Canada?", a: "It depends on the weight and volume, the transport mode and the duty on your products. Send us your cargo details and we will quote an all-inclusive DDP price to Canada, normally within 2 hours." },
    ],
  },
  "/routes/shipping-from-china-to-india": {
    intro: "",
    sections: {
      "Freight Forwarder from China to India": "Our shipping agents in China collect, check and document your cargo, then deliver it through Nhava Sheva / JNPT (INNSA), Mundra Port (INMUN), Delhi Indira Gandhi (DEL) and Mumbai Chhatrapati Shivaji (BOM). Clearance in India is handled with the Central Board of Indirect Taxes and Customs (CBIC). Key requirement: Importer Exporter Code (IEC) & GSTIN registration mandatory.",
      "Shipping Agent from China to India": "",
      "Sea Freight from China to India": "Sea freight from China to India departs from Shenzhen Shekou, Yantian, Ningbo and Shanghai to Nhava Sheva / JNPT (INNSA), Mundra Port (INMUN) and Chennai (INMAA). The ocean voyage takes about 14–18 days, and door-to-door delivery about 25–32 days. Included: Direct container calls; Bonded CFS devanning and inland transit to Delhi NCR; Amazon India appointment delivery.",
      "Air Freight from China to India": "Air freight from China to India departs from Guangzhou (CAN), Hong Kong (HKG) and Shanghai (PVG) and arrives at Delhi Indira Gandhi (DEL) and Mumbai (BOM). Door-to-door delivery takes about 5–8 business days, with a flight time of about 6.5–7.5 hours. Included: Full ICEGATE electronic customs filing; Delhivery / Blue Dart / DTDC final delivery.",
      "Sea Freight Charges from China to India": "Sea freight charges to India depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Freight Charges from China to India by Air": "Air freight to India is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Shipping Cost from China to India": "The cost of shipping from China to India depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in India: 18% IGST (28% on some goods). Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Container Shipping Cost from China to India": "The cost of shipping a container from China to India depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Shekou to Nhava Sheva (JNPT) (14–17 days). Use our container loading calculator to see how much fits, then ask for a quote.",
      "Shipping Cost from China to India per kg": "",
      "Shipping Cost from China to India per kg by Sea": "",
      "Shipping Cost from China to India per kg by Air": "",
    },
    faqs: [
      { q: "What is the shipping cost from China to India?", a: "It depends on the weight and volume, the transport mode and the duty on your products. Send us your cargo details and we will quote an all-inclusive DDP price to India, normally within 2 hours." },
    ],
  },
  "/routes/shipping-from-china-to-australia": {
    intro: "",
    sections: {
      "Shipping Agent China to Australia": "Our shipping agents in China collect, check and document your cargo, then deliver it through Port Botany / Sydney (AUSYD), Port of Melbourne (AUMEL), Sydney Kingsford Smith (SYD) and Melbourne Tullamarine (MEL). Clearance in Australia is handled with the Australian Border Force (ABF). Key requirement: Strict biosecurity inspection (BMSB Brown Marmorated Stink Bug treatment required Sept 1 – April 30).",
      "Air Freight from China to Australia": "Air freight from China to Australia departs from Shenzhen (SZX), Guangzhou (CAN) and Hong Kong (HKG) and arrives at Sydney (SYD) and Melbourne (MEL). Door-to-door delivery takes about 5–8 business days, with a flight time of about 9–10 hours. Included: ChAFTA duty exemption filing; Final mile delivery via Australia Post / StarTrack / Allied Express.",
      "Air Freight from China to Australia Price": "Air freight to Australia is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Sea Freight from China to Australia": "Sea freight from China to Australia departs from Shenzhen Yantian (YTN), Shekou (SKU), Ningbo (NGB) and Shanghai (SGH) to Sydney Port Botany (AUSYD) and Port of Melbourne (AUMEL). The ocean voyage takes about 12–16 days, and door-to-door delivery about 22–28 days. Included: Direct ocean sailings without transshipment; Amazon BWU/MEL pallet delivery appointments.",
      "How Long Sea Freight from China to Australia": "Typical door-to-door transit times from China to Australia: Air freight: about 5–8 business days; Sea freight: about 22–28 days; Express courier: about 3–5 business days.",
      "Shipping Cost from China to Australia": "The cost of shipping from China to Australia depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Australia: 10% GST. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "DDP Shipping from China to Australia": "Imports into Australia are cleared by the Australian Border Force (ABF). Duty and tax are calculated as follows: Customs Duty = FOB Customs Value x 0–5% (ChAFTA provides 0% on 95%+ eligible goods with Certificate of Origin Form Cha); GST = (FOB + Duty + International Transport & Insurance) x 10%. Requirements include: Strict biosecurity inspection (BMSB Brown Marmorated Stink Bug treatment required Sept 1 – April 30); ISPM 15 compliant heat-treated wood pallets mandatory (timber declaration required). With our DDP service, we pay these duties and taxes for you.",
      "Freight Forwarder China to Australia": "",
      "Best Freight Forwarder China to Australia": "",
      "Freight Forwarder China to Sydney": "",
      "Freight Forwarder China to Melbourne": "",
    },
    faqs: [
      { q: "How much is air freight from China to Australia?", a: "It depends on the weight and volume, the transport mode and the duty on your products. Send us your cargo details and we will quote an all-inclusive DDP price to Australia, normally within 2 hours." },
    ],
  },
  "/routes/shipping-from-china-to-malaysia": {
    intro: "",
    sections: {
      "Sea Freight from China to Malaysia": "Sea freight from China to Malaysia departs from Shenzhen Shekou, Yantian and Guangzhou Nansha to Port Klang (MYPKG). The ocean voyage takes about 6–8 days, and door-to-door delivery about 12–16 days. Included: West Malaysia & East Malaysia coverage; DDP all inclusive.",
      "Shipping Agent China to Malaysia": "Our shipping agents in China collect, check and document your cargo, then deliver it through Port Klang (MYPKG - Westports / Northport), Port of Tanjung Pelepas (MYTPP), Kuala Lumpur International (KUL) and Penang (PEN). Clearance in Malaysia is handled with the Royal Malaysian Customs Department. Key requirement: SST Registration number.",
      "Freight Forwarder China to Malaysia": "",
      "Air Freight from China to Malaysia": "Air freight from China to Malaysia departs from Shenzhen (SZX), Guangzhou (CAN) and Hong Kong (HKG) and arrives at Kuala Lumpur (KUL). Door-to-door delivery takes about 3–6 business days, with a flight time of about 4.0 hours. Included: J&T Express / Ninja Van / Pos Laju delivery; Form E tax exemptions.",
      "Sea Freight Charges from China to Malaysia": "Sea freight charges to Malaysia depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Air Freight Charges from China to Malaysia": "Air freight to Malaysia is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Shipping Cost from China to Malaysia": "The cost of shipping from China to Malaysia depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Malaysia: 10% sales and service tax (SST). Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Cost of Shipping Container from China to Malaysia": "The cost of shipping a container from China to Malaysia depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Shekou to Port Klang (6–8 days). Use our container loading calculator to see how much fits, then ask for a quote.",
      "Shipping from China to Malaysia": "Shipping from China to Malaysia with JCD Forwarder covers air freight in about 3–6 business days and sea freight in about 12–16 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in Malaysia, with duties and taxes handled through our DDP service.",
    },
  },
  "/routes/shipping-from-china-to-germany": {
    intro: "",
    sections: {
      "Air Freight from China to Germany": "Air freight is the fastest way to ship from China to Germany. Cargo flies from Nanchang (KHN), Guangzhou (CAN) and Hong Kong (HKG) to Liege (LGG) in Belgium or Frankfurt (FRA), is cleared through bonded EU customs, and is delivered across Germany by DPD or UPS. Door-to-door delivery takes about 8 to 12 business days.\n\nLiege is one of Europe's main e-commerce air hubs, so many China-Germany shipments are cleared there and then trucked to German addresses or Amazon fulfillment centers.",
      "Shipping Cost from China to Germany": "Shipping cost from China to Germany depends on the transport mode, the chargeable weight or volume and your products. Germany also charges customs duty under the EU TARIC tariff and 19% import VAT (Einfuhrumsatzsteuer), calculated on the value of the goods plus freight, insurance and duty.\n\nSince 1 July 2026 the EU no longer exempts low-value parcels under €150 from customs duty; a flat €3 duty applies to low-value parcels instead. Our DDP quotes include freight, clearance, duty and VAT in one price.",
      "DHL Shipping Cost from China to Germany": "For samples and small urgent shipments, express courier from China to Germany takes about 3 to 5 business days. We use our contracted DHL Express, FedEx and UPS accounts; DHL's European network is often the fastest option for German addresses. Express is charged on volumetric weight with a divisor of 5000, so compact packing saves money.",
      "DDP Shipping from China to Germany": "With DDP shipping from China to Germany, duty and import VAT are paid for you and included in one price. Commercial imports into the EU need a valid EU EORI number, and many products must carry CE marking with an EU Declaration of Conformity, including electronics, toys and machinery.\n\nGermany also has its own packaging law: sellers who ship packaged goods to German consumers must be registered in the LUCID packaging register (VerpackG). We check these requirements with you before shipping so goods are not held at customs.",
      "Shipping Agent China to Germany": "Our shipping agents in China collect goods from your suppliers, check every carton at our Shenzhen warehouse and handle Chinese export customs. In Germany, shipments arrive through Hamburg or Bremerhaven by sea, Frankfurt, Leipzig/Halle or Liege by air, or Duisburg and Hamburg by rail.\n\nFor Amazon Germany we deliver to fulfillment centers such as DUS2 (Rheinberg), DUS4 (Dortmund), FRA1 and FRA3 (Bad Hersfeld), CGN1 (Koblenz), LEJ1 (Leipzig) and HAM2 (Winsen). Amazon Germany expects Euro pallets (EPAL 1, 1,200 × 800 mm) and cartons no heavier than 23 kg.",
      "Sea Freight Time from China to Germany": "Typical door-to-door transit times from China to Germany: air freight about 8 to 12 business days, express courier about 3 to 5 business days, China-Europe rail about 45 to 50 days, and sea freight about 50 to 60 days. Port-to-port, the ocean voyage takes about 28 to 32 days from Shenzhen Yantian to Hamburg, or 26 to 30 days from Shanghai to Rotterdam.",
      "Freight Forwarder China to Germany": "As your freight forwarder from China to Germany, we help you choose between rail and sea, the two main options for larger orders. Rail runs on China-Europe block trains via Alashankou and Khorgos to Malaszewicze in Poland and on to Duisburg or Hamburg. The rail leg takes about 16 to 20 days, and rail is much cheaper than air while faster than sea.",
      "Sea Freight from China to Germany": "Sea freight leaves Shenzhen Yantian, Ningbo and Shanghai for Antwerp, Rotterdam and Hamburg. After arrival, containers are unloaded at bonded facilities, cleared through EU customs and trucked to your address or to Amazon Germany with booked delivery appointments.",
      "Sea Freight Shipping Time from China to Germany": "",
      "Sea Freight Time from China to Hamburg Germany": "Hamburg is Germany's largest container port. The ocean voyage from Shenzhen Yantian to Hamburg takes about 28 to 32 days. Allow extra time for customs clearance and delivery, and plan around Chinese New Year, when factories in China close for several weeks.",
      "Wholesale Cheap Sea Freight from China to Hamburg": "For wholesale orders, the lowest cost per unit usually comes from a full container (FCL) to Hamburg. If your order is smaller, LCL lets you share container space and pay per cubic metre.",
    },
    faqs: [
      { q: "How long does shipping from China to Germany take?", a: "About 8 to 12 business days by air, 3 to 5 business days by express courier, 45 to 50 days by rail and 50 to 60 days by sea, door to door." },
      { q: "Is there still a €150 duty-free limit for parcels from China to Germany?", a: "No. Since 1 July 2026 the EU has removed the €150 customs duty exemption and applies a flat €3 duty to low-value parcels. Import VAT already applied from the first euro." },
      { q: "Do I need an EORI number to import from China to Germany?", a: "Commercial imports into the EU need a valid EU EORI number. Ask us how this works on our DDP service for your shipment." },
    ],
  },
  "/routes/shipping-from-china-to-netherlands": {
    intro: "",
    sections: {
      "Shipping Agent China to Netherlands": "As your freight forwarder from China to the Netherlands, we move cargo into main gateways such as Port of Rotterdam (NLRTM - Europe's largest seaport), Amsterdam (NLAMS), Amsterdam Schiphol (AMS) and Liege (LGG feeder). Our team prepares the documents Netherlands Customs expects, so shipments clear without delays. Key requirement: Dutch or EU EORI number mandatory.",
      "Freight Forwarder China to Netherlands": "",
      "Shipping Cost from China to Netherlands": "The cost of shipping from China to the Netherlands depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in the Netherlands: 21% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Sea Freight from China to Netherlands": "Sea freight from China to the Netherlands departs from Shenzhen Yantian (YTN), Ningbo (NGB) and Shanghai (SGH) to Port of Rotterdam (NLRTM). The ocean voyage takes about 24–28 days, and door-to-door delivery about 40–50 days. Included: Direct berthing at Maasvlakte mega-terminals; Immediate customs clearance under Article 23.",
      "Air Freight from China to Netherlands": "Air freight from China to the Netherlands departs from Guangzhou (CAN), Shanghai (PVG) and Hong Kong (HKG) and arrives at Amsterdam Schiphol (AMS) and Liege (LGG). Door-to-door delivery takes about 8–11 business days, with a flight time of about 10–11 hours. Included: Fast bonded clearance; PostNL / DPD Netherlands final delivery.",
    },
  },
  "/routes/shipping-from-china-to-singapore": {
    intro: "",
    sections: {
      "Sea Freight from China to Singapore": "Sea freight from China to Singapore departs from Shenzhen Shekou (SKU), Yantian (YTN) and Guangzhou Nansha (NSA) to Port of Singapore (SGSIN). The ocean voyage takes about 4–6 days, and door-to-door delivery about 8–12 days. Included: Ultra-fast ocean transit from South China; Amazon SIN8 scheduled dock delivery.",
      "Air Freight from China to Singapore": "Air freight from China to Singapore departs from Shenzhen (SZX), Guangzhou (CAN) and Hong Kong (HKG) and arrives at Singapore Changi (SIN). Door-to-door delivery takes about 3–5 business days, with a flight time of about 3.5–4.0 hours. Included: Fast customs processing; Final delivery via Ninja Van / J&T / Singapore Post.",
      "Sea Freight from China to Singapore Duration": "",
      "Sea Freight Cost from China to Singapore": "Sea freight charges to Singapore depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Air Freight Cost from China to Singapore": "Air freight to Singapore is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "How Long Sea Freight from China to Singapore": "Typical door-to-door transit times from China to Singapore: Air freight: about 3–5 business days; Sea freight: about 8–12 days.",
      "Freight Forwarder China to Singapore": "Our shipping agents in China collect, check and document your cargo, then deliver it through Port of Singapore (SGSIN - PSA Mega Hub) and Singapore Changi Airport (SIN). Clearance in Singapore is handled with Singapore Customs. Key requirement: Singapore UEN (Unique Entity Number) required for corporate customs declaration.",
      "Cheapest Freight Forwarder China to Singapore": "The cost of shipping from China to Singapore depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Singapore: 9% GST. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "[cheapest Air Freight from China to Singapore]": "",
      "Shipping Cost from China to Singapore": "",
      "Shipping from China to Singapore": "Shipping from China to Singapore with JCD Forwarder covers air freight in about 3–5 business days and sea freight in about 8–12 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in Singapore, with duties and taxes handled through our DDP service.",
      "DDP Shipping from China to Singapore": "Imports into Singapore are cleared by Singapore Customs. Duty and tax are calculated as follows: Customs Duty = 0% on 99% of merchandise (Free Port); GST = CIF Value x 9%. Requirements include: Singapore UEN (Unique Entity Number) required for corporate customs declaration; Free port status: zero customs duties on general consumer goods, electronics, and apparel. With our DDP service, we pay these duties and taxes for you.",
    },
  },
  "/routes/shipping-from-china-to-philippines": {
    intro: "",
    sections: {
      "Freight Forwarder China to Philippines": "As your freight forwarder from China to the Philippines, we move cargo into main gateways such as Manila South Harbor (PHMNS), Manila North Harbor (PHMNN), Manila Ninoy Aquino (MNL) and Clark International (CRK). Our team prepares the documents the Bureau of Customs (BOC) expects, so shipments clear without delays. Key requirement: BOC Import Clearance Certificate (ICC).",
      "Shipping Cost from China to Philippines": "The cost of shipping from China to the Philippines depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in the Philippines: 12% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Sea Freight from China to Philippines": "Sea freight from China to the Philippines departs from Shenzhen Shekou, Yantian and Ningbo to Manila North Harbor (PHMNN). The ocean voyage takes about 4–6 days, and door-to-door delivery about 12–16 days. Included: Very economical sea freight; All-in DDP rates including customs clearance.",
      "Best Freight Forwarder from China to Philippines": "",
      "Sea Freight Forwarder China to Philippines": "",
      "Cheap Sea Freight from China to Manila for Sale": "Sea freight charges to the Philippines depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Wholesale Cheap Sea Freight from China to Manila": "",
      "Cheap Sea Freight from China to Manila": "",
      "Air Freight from China to Philippines": "Air freight from China to the Philippines departs from Shenzhen (SZX), Hong Kong (HKG) and Guangzhou (CAN) and arrives at Manila Ninoy Aquino (MNL). Door-to-door delivery takes about 4–6 business days, with a flight time of about 2.5 hours. Included: J&T Philippines / LBC Express / 2GO final delivery; Duties settled.",
      "Wholesale Air Freight from China to Philippines": "Air freight to the Philippines is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Shipping Agent China to Philippines": "",
    },
  },
  "/routes/shipping-from-china-to-bangladesh": {
    intro: "",
    sections: {
      "Shipping Cost from China to Bangladesh per kg": "The cost of shipping from China to Bangladesh depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Bangladesh: 15% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Shipping Cost from China to Bangladesh": "",
      "Air Freight Cost from China to Bangladesh per kg": "Air freight to Bangladesh is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "DHL Shipping Cost from China to Bangladesh": "For urgent samples and small parcels to Bangladesh, we use our contracted DHL Express, FedEx and UPS accounts, with collection from your factory or our Shenzhen hub.",
      "China to Bangladesh Shipping Agent": "As your freight forwarder from China to Bangladesh, we move cargo into main gateways such as Chattogram / Chittagong Port (BDCGP), Port of Mongla (BDMGL) and Hazrat Shahjalal International Airport, Dhaka (DAC). Our team prepares the documents the National Board of Revenue (NBR) expects, so shipments clear without delays. Key requirement: Letter of Credit (L/C) or Import Permit (IP) typically mandated for banking clearance.",
      "Sea Freight from China to Bangladesh": "Sea freight from China to Bangladesh departs from Shenzhen Shekou, Ningbo and Shanghai to Chattogram Port (BDCGP). The ocean voyage takes about 12–16 days, and door-to-door delivery about 24–30 days. Included: Full container load and LCL raw material consolidation; Customs clearance handled under JCD DDP.",
      "Freight Forwarder China to Bangladesh": "",
    },
  },
  "/routes/shipping-from-china-to-mexico": {
    intro: "",
    sections: {
      "Freight Forwarder China to Mexico": "As your freight forwarder from China to Mexico, we move cargo into main gateways such as Manzanillo (MXZLO), Lazaro Cardenas (MXLZC), Mexico City Benito Juarez (MEX) and Felipe Angeles (NLU). Our team prepares the documents Mexican Customs (SAT) expects, so shipments clear without delays. Key requirement: Padron de Importadores (National Registry of Importers) required for commercial imports.",
      "Shipping Cost from China to Mexico": "The cost of shipping from China to Mexico depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Mexico: 16% VAT (IVA). Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Chinese Freight Forwarder from China to Mexico": "",
      "Shipping Agent from China to Mexico Quotes": "",
      "Shipping Agent from China to Mexico Supply": "",
      "Shipping Agent from China to Mexico": "",
      "Shipping Agent from China to Mexico Brands": "",
      "DDP Shipping from China to Mexico Supply": "Imports into Mexico are cleared by Mexican Customs (SAT). Duty and tax are calculated as follows: Customs Duty = CIF Value x Applicable IGI Tariff Rate; IVA (VAT) = (CIF Value + Duty) x 16%. Requirements include: Padron de Importadores (National Registry of Importers) required for commercial imports; NOM (Normas Oficiales Mexicanas) safety & labeling certification for electronics and textiles. With our DDP service, we pay these duties and taxes for you.",
      "DDP Shipping from China to Mexico Suppliers": "",
      "DDP Shipping from China to Mexico": "",
      "Supply DDP Shipping from China to Mexico Quotes": "",
    },
  },
  "/routes/shipping-from-china-to-south-korea": {
    intro: "",
    sections: {
      "Freight Forwarder China to South Korea": "As your freight forwarder from China to South Korea, we move cargo into main gateways such as Port of Incheon (KRINC), Busan (KRPUS), Incheon International (ICN) and Gimpo (GMP). Our team prepares the documents the Korea Customs Service (KCS) expects, so shipments clear without delays. Key requirement: Personal Customs Clearance Code (PCCC) required for individual consumer parcels.",
    },
  },
  "/routes/shipping-from-china-to-vietnam": {
    intro: "",
    sections: {
      "Freight Forwarder China to Vietnam": "As your freight forwarder from China to Vietnam, we move cargo into main gateways such as Hai Phong Port (VNHPH), Ho Chi Minh Port / Cat Lai (VNSGN), Noi Bai International (HAN - Hanoi) and Tan Son Nhat (SGN - Ho Chi Minh City). Our team prepares the documents Vietnam Customs expects, so shipments clear without delays. Key requirement: Tax code registration (Ma so thue).",
      "Shipping Cost from China to Vietnam": "The cost of shipping from China to Vietnam depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Vietnam: 8–10% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
    },
  },
  "/routes/shipping-from-china-to-japan": {
    intro: "",
    sections: {
      "Freight Forwarder China to Japan": "Our shipping agents in China collect, check and document your cargo, then deliver it through Tokyo (JPTYO), Yokohama (JPYOK), Tokyo Narita (NRT) and Tokyo Haneda (HND). Clearance in Japan is handled with Japan Customs. Key requirement: Qualified Invoice System (JCT registration) required for commercial B2B sellers.",
      "Cheap Sea Freight from China to Japan": "Sea freight charges to Japan depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Air Freight Forwarder from China to Japan": "Air freight from China to Japan departs from Shenzhen (SZX), Shanghai (PVG) and Hong Kong (HKG) and arrives at Tokyo Narita (NRT), Tokyo Haneda (HND) and Osaka (KIX). Door-to-door delivery takes about 3–5 business days, with a flight time of about 3.5–4.5 hours. Included: Sagawa Express / Yamato Transport (Kuroneko) final delivery; Full customs DDP clearance.",
      "Cheap Sea Freight from China to Japan for Sale": "",
    },
  },
  "/routes/shipping-from-china-to-bahrain": {
    intro: "",
    sections: {
      "Freight Forwarder China to Bahrain": "As your freight forwarder from China to Bahrain, we move cargo into main gateways such as Khalifa Bin Salman Port (BHRBA) and Bahrain International (BAH). Our team prepares the documents Bahrain Customs Affairs expects, so shipments clear without delays. Key requirement: Commercial Registration (CR) number.",
      "Sea Freight from China to Bahrain": "Sea freight from China to Bahrain departs from Shenzhen Shekou, Ningbo and Shanghai to Khalifa Bin Salman Port (BHRBA). The ocean voyage takes about 16–20 days, and door-to-door delivery about 28–35 days. Included: Full container load and LCL consolidation; Door-to-door delivery in Bahrain.",
      "Sea Freight from China to Bahrain Customized": "",
      "Sea Freight from China to Bahrain Supply": "",
      "DDP Shipping from China to Bahrain": "Imports into Bahrain are cleared by Bahrain Customs Affairs. Duty and tax are calculated as follows: Customs Duty = CIF Value x 5% (GCC Tariff); VAT = (CIF Value + Duty) x 10%. Requirements include: Commercial Registration (CR) number; GCC conformity certification for electronics. With our DDP service, we pay these duties and taxes for you.",
      "Shipping Agent from China to Bahrain": "",
      "Air Freight from China to Bahrain": "Air freight from China to Bahrain departs from Guangzhou and Hong Kong and arrives at Bahrain International (BAH). Door-to-door delivery takes about 6–9 business days. Included: Aramex / DHL delivery; Duties prepaid.",
      "Air Freight from China to Bahrain Customized": "",
      "Chinese Freight Forwarder from China to Bahrain": "",
    },
  },
  "/routes/shipping-from-china-to-uae": {
    intro: "",
    sections: {
      "Shipping from China to UAE": "Shipping from China to the United Arab Emirates with JCD Forwarder covers air freight in about 5–8 business days, sea freight in about 22–28 days and express courier in about 2–4 business days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in the United Arab Emirates, with duties and taxes handled through our DDP service.",
      "Freight Forwarder China to UAE": "Our shipping agents in China collect, check and document your cargo, then deliver it through Jebel Ali Port (AEJEA - Premier Middle East Port), Port Rashid (AEPGU), Dubai International (DXB) and Al Maktoum International (DWC). Clearance in the United Arab Emirates is handled with UAE Customs (Dubai Customs and ICP). Key requirement: Dubai Customs Code & Trade License required for commercial entries.",
      "Freight Forwarder China to Dubai": "",
      "Shipping Cost from China to Dubai": "The cost of shipping from China to the United Arab Emirates depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in the United Arab Emirates: 5% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Shipping Cost from China to UAE": "",
      "Container Shipping Cost from China to UAE": "The cost of shipping a container from China to the United Arab Emirates depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Shekou to Jebel Ali Port (12–15 days). Use our container loading calculator to see how much fits, then ask for a quote.",
      "Sea Freight from China to Dubai": "Sea freight from China to the United Arab Emirates departs from Shenzhen Shekou (SKU), Yantian (YTN) and Ningbo (NGB) to Jebel Ali Port (AEJEA). The ocean voyage takes about 12–16 days, and door-to-door delivery about 22–28 days. Included: Direct liner loops; Bonded de-vanning inside JAFZA Free Zone; Amazon UAE appointment delivery.",
      "Sea Freight from China to UAE": "",
      "Air Freight from China to Dubai": "Air freight from China to the United Arab Emirates departs from Shenzhen (SZX), Guangzhou (CAN) and Hong Kong (HKG) and arrives at Dubai International (DXB) and Al Maktoum (DWC). Door-to-door delivery takes about 5–8 business days, with a flight time of about 7–8 hours. Included: Fast bonded customs clearance; Delivery via Careem / Aramex / Emirates Post; Direct Amazon FBA injection.",
      "Sea Freight Charges from China to Dubai": "Sea freight charges to the United Arab Emirates depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Air Freight Charges from China to Dubai": "Air freight to the United Arab Emirates is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Shipping from China to Dubai": "",
      "Door to Door Shipping Agent China to Dubai": "",
    },
  },
  "/routes/shipping-from-china-to-sweden": {
    intro: "",
    sections: {
      "Shipping Agent China to Sweden": "Our shipping agents in China collect, check and document your cargo, then deliver it through Port of Gothenburg (SEGOT), Stockholm (SESTO), Stockholm Arlanda (ARN) and Gothenburg Landvetter (GOT). Clearance in Sweden is handled with Swedish Customs. Key requirement: EU EORI mandatory.",
      "Sea Freight from China to Sweden": "Sea freight from China to Sweden departs from Shenzhen Yantian, Ningbo and Shanghai to Port of Gothenburg (SEGOT). Door-to-door delivery takes about 45–55 days. Included: Scandinavia's largest container port; Direct truckload delivery to Amazon ARN1.",
      "Freight Forwarder China to Sweden": "",
      "Shipping from China to Sweden Cost": "The cost of shipping from China to Sweden depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Sweden: 25% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
    },
  },
  "/routes/shipping-from-china-to-thailand": {
    intro: "",
    sections: {
      "Freight Forwarder China to Thailand": "Our shipping agents in China collect, check and document your cargo, then deliver it through Laem Chabang Port (THLCH), Bangkok Port / Khlong Toei (THBKK), Suvarnabhumi Airport (BKK) and Don Mueang (DMK). Clearance in Thailand is handled with the Customs Department of Thailand. Key requirement: TISI (Thai Industrial Standards Institute) safety certification.",
      "Shipping Cost from China to Thailand": "The cost of shipping from China to Thailand depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Thailand: 7% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
    },
  },
  "/routes/shipping-from-china-to-ireland": {
    intro: "",
    sections: {
      "Freight Forwarder China to Ireland": "As your freight forwarder from China to Ireland, we move cargo into main gateways such as Dublin Port (IEDUB), Port of Cork (IECOR), Dublin Airport (DUB) and Shannon (SNN). Our team prepares the documents the Irish Revenue Commissioners expects, so shipments clear without delays. Key requirement: EU EORI mandatory.",
      "Shipping from China to Ireland Cost": "The cost of shipping from China to Ireland depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Ireland: 23% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Air Freight from China to Ireland": "Air freight from China to Ireland departs from Shenzhen (SZX) and Hong Kong (HKG) and arrives at Dublin Airport (DUB). Door-to-door delivery takes about 8–12 business days. Included: An Post / DPD Ireland final mile; All customs duties settled.",
      "Shipping Agent China to Ireland": "",
      "Wholesale China Shipping Agent to Ireland": "",
      "Cost of Shipping Container from China to Ireland": "The cost of shipping a container from China to Ireland depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Yantian to Dublin Port (30–35 days). Use our container loading calculator to see how much fits, then ask for a quote.",
      "Cost of Shipping a Pallet from China to Ireland": "",
    },
  },
  "/routes/shipping-from-china-to-spain": {
    intro: "",
    sections: {
      "Freight Forwarder China to Spain": "As your freight forwarder from China to Spain, we move cargo into main gateways such as Valencia (ESVLC), Barcelona (ESBCN), Madrid Barajas (MAD) and Barcelona El Prat (BCN). Our team prepares the documents Spanish Customs (Agencia Tributaria) expects, so shipments clear without delays. Key requirement: EU EORI mandatory.",
      "Air Freight Forwarding from China to Spain": "Air freight from China to Spain departs from Guangzhou (CAN), Hong Kong (HKG) and Nanchang (KHN) and arrives at Madrid Barajas (MAD) and Liege (LGG). Door-to-door delivery takes about 8–12 business days, with a flight time of about 12–14 hours. Included: Correos / SEUR / MRW delivery; Full DDP all-inclusive.",
      "Freight Forwarder from China to Barcelona": "",
      "Air Freight Cost per kg from China to Spain": "Air freight to Spain is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Air Freight from China to Spain": "",
    },
  },
  "/routes/shipping-from-china-to-italy": {
    intro: "",
    sections: {
      "Freight Forwarder China to Italy": "Our shipping agents in China collect, check and document your cargo, then deliver it through Genoa (ITGOA), La Spezia (ITSPE), Milan Malpensa (MXP) and Rome Fiumicino (FCO). Clearance in Italy is handled with the Italian Customs Agency (ADM). Key requirement: EU EORI mandatory.",
      "Shipping Cost from China to Italy": "The cost of shipping from China to Italy depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Italy: 22% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Sea Freight from China to Italy Customized": "Sea freight from China to Italy departs from Shenzhen Yantian, Ningbo and Shanghai to Port of Genoa (ITGOA) and La Spezia (ITSPE). The ocean voyage takes about 24–28 days, and door-to-door delivery about 40–50 days. Included: Direct Mediterranean ocean loop; Amazon MXP5/BLQ1 delivery.",
      "Cheap Sea Freight from China to Venice": "Sea freight charges to Italy depend on whether you ship FCL or LCL, the container size, the port pair and the season. LCL is billed per cubic metre (CBM) and FCL per container. Ask us for a current all-in quote.",
      "Cheap Sea Freight from China to Venice Supplier": "",
      "Sea Freight from China to Italy": "",
      "Sea Freight from China Mainland to Naples Italy": "",
    },
  },
  "/routes/shipping-from-china-to-france": {
    intro: "",
    sections: {
      "Freight Forwarder China to France": "Our shipping agents in China collect, check and document your cargo, then deliver it through Le Havre (FRLEH), Marseille / Fos-sur-Mer (FRFOS), Paris Charles de Gaulle (CDG) and Liege (LGG European Hub). Clearance in France is handled with French Customs (DGDDI). Key requirement: Valid EU EORI number mandatory.",
      "Shipping Agent China to France": "",
      "Shipping Cost from China to France per kg": "The cost of shipping from China to France depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in France: 20% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Shipping Cost from China to France": "",
      "DDP Shipping from China to France": "Imports into France are cleared by French Customs (DGDDI). Duty and tax are calculated as follows: Customs Duty = CIF Value x TARIC Rate; TVA (Import VAT) = (CIF Value + Duty) x 20%. Requirements include: Valid EU EORI number mandatory; Triman Logo and Sorting Info (Info-Tri) mandatory on consumer packaging and textiles. With our DDP service, we pay these duties and taxes for you.",
      "Sea Freight from China to France": "Sea freight from China to France departs from Shenzhen (YTN), Ningbo (NGB) and Shanghai (SGH) to Port of Le Havre (FRLEH) and Antwerp (BEANR). The ocean voyage takes about 26–30 days, and door-to-door delivery about 45–55 days. Included: Full customs clearance and VAT payment under JCD DDP; Amazon pallet delivery.",
      "Air Freight from China to France": "Air freight from China to France departs from Nanchang (KHN), Guangzhou (CAN) and Hong Kong (HKG) and arrives at Liege (LGG) and Paris (CDG). Door-to-door delivery takes about 8–12 business days, with a flight time of about 10–12 hours. Included: Bonded clearance; Final delivery via Colissimo / DPD France / UPS.",
      "Air Freight from China to France Factory": "",
      "Wholesale Air Freight from China to France": "Air freight to France is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
    },
  },
  "/routes/shipping-from-china-to-greece": {
    intro: "",
    sections: {
      "Shipping Cost from China to Greece": "The cost of shipping from China to Greece depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Greece: 24% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
    },
  },
  "/routes/shipping-from-china-to-poland": {
    intro: "",
    sections: {
      "DHL Shipping Cost from China to Poland per kg": "For urgent samples and small parcels to Poland, we use our contracted DHL Express, FedEx and UPS accounts, with collection from your factory or our Shenzhen hub.",
      "Air Freight from China to Poland": "Air freight from China to Poland departs from Guangzhou (CAN), Hong Kong (HKG) and Nanchang (KHN) and arrives at Warsaw Chopin (WAW) and Liege (LGG). Door-to-door delivery takes about 8–12 business days, with a flight time of about 10–12 hours. Included: DPD Poland / InPost delivery; Full DDP customs clearance.",
      "Shipping Cost from China to Poland": "The cost of shipping from China to Poland depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Poland: 23% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "Freight Forwarder China to Poland Company": "As your freight forwarder from China to Poland, we move cargo into main gateways such as Port of Gdansk (PLGDN - Deepwater Container Terminal), Gdynia (PLGDY), Warsaw Chopin (WAW) and Katowice (KTW). Our team prepares the documents the Polish National Revenue Administration expects, so shipments clear without delays. Key requirement: EU EORI mandatory.",
      "Low Price Freight Forwarder China to Poland": "",
      "Freight Forwarder China to Poland": "",
      "Air Freight Cost from China to Poland per kg": "Air freight to Poland is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "Wholesale Air Freight from China to Poland": "",
    },
  },
  "/routes/shipping-from-china-to-malta": {
    intro: "",
    sections: {
      "Air Freight from China to Malta": "Air freight from China to Malta departs from Guangzhou and Hong Kong and arrives at Malta International (MLA). Door-to-door delivery takes about 8–12 business days. Included: MaltaPost delivery; Duties settled.",
    },
  },
  "/routes/shipping-from-china-to-finland": {
    intro: "",
    sections: {
      "Air Freight from China to Finland": "Air freight from China to Finland departs from Shanghai (PVG) and Hong Kong (HKG) and arrives at Helsinki (HEL). Door-to-door delivery takes about 8–12 business days. Included: Finnair direct flight cargo connectivity; Posti Finland delivery.",
    },
  },
  "/routes/shipping-from-china-to-bulgaria": {
    intro: "",
    sections: {
      "China Shipping Agent to Bulgaria": "Our shipping agents in China collect, check and document your cargo, then deliver it through Port of Varna (BGVNA), Port of Burgas (BGBOJ) and Sofia Airport (SOF). Clearance in Bulgaria is handled with the National Customs Agency of Bulgaria. Key requirement: EU EORI mandatory.",
    },
  },
  "/routes/shipping-from-china-to-romania": {
    intro: "",
    sections: {
      "Freight Forwarder China to Romania": "As your freight forwarder from China to Romania, we move cargo into main gateways such as Port of Constanta (ROCND - Black Sea container hub) and Bucharest Henri Coanda (OTP). Our team prepares the documents the Romanian Customs Authority expects, so shipments clear without delays. Key requirement: EU EORI mandatory.",
      "Sea Freight from China to Romania": "Sea freight from China to Romania departs from Shenzhen Yantian, Ningbo and Shanghai to Port of Constanta (ROCND). The ocean voyage takes about 26–30 days, and door-to-door delivery about 45–55 days. Included: Black Sea direct maritime service; FAN Courier / DPD delivery.",
      "Air Freight from China to Romania": "",
    },
  },
  "/routes/shipping-from-china-to-portugal": {
    intro: "",
    sections: {
      "Sea Freight from China to Portugal": "JCD Forwarder ships from China to Portugal by air freight in about 8–12 business days. One team handles factory pickup, export customs, transport, import clearance and final delivery, and you can choose DDP so duties are paid before the goods arrive.",
    },
  },
  "/routes/shipping-from-china-to-hungary": {
    intro: "",
    sections: {
      "Air Freight from China to Hungary": "Air freight from China to Hungary departs from Shanghai (PVG), Shenzhen (SZX) and Zhengzhou (CGO) and arrives at Budapest Ferenc Liszt (BUD). Door-to-door delivery takes about 7–10 business days, with a flight time of about 10–11 hours. Included: Direct freighter flight; Fast customs clearance under Hungarian simplified customs.",
    },
  },
  "/origins/shipping-from-shenzhen": {
    intro: "",
    sections: {
      "Freight Forwarder Shenzhen": "JCD Forwarder ships from Shenzhen, Guangdong, by sea through Yantian International Container Terminals (YICT) and Shekou Container Terminals (SCT) and by air through Shenzhen Bao'an International Airport (SZX) and Hong Kong International Airport (HKG). We collect from factories within about 150 km, with an average dispatch time of 2 hours after booking.",
      "Freight Forwarder in Shenzhen China": "As a freight forwarder in Shenzhen, we work with local factories in sectors such as smartphones, lithium battery power banks and LED lighting, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
      "Freight Forwarder Warehouse China": "Before cargo leaves Shenzhen, we can consolidate and prepare it. Services include: Free 7-day warehouse storage; 100% individual carton piece inspection; FNSKU barcode re-labeling & carton replacement; Amazon standard GMA & EPAL palletizing with 4-way stretch wrap.",
      "Shenzhen Customs Clearance Freight Forwarder": "We file the Chinese export customs declaration for cargo leaving Shenzhen and prepare the documents the destination country needs, such as commercial invoices, packing lists and, for batteries, UN38.3 and MSDS reports.",
      "China Sea Freight Forwarder in Shenzhen": "Sea freight from Shenzhen leaves from Yantian International Container Terminals (YICT). Premier ocean alliance call port for direct US West Coast & European routes. We book both full containers (FCL) and shared LCL space.",
      "Freight Forwarder Warehouse China Packages": "",
      "Shenzhen Freight Forwarder Logistics": "From Shenzhen we combine trucking, sea, air and rail. China-Europe trains run from Shenzhen Pinghunan Multimodal Rail Terminal to Malaszewicze (PL), Duisburg (DE) and Hamburg (DE) (16–20 days).",
      "Shenzhen Yidai International Freight Forwarder": "",
      "Shenzhen International Freight Forwarder": "",
      "Shipping Agent in China Shenzhen": "Our shipping agents in Shenzhen collect cargo across Shenzhen (Bao'an, Longgang, Nanshan, Futian, Longhua, Pingshan), Dongguan (Humen, Chang'an, Dalingshan, Tangxia, Fenggang) and Huizhou (Huiyang, Zhongkai High-Tech Zone), using 5-ton box trucks, 8-ton curtainside trucks and 40ft container chassis.",
      "Breakbulk Freight Forwarder to Port of Shenzhen": "",
    },
  },
  "/origins/shipping-from-guangzhou": {
    intro: "",
    sections: {
      "Guangzhou Freight Forwarder": "JCD Forwarder ships from Guangzhou, Guangdong, by sea through Port of Nansha Container Terminal (CNNSA) and Port of Huangpu (CNHUA) and by air through Guangzhou Baiyun International Airport (CAN). We collect from factories within about 120 km, with an average dispatch time of 3 hours after booking.",
      "Freight Forwarder Guangzhou China": "As a freight forwarder in Guangzhou, we work with local factories in sectors such as apparel, leather goods and automotive spare parts, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
      "Freight Forwarder Guangzhou Phone Number": "To book a pickup in Guangzhou or ask for a quote, contact our dispatch desk on phone or WhatsApp +86 137 2424 6674, or email David@JCDforwarder.com. We answer 24/7 in English, Mandarin and Cantonese.",
      "Freight Forwarder Guangzhou China WhatsApp": "",
      "Shipping Agent in Guangzhou China": "Our shipping agents in Guangzhou collect cargo across Guangzhou (Baiyun, Panyu, Huadu, Huangpu, Zengcheng), Foshan (Nanhai, Shunde Furniture & Appliances) and Jiangmen & Zhaoqing industrial parks, using box trucks with tailgate and 20ft/40ft drayage trucks.",
      "China Custom Shipping Agent in Guangzhou": "",
      "Freight Forwarder Guangzhou WhatsApp": "",
      "Freight Forwarder Guangzhou WhatsApp +86": "",
      "Freight Forwarder Guangzhou Contact": "",
    },
  },
  "/origins/shipping-from-shanghai": {
    intro: "",
    sections: {
      "Freight Forwarder Shanghai": "JCD Forwarder ships from Shanghai, Shanghai Municipality, by sea through Yangshan Deep-Water Port (SGH / YAS) and Waigaoqiao Free Trade Port Area (CNWGQ) and by air through Shanghai Pudong International Airport (PVG) and Shanghai Hongqiao International Airport (SHA). We collect from factories within about 150 km, with an average dispatch time of 3 hours after booking.",
      "Breakbulk Freight Forwarder to Port of Shanghai": "",
      "Freight Forwarder Shanghai Phone Number": "To book a pickup in Shanghai or ask for a quote, contact our dispatch desk on phone or WhatsApp +86 137 2424 6674, or email David@JCDforwarder.com. We answer 24/7 in English, Mandarin and Cantonese.",
      "China Shanghai Freight Forwarder": "As a freight forwarder in Shanghai, we work with local factories in sectors such as semiconductors, medical equipment and EV automotive parts, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
      "Freight Forwarder Shanghai China WhatsApp": "",
      "China Custom Shipping Agent in Shanghai": "Our shipping agents in Shanghai collect cargo across Shanghai (Pudong, Jiading, Songjiang, Minhang, Baoshan), Suzhou (SIP, Kunshan Electronics Park, Taicang, Changshu) and Wuxi, Changzhou, Nantong, Jiaxing, Huzhou, using box trucks, air-ride suspension trucks and 40hq container drayage trucks.",
      "China Custom Shanghai Freight Forwarder": "",
      "Freight Forwarder Shanghai Contact": "",
      "China Shipping Agent in Shanghai": "",
      "Freight Forwarder Shanghai WhatsApp": "",
      "Freight Forwarder Shanghai WhatsApp +86": "",
    },
  },
  "/origins/shipping-from-ningbo": {
    intro: "",
    sections: {
      "Freight Forwarder Ningbo": "JCD Forwarder ships from Ningbo, Zhejiang, by sea through Ningbo-Zhoushan Port (Beilun & Chuanshan Terminals) and by air through Ningbo Lishe International Airport / Shanghai PVG Transfer (NGB). We collect from factories within about 150 km, with an average dispatch time of 3 hours after booking.",
      "Freight Forwarder Ningbo Phone Number": "To book a pickup in Ningbo or ask for a quote, contact our dispatch desk on phone or WhatsApp +86 137 2424 6674, or email David@JCDforwarder.com. We answer 24/7 in English, Mandarin and Cantonese.",
      "Freight Forwarder Ningbo WhatsApp +86": "",
      "Freight Forwarder Ningbo WhatsApp": "",
      "Freight Forwarder Ningbo Contact": "",
      "Custom Ningbo Freight Forwarder": "As a freight forwarder in Ningbo, we work with local factories in sectors such as small home appliances (air fryers, plastic injection molds and outdoor power tools, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
      "Freight Forwarder Ningbo China": "",
      "Freight Forwarder Ningbo China WhatsApp": "",
    },
  },
  "/origins/shipping-from-tianjin": {
    intro: "",
    sections: {
      "China Shipping Agent in Tianjin": "JCD Forwarder ships from Tianjin, Tianjin Municipality, by sea through Port of Tianjin (Pacific International & Xingang) and by air through Tianjin Binhai International Airport (TSN). We collect from factories within about 200 km, with an average dispatch time of 4 hours after booking.",
      "China Custom Shipping Agent in Tianjin": "Our shipping agents in Tianjin collect cargo across Tianjin (Binhai New Area, Wuqing, Beichen, Jizhou), Beijing (Daxing, Yizhuang High-Tech Park, Shunyi) and Hebei Province (Baoding Solar Belt, Tangshan Steel, Shijiazhuang, Cangzhou Pipes), using heavy lowboy trailers, oog flatbed trucks and 40hq container carriers.",
      "Freight Forwarder Tianjin China WhatsApp": "To book a pickup in Tianjin or ask for a quote, contact our dispatch desk on phone or WhatsApp +86 137 2424 6674, or email David@JCDforwarder.com. We answer 24/7 in English, Mandarin and Cantonese.",
      "Freight Forwarder Tianjin China": "As a freight forwarder in Tianjin, we work with local factories in sectors such as steel pipes, heavy industrial machinery and solar panels, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
    },
  },
  "/origins/shipping-from-yiwu": {
    intro: "",
    sections: {
      "Freight Forwarder Yiwu China": "As a freight forwarder in Yiwu, we work with local factories in sectors such as small commodities, toys and fashion jewelry, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
      "China Yiwu Shipping Agent": "Our shipping agents in Yiwu collect cargo across Yiwu International Trade City (Districts 1, 2, 3, 4, 5), Huangyuan Market & Chouzhou Commercial Zone and Jinhua, Yongkang (Hardware Capital), Dongyang, Pujiang, using box trucks, lcl consolidation vans and 40hq container trailers.",
    },
  },
  "/origins/shipping-from-qingdao": {
    intro: "",
    sections: {
      "China Shipping Agent in Qingdao": "JCD Forwarder ships from Qingdao, Shandong, by sea through Port of Qingdao (Qianwan Container Terminal & Dongjiakou) and by air through Qingdao Jiaodong International Airport (TAO) and Weihai-Incheon Sea-Air Maritime Bridge (Korea Transfer). We collect from factories within about 200 km, with an average dispatch time of 4 hours after booking.",
      "Freight Forwarder Qingdao China": "As a freight forwarder in Qingdao, we work with local factories in sectors such as automotive tires, ceramic tiles and wood furniture, and ship their goods by air, sea and rail to 44 destination countries, including DDP door-to-door delivery.",
      "China Shipping Agent in Xiamen Qingdao": "",
      "Freight Forwarder Qingdao China WhatsApp": "To book a pickup in Qingdao or ask for a quote, contact our dispatch desk on phone or WhatsApp +86 137 2424 6674, or email David@JCDforwarder.com. We answer 24/7 in English, Mandarin and Cantonese.",
    },
  },
  "/tools/volumetric-calculator": {
    intro: "",
    sections: {
      "Shipping Cost Calculator from China": "This calculator works out the chargeable weight of your shipment from China, which is what air and express shipping costs are based on. Enter carton sizes and weights to compare air freight (divisor 6000), express courier (divisor 5000) and ocean LCL (CBM).",
      "Air Freight Calculator from China": "For air freight, chargeable weight is the higher of the actual weight and the volumetric weight, calculated as length × width × height in cm divided by 6000.",
      "How to Calculate Shipping Cost from China": "Measure each carton, calculate the volumetric weight, compare it with the actual weight, and use the higher figure. Multiply by the rate per kg for your route, or send us the chargeable weight for an all-in quote.",
      "Calculate Shipping Cost from China": "",
      "Volume Weight Calculator for Air Freight": "Example: 10 cartons of 50 × 40 × 40 cm have a volumetric weight of 133.3 kg, so if they weigh less than that in total, you are charged for 133.3 kg.",
    },
  },
  "/tools/tracking": {
    intro: "",
    sections: {
      "China Freight Forwarder Tracking": "Track DHL, FedEx and UPS courier shipments and JCD air waybills in one place, from factory pickup to signed delivery.",
    },
  },
  "/about-us": {
    intro: "",
    sections: {
      "Top Freight Forwarder in China": "JCD Forwarder is the trading name of Shenzhen Jiechengda International Freight Forwarding Co., Ltd., founded on 7 April 2015 and licensed as an NVOCC (GD20240307220907). We operate a 5,000 m² leased general logistics warehouse in Bao'an, Shenzhen, with our own team.",
      "Top 1 Freight Forwarder in China": "",
      "China Freight Forwarder Reviews": "We hold a 4.7 out of 5 rating from 48 verified buyer reviews on Alibaba, where you can read feedback from importers who ship containers, air cargo and Amazon inventory with us.",
      "Legit Freight Forwarder China 2026": "You can verify that we are a legitimate freight forwarder: check our NVOCC license number, our registered company name and our warehouse address before you ship.",
      "Custom Top 1 Freight Forwarder in China": "",
    },
  },
  "/contact": {
    intro: "",
    sections: {
      "China Freight Forwarder Contact Number": "Contact JCD Forwarder directly for quotes, bookings and customs questions. Phone and WhatsApp: +86 137 2424 6674. Email: David@JCDforwarder.com. Our dispatch desk answers 24/7 in English, Mandarin and Cantonese.",
      "Air Freight Forwarder China Contact": "",
      "Freight Forwarder China Contact": "",
      "Freight Forwarder China WhatsApp": "WhatsApp is the fastest way to reach our team. Send your cargo details to +86 137 2424 6674 and we normally reply with a quote within 2 hours.",
      "China Freight Forwarder Address": "Our headquarters and warehouse: Building C, No. 40 Yuesheng 2nd Road, Xinhe Community, Fuhai Street, Bao'an District, Shenzhen, China.",
    },
  },
  "/china-network": {
    intro: "",
    sections: {
      "A Freight Forwarder in China with Its Own Teams": "Much of what decides whether an import goes smoothly happens before the cargo leaves China: collecting goods from factories, checking cartons and labels, and preparing export documents. JCD Forwarder handles that work through five company-operated locations in Shenzhen, Guangzhou, Yiwu, Foshan and Dongguan, staffed by our own people.\n\nThe team that collects and checks your goods works for the same company that books the freight and answers your messages. So when a supplier is late, a label is wrong or a booking changes, you hear it from us directly.",
      "Why Local Teams Matter for Importers": "A shipping agent in China is most useful when it is close to your suppliers. Our teams can collect cargo from the factory, confirm that the goods match the order before they are loaded, and sort out problems with the supplier in Chinese the same day, so small issues are fixed before they turn into delays at the port.",
      "Freight Forwarder Warehouse in China": "Our warehouse is in Bao'an District, Shenzhen, in the same building as our head office. It has about 5,000 m² of leased general logistics space and is run by our own team. Most of our customers' cargo is received, checked, labelled and prepared for export here, close to Shenzhen airport and the Shekou and Yantian container terminals.",
      "Consolidating Orders from Several Suppliers": "If you buy from several factories, each supplier can deliver to our Shenzhen warehouse. We receive each delivery, count the cartons, check the labels and store the goods free of charge for up to 7 days while the rest arrive. Everything then ships together as one consignment: one booking, one set of export documents and, for LCL sea freight, one charge for the combined volume instead of a separate minimum charge for every supplier.",
      "How to Send Goods to Our Shenzhen Warehouse": "Tell us which suppliers you are buying from. We send each supplier our warehouse address, your shipping marks and our receiving instructions, or arrange a pickup from the factory. When the goods arrive we confirm the carton count and condition, and photograph anything that looks wrong so you can raise it with the supplier straight away.",
      "Collecting from Suppliers Beyond Our Five Cities": "Our five locations cover the Pearl River Delta and Yiwu, but your suppliers do not have to be there. We collect from factories across China and ship through seven main origin hubs, including Ningbo, Shanghai, Qingdao and Tianjin, and confirm the pickup details for each supplier before we book the freight.",
    },
    faqs: [
      { q: "Where are JCD Forwarder's offices in China?", a: "We have five company-operated locations in China: Shenzhen (our head office and warehouse), Guangzhou, Yiwu, Foshan and Dongguan. Four of them are in the Pearl River Delta in Guangdong province; Yiwu is in Zhejiang province." },
      { q: "Does JCD Forwarder have its own warehouse in China?", a: "Yes. Our warehouse in Bao'an District, Shenzhen, has about 5,000 m² of leased general logistics space and is run by our own team. We receive, check, label and consolidate cargo there, with up to 7 days of free storage while orders from different suppliers arrive." },
      { q: "Is the Shenzhen warehouse a bonded warehouse?", a: "No. It is a general logistics warehouse. Goods are stored there before export, and the export customs declaration is made when the shipment leaves China." },
      { q: "Can you collect from suppliers outside these five cities?", a: "Yes. We collect from suppliers across China and ship through seven main origin hubs, including Ningbo, Shanghai, Qingdao and Tianjin. Our team confirms the pickup arrangements for each supplier before booking." },
      { q: "How do I send goods from my supplier to your warehouse?", a: "Send us your supplier's contact details and the order information. We give the supplier our warehouse address, your shipping marks and our receiving instructions, or arrange a pickup from the factory. When the goods arrive, we confirm the carton count and condition." },
      { q: "Which ports and airports do your locations ship from?", a: "Shenzhen cargo usually sails from Yantian or Shekou, or flies from Shenzhen (SZX) or Hong Kong (HKG). Guangzhou and Foshan cargo uses Nansha port and Guangzhou Baiyun Airport (CAN). Dongguan cargo leaves from Humen, Shekou or Yantian, and Yiwu cargo usually sails from Ningbo-Zhoushan or travels by China-Europe rail." },
    ],
  },
  "/routes/shipping-from-china-to-pakistan": {
    intro: "",
    sections: {
      "Freight Forwarder China to Pakistan": "",
      "Shipping Agent China to Pakistan": "",
      "Sea Freight from China to Pakistan": "",
      "China Freight Forwarder DDP Service to Pakistan": "",
      "Air Freight Charges from China to Pakistan": "",
      "Sea Freight Charges from China to Pakistan": "",
      "Shipping Cost from China to Pakistan": "",
      "DDP Shipping from China to Pakistan": "",
      "Shipping Cost from China to Pakistan Alibaba": "",
      "How Much Shipping Cost from China to Pakistan": "",
      "Shipping Cost from China to Pakistan per kg": "",
    },
  },
  "/routes/shipping-from-china-to-europe": {
    intro: "",
    sections: {
      "Freight Forwarder China to Europe": "",
      "Air Freight from China to Europe": "",
      "Air Freight Rates from China to Europe": "",
      "Freight Forwarder China to Euro": "",
      "Container Shipping Cost from China to Europe": "",
      "Shipping Cost from China to Europe": "",
      "Shipping Agent from China to Europe": "",
      "Sea Freight from China to Europe": "",
      "Sea Freight Time from China to Europe": "",
      "Sea Freight Rates from China to Europe": "",
      "Sea Freight Routes from China to Europe": "",
    },
  },
  "/routes/shipping-from-china-to-south-africa": {
    intro: "",
    sections: {
      "Air Freight from China to South Africa": "",
      "Freight Forwarder China to South Africa": "",
      "Shipping Agent China to South Africa": "",
      "FedEx Shipping Agent from China to South Africa": "",
      "Shipping Cost from China to South Africa": "",
      "Air Freight Cost from China to South Africa": "",
      "DDP Shipping from China to South Africa": "",
      "Shipping Cost from China to South Africa per kg": "",
      "Sea Freight from China to South Africa": "",
      "Cheapest Air Freight from China to South Africa": "",
      "Sea Freight Rates from China to South Africa": "",
    },
  },
  "/routes/shipping-from-china-to-nigeria": {
    intro: "",
    sections: {
      "Shipping Agent from China to Nigeria": "",
      "Freight Forwarder China to Nigeria": "",
      "Cost of Shipping 40ft Container from China to Nigeria": "",
      "Cost of Shipping 20ft Container from China to Nigeria": "",
      "Cost of Shipping Container from China to Nigeria": "",
      "Shipping Cost from China to Nigeria": "",
      "Shipping Cost from China to Nigeria per kg": "",
      "Sea Shipping Cost from China to Nigeria": "",
      "Air Freight from China to Nigeria": "",
      "Sea Freight from China to Nigeria": "",
      "Cost of Air Freight from China to Nigeria": "",
      "Cheapest Shipping Company from China to Nigeria": "",
    },
  },
  "/routes/shipping-from-china-to-saudi-arabia": {
    intro: "",
    sections: {
      "Freight Forwarder China to Saudi Arabia": "",
      "Shipping Cost from China to Saudi Arabia": "",
      "Shipping Cost from China to Saudi Arabia DHL": "",
      "Air Freight from China to Saudi Arabia": "",
      "Freight Forwarder China to Saudi Arabia DDP": "",
      "Sea Freight from China to Saudi Arabia": "",
      "Sea Freight Time from China to Saudi Arabia": "",
      "Shipping Cost from China to Saudi Arabia per kg": "",
      "Shipping from China to Saudi Arabia": "",
      "DDP Shipping from China to Saudi Arabia": "",
      "Shipping Agent from China to Saudi Arabia": "",
      "Door to Door Shipping Agent China to Saudi Arabia": "",
    },
  },
  "/routes/shipping-from-china-to-jordan": {
    intro: "",
    sections: {
      "Shipping Cost from China to Jordan": "",
      "Air Freight Rate per kg from China to Jordan 2024": "",
      "Air Freight Cost per kg from China to Jordan 2024": "",
      "Air Freight Rate per kg from China to Jordan": "",
      "Air Freight from China to Jordan Cost per kg 2025": "",
      "Shipping Cost from China to Jordan per kg": "",
      "Air Freight from China to Jordan Cost per kg": "",
      "Air Freight Rate per kg from China to Jordan 2025": "",
      "DDP Shipping from China to Jordan": "",
    },
  },
  "/routes/shipping-from-china-to-brazil": {
    intro: "",
    sections: {
      "Freight Forwarder China to Brazil": "",
      "Customized Air Freight from China to Brazil": "",
      "Shipping Agent China to Brazil": "",
      "Sea Freight from China to Brazil Customized": "",
      "Chinese Freight Forwarder from China to Brazil": "",
    },
  },
  "/routes/shipping-from-china-to-indonesia": {
    intro: "",
    sections: {
      "Shipping Cost from China to Indonesia": "",
      "Freight Forwarder China to Indonesia": "",
      "DHL Shipping Cost from China to Indonesia": "",
      "Sea Freight from China to Indonesia": "",
      "Shipping Agent China to Indonesia": "",
    },
  },
  "/routes/shipping-from-china-to-russia": {
    intro: "",
    sections: {
      "Freight Forwarder China to Russia": "",
      "Average Shipping Cost from China to Russia": "",
      "Chinese Freight Forwarder from China to Russia": "",
      "Shipping Cost from China to Russia": "",
      "Air Freight Time from China to Russia": "",
      "Sea Freight Delivery Time from China to Russia": "",
      "Air Freight Delivery Time from China to Russia": "",
      "Shipping from China to Russia": "",
    },
  },
  "/routes/shipping-from-china-to-ghana": {
    intro: "",
    sections: {
      "Shipping Agent from China to Ghana": "",
      "Best Shipping Agent from China to Ghana": "",
      "Freight Forwarder from China to Ghana": "",
      "Air Freight from China to Ghana": "",
      "Shipping Cost from China to Ghana": "",
      "Cost of Shipping 40ft Container from China to Ghana": "",
      "Alibaba Shipping Cost from China to Ghana": "",
      "DHL Shipping Cost from China to Ghana": "",
      "Shipping from China to Ghana": "",
    },
  },
  "/routes/shipping-from-china-to-israel": {
    intro: "",
    sections: {
      "Shipping Cost from China to Israel": "",
      "Freight Forwarder China to Israel": "",
      "Sea Freight from China to Israel": "",
      "Air Freight Cost per kg from China to Israel": "",
      "Shipping Cost from China to Israel per kg": "",
      "[shipping Agent China to Israel]": "",
    },
  },
  "/routes/shipping-from-china-to-peru": {
    intro: "",
    sections: {
      "Freight Forwarder China to Peru": "",
      "Cheap Sea Freight from China to Peru": "",
      "Chinese Freight Forwarder from China to Peru": "",
    },
  },
  "/routes/shipping-from-china-to-kuwait": {
    intro: "",
    sections: {
      "Freight Forwarder China to Kuwait": "",
      "Shipping Cost from China to Kuwait": "",
      "Shipping Cost from China to Kuwait per kg": "",
      "Shipping Agent from China to Kuwait": "",
      "Chinese Freight Forwarder from China to Kuwait": "",
      "Shipping from China to Kuwait": "",
    },
  },
  "/routes/shipping-from-china-to-nepal": {
    intro: "",
    sections: {
      "Shipping Cost from China to Nepal": "",
      "Shipping Agent from China to Nepal": "",
      "Air Freight Time from China to Nepal": "",
      "Sea Freight Cost per kg from China to Nepal": "",
      "Shipping Cost from China to Nepal per kg": "",
      "Air Freight Cost from China to Nepal per kg": "",
    },
  },
  "/routes/shipping-from-china-to-sri-lanka": {
    intro: "",
    sections: {
      "Shipping Cost from China to Sri Lanka": "",
      "Shipping Agent China to Sri Lanka": "",
      "China to Sri Lanka Freight Forwarder": "",
      "Safety Sea Freight from China to Sri Lanka": "",
      "Air Freight Charges from China to Sri Lanka": "",
    },
  },
  "/routes/shipping-from-china-to-ukraine": {
    intro: "",
    sections: {
      "Freight Forwarder China to Ukraine": "",
      "Shipping Agent from China to Ukraine": "",
      "Chinese Freight Forwarder from China to Ukraine": "",
    },
  },
  "/routes/shipping-from-china-to-new-zealand": {
    intro: "",
    sections: {
      "Freight Forwarder China to New Zealand": "",
      "China Shipping Agent to New Zealand": "",
      "Sea Freight from China to New Zealand": "",
    },
  },
  "/routes/shipping-from-china-to-nz": {
    intro: "",
    sections: {
      "Freight Forwarder China to NZ": "",
      "Air Freight from China to NZ": "",
      "Shipping Cost from China to NZ": "",
    },
  },
  "/routes/shipping-from-china-to-morocco": {
    intro: "",
    sections: {
      "Shipping Cost from China to Morocco": "",
      "Air Freight Cost per kg from China to Morocco": "",
      "Shipping Cost from China to Morocco per kg": "",
      "Shipping Time from China to Morocco Sea Freight": "",
      "Shipping Agent China to Morocco": "",
      "Sea Freight from China to Morocco": "",
      "Freight Forwarder China to Morocco": "",
      "Chinese Freight Forwarder from China to Morocco": "",
    },
  },
  "/routes/shipping-from-china-to-kenya": {
    intro: "",
    sections: {
      "Shipping Cost from China to Kenya": "",
      "Shipping Agent from China to Kenya": "",
      "Best Shipping Agent from China to Kenya": "",
      "1 CBM Shipping Cost from China to Kenya": "",
      "Cost of Shipping Container from China to Kenya": "",
      "Shipping from China to Kenya Cost per kg": "",
      "Freight Forwarder China to Kenya": "",
      "Sea Freight from China to Kenya": "",
      "Supply Sea Freight from China to Kenya": "",
      "Sea Freight Charges from China to Kenya": "",
      "Air Freight from China to Kenya Supply": "",
    },
  },
  "/routes/shipping-from-china-to-iraq": {
    intro: "",
    sections: {
      "Shipping Cost from China to Iraq": "",
      "Shipping Cost from China to Iraq per kg": "",
      "Air Freight Cost from China to Iraq per kg": "",
      "DDP Shipping from China to Iraq": "",
      "Shipping from China to Iraq Freight Forwarder": "",
      "Custom Air Freight from China to Iraq": "",
      "Air Freight from China to Iraq": "",
      "Freight Forwarder from China to Iraq": "",
      "Air Freight from China to Iraq Service": "",
      "Chinese Freight Forwarder from China to Iraq": "",
    },
  },
  "/routes/shipping-from-china-to-tanzania": {
    intro: "",
    sections: {
      "Shipping Cost from China to Tanzania": "",
      "Shipping Agent from China to Tanzania": "",
    },
  },
  "/routes/shipping-from-china-to-lebanon": {
    intro: "",
    sections: {
      "Shipping Cost from China to Lebanon": "",
    },
  },
  "/routes/shipping-from-china-to-oman": {
    intro: "",
    sections: {
      "Shipping from China to Oman": "",
      "Shipping Cost from China to Oman": "",
      "Air Freight to Oman from China Supply": "",
      "Air Freight from China to Oman": "",
      "Customized Air Freight to Oman from China": "",
      "Shipping Agent from China to Oman": "",
      "Freight Forwarder China to Oman": "",
      "Chinese Freight Forwarder from China to Oman": "",
    },
  },
  "/routes/shipping-from-china-to-algeria": {
    intro: "",
    sections: {
      "Shipping Cost from China to Algeria": "",
      "Shipping Cost from China to Algeria per kg": "",
      "Freight Forwarder China to Algeria": "",
    },
  },
  "/routes/shipping-from-china-to-angola": {
    intro: "",
    sections: {
      "Kua Freight Forwarder Angola China": "",
    },
  },
  "/routes/shipping-from-china-to-qatar": {
    intro: "",
    sections: {
      "Shipping from China to Qatar": "",
      "Freight Forwarder China to Qatar": "",
      "Shipping Cost from China to Qatar": "",
      "Freight Forwarder China to Qatar by Express": "",
      "China to Qatar Shipping Agent": "",
      "Air Freight from China to Qatar": "",
    },
  },
  "/routes/shipping-from-china-to-iran": {
    intro: "",
    sections: {
      "Shipping Cost from China to Iran": "",
      "Shipping Agent from China to Iran": "",
      "Shipping Cost from China to Iran per kg": "",
      "Air Freight Cost from China to Iran per kg": "",
      "Chinese Freight Forwarder from China to Iran": "",
      "Freight Forwarder China to Iran": "",
    },
  },
  "/routes/shipping-from-china-to-libya": {
    intro: "",
    sections: {
      "Shipping Cost from China to Libya per kg": "",
      "Shipping Cost from China to Libya": "",
    },
  },
  "/routes/shipping-from-china-to-armenia": {
    intro: "",
    sections: {
      "Shipping Cost Container from China to Armenia": "",
    },
  },
  "/routes/shipping-from-china-to-dominican": {
    intro: "",
    sections: {
      "Freight Forwarder China to Dominican Republic": "",
      "Sea Freight from China to Dominican Republic": "",
    },
  },
  "/routes/shipping-from-china-to-syria": {
    intro: "",
    sections: {
      "Shipping Cost from China to Syria": "",
    },
  },
  "/routes/shipping-from-china-to-egypt": {
    intro: "",
    sections: {
      "Custom Air Freight from China to Egypt": "",
      "Shipping from China to Egypt Cost": "",
      "Shipping Cost from China to Egypt per kg": "",
      "Air Freight from China to Egypt": "",
      "Shipping Cost Wheel Loader from China to Egypt": "",
    },
  },
  "/routes/shipping-from-china-to-bolivia": {
    intro: "",
    sections: {
      "Freight Forwarder from China to Bolivia": "",
    },
  },
  "/routes/shipping-from-china-to-iceland": {
    intro: "",
    sections: {
      "Air Freight from China to Iceland Customized": "",
      "Fair Price Sea Freight from China to Iceland": "",
      "Supply Sea Freight from China to Iceland": "",
      "Sea Freight from China to Iceland Quotes": "",
      "Air Freight from China to Iceland Company": "",
      "Air Freight from China to Iceland Supply": "",
      "Air Freight from China to Iceland Quotes": "",
      "Cheap Sea Freight from China to Iceland for Sale": "",
      "Cheap Sea Freight from China to Iceland": "",
      "Air Freight from China to Iceland Price": "",
      "Low Price Air Freight from China to Iceland": "",
    },
  },
  "/routes/shipping-from-china-to-yemen": {
    intro: "",
    sections: {
      "Shipping Cost from China to Yemen": "",
      "Shipping Cost from China to Yemen per kg": "",
    },
  },
  "/routes/shipping-from-china-to-colombia": {
    intro: "",
    sections: {
      "Freight Forwarder China to Colombia": "",
      "Chinese Freight Forwarder from China to Colombia": "",
      "China Shipping Agent to Colombia": "",
      "Shipping Cost from China to Colombia": "",
    },
  },
  "/routes/shipping-from-china-to-senegal": {
    intro: "",
    sections: {
      "Freight Forwarder China to Senegal": "",
    },
  },
  "/routes/shipping-from-china-to-ecuador": {
    intro: "",
    sections: {
      "Shipping Cost from China to Ecuador Tablets": "",
      "Freight Forwarder from China to Ecuador": "",
    },
  },
  "/routes/shipping-from-china-to-georgia": {
    intro: "",
    sections: {
      "Shipping Cost from China to Georgia per CBM LCL": "",
    },
  },
  "/routes/shipping-from-china-to-chile": {
    intro: "",
    sections: {
      "Sea Freight from China to Chile": "",
    },
  },
  "/routes/shipping-from-china-to-paraguay": {
    intro: "",
    sections: {
      "Freight Forwarder from China to Paraguay": "",
    },
  },
  "/routes/shipping-from-china-to-hong-kong": {
    intro: "",
    sections: {
      "China Shipping Agent in Hong Kong": "",
      "China Custom Shipping Agent in Hong Kong": "",
    },
  },
  "/routes/shipping-from-china-to-trinidad": {
    intro: "",
    sections: {
      "Freight Forwarder China to Trinidad": "",
      "Freight Forwarder China to Trinidad and Tobago": "",
      "Shipping Cost from China to Trinidad": "",
    },
  },
  "/routes/shipping-from-china-to-venezuela": {
    intro: "",
    sections: {
      "Chinese Freight Forwarder from China to Venezuela": "",
    },
  },
  "/routes/shipping-from-china-to-botswana": {
    intro: "",
    sections: {
      "China Shipping Agent to Botswana": "",
      "Wholesale China Shipping Agent to Botswana": "",
    },
  },
  "/routes/shipping-from-china-to-turkey": {
    intro: "",
    sections: {
      "Chinese Freight Forwarder from China to Turkey": "",
      "Shipping Cost from China to Turkey per kg": "",
      "Shipping Cost from China to Turkey": "",
      "Freight Forwarder China to Turkey": "",
    },
  },
  "/routes/shipping-from-china-to-tonga": {
    intro: "",
    sections: {
      "Low Cost Shipping from China to Tonga": "",
    },
  },
  "/routes/shipping-from-china-to-liechtenstein": {
    intro: "",
    sections: {
      "China Shipping Agent to Liechtenstein": "",
    },
  },
  "/routes/shipping-from-china-to-jamaica": {
    intro: "",
    sections: {
      "Freight Forwarder China to Jamaica": "",
      "Shipping Cost from China to Jamaica": "",
    },
  },
  "/routes/shipping-from-china-to-uzbekistan": {
    intro: "",
    sections: {
      "China to Uzbekistan Freight Forwarder": "",
      "Shipping Cost from China to Uzbekistan per kg": "",
    },
  },
  "/routes/shipping-from-china-to-mauritius": {
    intro: "",
    sections: {
      "Shipping Cost from China to Mauritius": "",
      "Freight Forwarder China to Mauritius": "",
    },
  },
  "/routes/shipping-from-china-to-argentina": {
    intro: "",
    sections: {
      "Freight Forwarder China to Argentina": "",
      "Chinese Freight Forwarder from China to Argentina": "",
    },
  },
  "/routes/shipping-from-china-to-zimbabwe": {
    intro: "",
    sections: {
      "Air Freight from China to Zimbabwe": "",
      "Shipping Cost from China to Zimbabwe": "",
    },
  },
  "/routes/shipping-from-china-to-latvia": {
    intro: "",
    sections: {
      "Customized Sea Freight from China to Latvia": "",
      "Air Freight from China to Latvia Customized": "",
    },
  },
  "/routes/shipping-from-china-to-ethiopia": {
    intro: "",
    sections: {
      "Shipping Cost from China to Ethiopia": "",
    },
  },
  "/routes/shipping-from-china-to-palestine": {
    intro: "",
    sections: {
      "Shipping Cost from China to Palestine": "",
    },
  },
  "/routes/shipping-from-china-to-djibouti": {
    intro: "",
    sections: {
      "Shipping Cost from China to Djibouti": "",
    },
  },
  "/routes/shipping-from-china-to-switzerland": {
    intro: "",
    sections: {
      "Air Freight from China to Switzerland": "",
      "Sea Freight from China to Switzerland": "",
      "Freight Forwarder Shenzhen to Switzerland": "",
    },
  },
  "/routes/shipping-from-china-to-afghanistan": {
    intro: "",
    sections: {
      "Shipping Cost from China to Afghanistan": "",
    },
  },
  "/routes/shipping-from-china-to-cameroon": {
    intro: "",
    sections: {
      "Low Cost Shipping from China to Douala": "",
      "Freight Forwarder China to Cameroon": "",
      "Air Freight Time from China to Cameroon": "",
      "Shipping Agent from China to Cameroon Company": "",
    },
  },
  "/routes/shipping-from-china-to-erbil": {
    intro: "",
    sections: {
      "Air Freight from China to Erbil Customized": "",
      "Custom Air Freight from China to Erbil": "",
      "Air Freight from China to Erbil Quotes": "",
    },
  },
  "/routes/shipping-from-china-to-somalia": {
    intro: "",
    sections: {
      "Shipping Cost from China to Somalia": "",
    },
  },
  "/routes/shipping-from-china-to-zambia": {
    intro: "",
    sections: {
      "Fycargo China Zambia Freight Forwarder": "",
      "Shipping Cost from China to Zambia": "",
    },
  },
  "/routes/shipping-from-china-to-myanmar": {
    intro: "",
    sections: {
      "Shipping Cost from China to Myanmar": "",
    },
  },
  "/routes/shipping-from-china-to-surinam": {
    intro: "",
    sections: {
      "Shipping Agent from China to Surinam": "",
      "Freight Forwarder from China to Surinam": "",
    },
  },
  "/routes/shipping-from-china-to-guam": {
    intro: "",
    sections: {
      "Low Cost Shipping from China to Guam": "",
    },
  },
  "/routes/shipping-from-china-to-cambodia": {
    intro: "",
    sections: {
      "Shipping Cost from China to Cambodia": "",
      "Air Freight Service from China to Cambodia": "",
    },
  },
  "/routes/shipping-from-china-to-panama": {
    intro: "",
    sections: {
      "China Shipping Agent to Panama": "",
    },
  },
  "/routes/shipping-from-china-to-malawi": {
    intro: "",
    sections: {
      "Air Freight from China to Malawi": "",
      "Air Freight from China to Malawi Price": "",
      "Air Freight from China to Malawi Supply": "",
      "Shipping Cost from China to Malawi": "",
    },
  },
  "/routes/shipping-from-china-to-uganda": {
    intro: "",
    sections: {
      "Cost of Shipping from China to Uganda": "",
    },
  },
  "/routes/shipping-from-china-to-mozambique": {
    intro: "",
    sections: {
      "Freight Forwarder China to Mozambique": "",
    },
  },
  "/routes/shipping-from-china-to-togo": {
    intro: "",
    sections: {
      "Sea Freight from China to Togo Lome": "",
    },
  },
  "/routes/shipping-from-china-to-tunisia": {
    intro: "",
    sections: {
      "Shipping Cost from China to Tunisia": "",
      "China Shipping Agent to Tunisia": "",
    },
  },
  "/routes/shipping-from-china-to-uruguay": {
    intro: "",
    sections: {
      "Freight Forwarder from China to Uruguay": "",
    },
  },
  "/routes/shipping-from-china-to-middle-east": {
    intro: "",
    sections: {
      "Air Freight Time from China to Middle East": "",
      "China to Middle East Shipping Agent": "",
    },
  },
  "/routes/shipping-from-china-to-tajikistan": {
    intro: "",
    sections: {
      "China to Tajikistan Freight Forwarder": "",
    },
  },
  "/routes/shipping-from-china-to-namibia": {
    intro: "",
    sections: {
      "Shipping Agent from China to Namibia": "",
    },
  },
  "/routes/shipping-from-china-to-ivory-coast": {
    intro: "",
    sections: {
      "Freight Forwarder China to Ivory Coast": "",
    },
  },
  "/routes/shipping-from-china-to-kazakhstan": {
    intro: "",
    sections: {
      "Shipping Cost from China to Kazakhstan per kg": "",
    },
  },
  "/origins/shipping-from-zhengzhou": {
    intro: "",
    sections: {
      "China Shipping Agent in Zhengzhou": "",
      "Freight Forwarder Zhengzhou China": "",
      "Freight Forwarder Zhengzhou China WhatsApp": "",
      "China Custom Shipping Agent in Zhengzhou": "",
    },
  },
  "/origins/shipping-from-zhuhai": {
    intro: "",
    sections: {
      "Freight Forwarder Zhuhai China": "",
      "Freight Forwarder Zhuhai China WhatsApp": "",
    },
  },
  "/origins/shipping-from-beijing": {
    intro: "",
    sections: {
      "China Custom Shipping Agent in Beijing": "",
      "China Shipping Agent in Beijing": "",
    },
  },
  "/origins/shipping-from-jinan": {
    intro: "",
    sections: {
      "Freight Forwarder Jinan China": "",
    },
  },
  "/origins/shipping-from-xiamen": {
    intro: "",
    sections: {
      "Freight Forwarder Xiamen China": "",
      "China Custom Shipping Agent in Xiamen": "",
      "China Shipping Agent in Xiamen": "",
    },
  },
  "/origins/shipping-from-dalian": {
    intro: "",
    sections: {
      "Freight Forwarder Dalian China": "",
    },
  },
  "/origins/shipping-from-wuhan": {
    intro: "",
    sections: {
      "China Custom Shipping Agent in Wuhan": "",
      "China Shipping Agent in Wuhan": "",
      "Freight Forwarder Wuhan China WhatsApp": "",
    },
  },
  "/origins/shipping-from-wuxi": {
    intro: "",
    sections: {
      "Freight Forwarder Wuxi China": "",
      "Freight Forwarder Wuxi China WhatsApp": "",
    },
  },
  "/origins/shipping-from-chongqing": {
    intro: "",
    sections: {
      "Freight Forwarder Chongqing China": "",
      "Freight Forwarder Chongqing China WhatsApp": "",
      "China Custom Shipping Agent in Chongqing": "",
      "China Shipping Agent in Chongqing": "",
    },
  },
  "/origins/shipping-from-nantong": {
    intro: "",
    sections: {
      "Freight Forwarder Nantong China": "",
    },
  },
  "/origins/shipping-from-wenzhou": {
    intro: "",
    sections: {
      "Freight Forwarder Wenzhou China": "",
    },
  },
  "/origins/shipping-from-putian": {
    intro: "",
    sections: {
      "Freight Forwarder Putian China": "",
    },
  },
  "/origins/shipping-from-changzhou": {
    intro: "",
    sections: {
      "Freight Forwarder Changzhou China": "",
    },
  },
  "/origins/shipping-from-zhongshan": {
    intro: "",
    sections: {
      "Freight Forwarder Zhongshan China": "",
    },
  },
  "/origins/shipping-from-jinhua": {
    intro: "",
    sections: {
      "Freight Forwarder Jinhua China": "",
    },
  },
  "/origins/shipping-from-chengdu": {
    intro: "",
    sections: {
      "China Shipping Agent in Chengdu": "",
      "Freight Forwarder Chengdu China WhatsApp": "",
      "China Custom Shipping Agent in Chengdu": "",
      "Freight Forwarder Chengdu China": "",
    },
  },
  "/origins/shipping-from-nanjing": {
    intro: "",
    sections: {
      "Freight Forwarder Nanjing China": "",
    },
  },
  "/origins/shipping-from-jiaxing": {
    intro: "",
    sections: {
      "Freight Forwarder Jiaxing China": "",
    },
  },
  "/origins/shipping-from-dongguan": {
    intro: "",
    sections: {
      "Freight Forwarder Dongguan China": "",
    },
  },
  "/origins/shipping-from-hangzhou": {
    intro: "",
    sections: {
      "Freight Forwarder Hangzhou China": "",
      "Freight Forwarder Hangzhou China WhatsApp": "",
    },
  },
  "/origins/shipping-from-fuzhou": {
    intro: "",
    sections: {
      "Freight Forwarder Fuzhou China": "",
    },
  },
  "/origins/shipping-from-foshan": {
    intro: "",
    sections: {
      "Freight Forwarder Foshan China": "",
      "Freight Forwarder Foshan China WhatsApp": "",
    },
  },
  "/origins/shipping-from-quanzhou": {
    intro: "",
    sections: {
      "Freight Forwarder Quanzhou China": "",
    },
  },
  "/origins/shipping-from-suzhou": {
    intro: "",
    sections: {
      "Freight Forwarder Suzhou China": "",
    },
  },
  "/blog/shipping-battery-from-china": {
    intro: "",
    sections: {
      "Shipping Battery from China": "",
    },
  },
  "/blog/shipping-samples-from-china": {
    intro: "",
    sections: {
      "Shipping Samples from China": "",
    },
  },
  "/tools/freight-insurance-calculator": {
    intro: "",
    sections: {
      "Shipping Insurance Cost Calculator": "",
      "Freight Insurance Calculator": "",
      "Ocean Freight Insurance Calculator": "",
      "Freight Insurance Cost Calculator": "",
    },
  },
  "/tools/freight-emissions-calculator": {
    intro: "",
    sections: {
      "Freight Emissions Calculator": "",
    },
  },
  "/tools/freight-class-calculator": {
    intro: "",
    sections: {
      "Freight Weight Class Calculator": "",
      "Density Calculator for Freight Class": "",
      "Freight Linear Feet Calculator": "",
      "Freight Calculator LTL": "",
      "Freight Quote Class Calculator": "",
    },
  },
  "/blog/how-to-get-a-freight-forwarder-in-china": {
    intro: "",
    sections: {
      "How to Get a Freight Forwarder in China": "",
      "How to Find a Freight Forwarder in China": "",
      "What Is a Freight Forwarder in China": "",
      "Do You Have a Freight Forwarder in China?": "",
      "Do You Have Your Own Freight Forwarder in China?": "",
      "Do You Have a Freight Forwarder in China Meaning": "",
      "How to Get Shipping Agent in China": "",
      "How to Find a Shipping Agent in China": "",
      "What Is a Shipping Agent in China": "",
      "Why Is Shipping from China So Expensive": "",
      "How Long Is Shipping from China": "",
      "How Much Does Shipping from China Cost": "",
      "What Is the Best Shipping Agent Right Now China": "",
    },
    faqs: [
      { q: "Do you have a freight forwarder in China?", a: "" },
      { q: "How to find freight forwarder in China?", a: "" },
      { q: "How to find shipping agent in China?", a: "" },
      { q: "How to get a shipping agent in China?", a: "" },
      { q: "What is freight forwarder in China?", a: "" },
      { q: "How to get freight forwarder in China?", a: "" },
      { q: "Do you have freight forwarder in China?", a: "" },
      { q: "Do you have shipping agent in China?", a: "" },
      { q: "How do i get a shipping agent in China?", a: "" },
      { q: "What is shipping agent in China?", a: "" },
      { q: "How much does shipping from China cost Alibaba?", a: "" },
      { q: "What does shipping from China cost?", a: "" },
      { q: "How much does shipping from China cost?", a: "" },
      { q: "Do i need a shipping agent in China?", a: "" },
      { q: "How to find shipping agent China?", a: "" },
      { q: "How can i get a shipping agent in China?", a: "" },
      { q: "How much should shipping from China cost?", a: "" },
      { q: "How much does shipping cost from China?", a: "" },
      { q: "Why shipping cost is high from China?", a: "" },
      { q: "How to reduce shipping cost from China?", a: "" },
      { q: "What is the best shipping agent from China?", a: "" },
      { q: "How much cost shipping from China?", a: "" },
      { q: "How do i get a freight forwarder in China?", a: "" },
      { q: "How to choose freight forwarder China?", a: "" },
    ],
  },
  "/services": {
    intro: "",
    sections: {
      "Freight Forwarding Services": "JCD Forwarder offers complete freight forwarding services from China: air freight, sea freight (FCL and LCL), China-Europe rail, trucking, express courier, DDP door-to-door delivery and Amazon FBA logistics, all managed from our Shenzhen headquarters.",
    },
  },
  "/tools": {
    intro: "",
    sections: {
      "Freight Cost Calculator": "Our free freight calculators help you estimate before you ask for a quote: check chargeable weight, convert CBM and units, plan how cartons fit in a container, and compare Incoterms.",
      "Freight Shipping Rates Calculator": "Freight rates are based on chargeable weight or volume. Start with the volumetric weight calculator, then send the result to us for an all-in rate.",
      "International Shipping Rates Calculator": "",
      "Freight Shipping Quote Calculator": "",
      "Shipping Calculator by Weight": "Air freight uses the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000); express couriers usually divide by 5000.",
      "Shipping Container Freight Calculator": "The 3D container loading calculator shows how many cartons fit into a 20GP, 40GP, 40HQ or 45HQ container and the fill rate.",
      "Truck Freight Calculator": "",
      "Freight Cost Calculator International": "",
      "Ocean Freight Cost Calculator": "",
      "Online Sea Freight Calculator": "",
      "Cost of Shipping Calculator": "",
    },
  },
  "/tools/container-loading-calculator": {
    intro: "",
    sections: {
      "Container Loading Calculator": "Our container loading calculator shows in 3D how your cartons fit into a 20GP, 40GP, 40HQ or 45HQ container, with the volume fill rate and payload weight limits.",
      "Free Container Loading Calculator": "The calculator is free to use and needs no sign-up. Enter carton dimensions, weight and quantity to see whether your order needs LCL space or a full container.",
      "Shipping Box Size Calculator": "Try different carton sizes to see which packing gives the best container fill and the lowest cost per unit.",
      "Shipping Box Calculator": "",
    },
  },
  "/tools/shipping-unit-converter": {
    intro: "",
    sections: {
      "Shipping CBM Calculator": "Use this free CBM calculator to work out the cubic metres of your cartons and convert between centimetres and inches, and kilograms and pounds.",
      "Free CBM Calculator": "",
      "CBM Calculator in Inches": "If you measure in inches, the converter changes the dimensions to centimetres first, so you get the same CBM result.",
      "CBM Calculator Cm": "CBM = length × width × height in cm ÷ 1,000,000. For example, a 50 × 40 × 40 cm carton is 0.08 CBM.",
      "CBM to kg Calculator": "Carriers convert volume to weight with a fixed ratio: air freight uses 1 CBM = 167 kg, so light but bulky cargo is charged on its volume.",
      "kg to CBM Calculator": "",
      "CBM Calculator for Shipping": "",
      "CBM Freight Calculator": "",
      "Cubic Shipping Calculator": "",
      "Shipping Girth Calculator": "",
      "Shipping Density Calculator": "",
    },
  },
  "/tools/proforma-invoice-generator": {
    intro: "",
    sections: {
      "Free Proforma Invoice Template Download": "Create a proforma or commercial invoice online, with automatic subtotals, freight costs and Incoterms, and download it as a printable A4 PDF.",
      "Difference Between Proforma Invoice and Commercial Invoice": "A proforma invoice is a quotation sent before the sale, often to request advance payment or open a letter of credit. A commercial invoice is the final bill issued when the goods ship, and customs uses it to calculate duties.",
      "Proforma Invoice Format": "A proforma invoice normally shows seller and buyer details, product descriptions, HS codes, quantities, unit prices, the Incoterm, payment terms and the validity date.",
      "Proforma Invoice Download Pdf": "",
      "Proforma Invoice for Advance Payment": "Suppliers often send a proforma invoice to request a deposit before production starts. The final commercial invoice then confirms the shipped quantities and values.",
      "Proforma Commercial Invoice": "",
      "Difference Between Commercial Invoice and Proforma Invoice": "",
    },
  },
  "/tools/incoterms": {
    intro: "",
    sections: {
      "Incoterms Chart": "This Incoterms 2020 chart compares all 11 rules, from EXW to DDP, and shows who pays for freight, who handles export and import customs, and where risk passes from seller to buyer.",
      "FCA Incoterms 2020": "Under FCA (Free Carrier), the seller clears the goods for export and hands them to the buyer's carrier at an agreed place. Risk passes to the buyer at that point.",
      "What Are FCA Incoterms": "",
      "Shipping Incoterms": "Incoterms are standard trade rules that define the seller's and buyer's responsibilities for transport, insurance and customs. FOB, CIF, EXW and DDP are the terms used most often for shipments from China.",
      "Air Freight Incoterms": "For air freight, choose rules that work for any transport mode, such as FCA, CPT, CIP, DAP, DPU or DDP. FOB and CIF are meant for sea and inland waterway transport.",
      "Incoterms 2000": "",
      "Incoterms Explanation": "",
      "Air Incoterms": "",
      "Incoterms FOB Destination": "",
      "DDP Incoterms 2020": "Under DDP (Delivered Duty Paid), the seller delivers the goods to the buyer's named place, cleared for import, with all duties and taxes paid. It places the most responsibility on the seller.",
      "Incoterms DDP Meaning": "",
    },
  },
  "/routes/shipping-from-china-to-belgium": {
    intro: "",
    sections: {
      "Shipping from China to Belgium": "Shipping from China to Belgium with JCD Forwarder covers air freight in about 8–10 business days and sea freight in about 40–50 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in Belgium, with duties and taxes handled through our DDP service.",
      "Shipping China to Belgium": "",
      "Shipping from China to Belgium Company": "Our shipping agents in China collect, check and document your cargo, then deliver it through Port of Antwerp-Bruges (BEANR), Zeebrugge (BEZEE), Liege Airport (LGG - JCD European Cargo Hub) and Brussels Airport (BRU). Clearance in Belgium is handled with Belgian Customs. Key requirement: EU EORI registration mandatory.",
      "China to Belgium Shipping Time": "Typical door-to-door transit times from China to Belgium: Air freight: about 8–10 business days; Sea freight: about 40–50 days.",
      "Shipping Cost China to Belgium": "The cost of shipping from China to Belgium depends on the transport mode, the chargeable weight or volume and the duty on your products. Air freight is charged on the higher of actual and volumetric weight (L × W × H in cm ÷ 6000), and sea LCL by cubic metre. Import tax in Belgium: 21% VAT. Send us your cargo details for an all-in DDP quote, normally within 2 hours.",
      "China to Belgium Door to Door Service": "",
      "China to Belgium": "",
      "Freight from China to Belgium": "",
      "Import Tax China to Belgium": "Imports into Belgium are cleared by Belgian Customs. Duty and tax are calculated as follows: Customs Duty = CIF Value x TARIC Rate; BTW/TVA = (CIF Value + Duty) x 21%. Requirements include: EU EORI registration mandatory; Liege Airport (LGG) designated as primary Chinese e-commerce air cargo gateway. With our DDP service, we pay these duties and taxes for you.",
      "China Sea Container to Belgium": "Sea freight from China to Belgium departs from Shenzhen Yantian (YTN), Ningbo (NGB) and Shanghai (SGH) to Port of Antwerp (BEANR). The ocean voyage takes about 26–30 days, and door-to-door delivery about 40–50 days. Included: Europe's #2 container port; Direct rail and barge inland connectivity.",
    },
  },
  "/routes/shipping-from-china-to-austria": {
    intro: "",
    sections: {
      "Shipping from China to Austria": "JCD Forwarder ships from China to Austria by air freight in about 8–12 business days and rail freight in about 42–48 days. One team handles factory pickup, export customs, transport, import clearance and final delivery, and you can choose DDP so duties are paid before the goods arrive.",
      "China to Austria Shipping": "",
      "Freight from China to Austria": "",
      "China to Austria": "",
    },
  },
  "/routes/shipping-from-china-to-denmark": {
    intro: "",
    sections: {
      "Shipping from China to Denmark": "Shipping from China to Denmark with JCD Forwarder covers air freight in about 8–12 business days and sea freight in about 45–55 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in Denmark, with duties and taxes handled through our DDP service.",
      "Air Freight China to Denmark": "Air freight from China to Denmark departs from Guangzhou (CAN) and Hong Kong (HKG) and arrives at Copenhagen (CPH). Door-to-door delivery takes about 8–12 business days. Included: PostNord / GLS Denmark delivery; Duties paid.",
      "China to Denmark": "",
      "China Air Freight to Denmark": "",
    },
  },
  "/routes/shipping-from-china-to-norway": {
    intro: "",
    sections: {
      "Shipping from China to Norway": "Shipping from China to Norway with JCD Forwarder covers air freight in about 8–12 business days and sea freight in about 45–55 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in Norway, with duties and taxes handled through our DDP service.",
      "China to Norway": "",
      "Freight from China to Norway": "",
      "How to Ship from China to Norway?": "",
      "Air Freight Rates China to Norway per kg 2026": "Air freight to Norway is priced per kilogram of chargeable weight, the higher of actual weight and volumetric weight (L × W × H in cm ÷ 6000). Rates change with fuel prices and season, so we confirm the current rate in each quote.",
      "China to Norway Shipping Time": "Typical door-to-door transit times from China to Norway: Air freight: about 8–12 business days; Sea freight: about 45–55 days.",
      "How Long Does Shipping from China to Norway Take?": "",
      "20ft Container Shipping Cost China to Norway 2025": "The cost of shipping a container from China to Norway depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Yantian to Port of Oslo (32–36 days). Use our container loading calculator to see how much fits, then ask for a quote.",
    },
  },
  "/routes/shipping-from-china-to-estonia": {
    intro: "",
    sections: {
      "Shipping from China to Estonia": "JCD Forwarder ships from China to Estonia by air freight in about 8–12 business days. One team handles factory pickup, export customs, transport, import clearance and final delivery, and you can choose DDP so duties are paid before the goods arrive.",
    },
  },
  "/routes/shipping-from-china-to-lithuania": {
    intro: "",
    sections: {
      "Shipping from China to Lithuania": "Shipping from China to Lithuania with JCD Forwarder covers rail freight in about 40–46 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in Lithuania, with duties and taxes handled through our DDP service.",
      "China to Lithuania Rail Freight Transit Time Days": "Rail freight from China to Lithuania runs from Xi'an and Chongqing and about 40–46 days door to door.",
      "China to Lithuania Rail Freight Route": "",
      "Rail Freight China to Europe Lithuania": "",
    },
  },
  "/routes/shipping-from-china-to-czech-republic": {
    intro: "",
    sections: {
      "Shipping from China to Czech Republic": "Shipping from China to the Czech Republic with JCD Forwarder covers rail freight in about 42–48 days and air freight in about 8–12 business days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in the Czech Republic, with duties and taxes handled through our DDP service.",
      "China Post to Czech Republic": "",
      "China to Czech Republic": "",
    },
  },
  "/routes/shipping-from-china-to-croatia": {
    intro: "",
    sections: {
      "Shipping from China to Croatia": "JCD Forwarder ships from China to Croatia by sea freight in about 40–50 days. One team handles factory pickup, export customs, transport, import clearance and final delivery, and you can choose DDP so duties are paid before the goods arrive.",
      "Freight from China to Croatia": "",
      "China to Croatia": "",
    },
  },
  "/routes/shipping-from-china-to-cyprus": {
    intro: "",
    sections: {
      "Shipping from China to Cyprus": "JCD Forwarder ships from China to Cyprus by air freight in about 8–12 business days. One team handles factory pickup, export customs, transport, import clearance and final delivery, and you can choose DDP so duties are paid before the goods arrive.",
      "China to Cyprus": "",
      "Import Tax from China to Cyprus": "Imports into Cyprus are cleared by the Cyprus Department of Customs and Excise. Duty and tax are calculated as follows: Customs Duty = CIF Value x TARIC Rate; VAT = (CIF Value + Duty) x 19%. Requirements include: EU EORI mandatory; Limassol port clearance. With our DDP service, we pay these duties and taxes for you.",
    },
  },
  "/routes/shipping-from-china-to-bahamas": {
    intro: "",
    sections: {
      "Shipping from China to Bahamas": "Shipping from China to the Bahamas with JCD Forwarder covers air freight in about 6–9 business days and sea freight in about 45–55 days. We collect cargo from your suppliers, clear export customs in China and deliver door to door in the Bahamas, with duties and taxes handled through our DDP service.",
      "LCL China to Bahamas": "The cost of shipping a container from China to the Bahamas depends on the container type (20GP, 40GP or 40HQ), the ports and current market rates. A typical lane is Shenzhen Yantian to Freeport Container Port (28–34 days). Use our container loading calculator to see how much fits, then ask for a quote.",
      "China to Bahamas": "",
    },
  },
};
