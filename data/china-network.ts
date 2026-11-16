/**
 * JCD Forwarder's company-operated locations in China (/china-network, About Us, route & FBA callouts).
 *
 * Office photos: drop a real photo of each office at public/images/china-network/<slug>.webp
 * (or .jpg / .png), landscape, ideally 1600 x 1000. The page picks it up at the next build;
 * until then the card shows a designed city header instead. Never use stock photos here:
 * the page presents them as JCD's own offices.
 */

export type NetworkCitySlug = 'shenzhen' | 'guangzhou' | 'yiwu' | 'foshan' | 'dongguan';

export interface NetworkLocation {
  slug: NetworkCitySlug;
  city: string;
  cityZh: string;
  province: string;
  provinceZh: string;
  /** Short label shown on the card and the map legend. */
  role: string;
  /** Card heading (H3). Kept in sync with the /china-network entry in data/keyword-seo-pages.json. */
  heading: string;
  summary: string;
  industries: string[];
  gateways: string[];
  /** Existing origin-hub page for this city, if there is one. */
  originHref?: string;
  isHeadquarters?: boolean;
}

/** Leased general logistics warehouse in Shenzhen, run by JCD's own team. */
export const SHENZHEN_WAREHOUSE_SQM = 5000;

export const NETWORK_LOCATIONS: NetworkLocation[] = [
  {
    slug: 'shenzhen',
    city: 'Shenzhen',
    cityZh: '深圳',
    province: 'Guangdong',
    provinceZh: '广东',
    role: 'Head office & warehouse',
    heading: 'Shenzhen: Head Office and 5,000 m² Warehouse',
    summary:
      "Our head office is in Bao'an District, Shenzhen, in the same building as our warehouse: about 5,000 m² of leased general logistics space, run day to day by our own staff. Supplier deliveries are received, counted, checked and labelled here, and orders from several factories are combined into one shipment. Shenzhen Bao'an Airport (SZX) is about 12 km away and the Shekou and Yantian container terminals about 35 km.",
    industries: ['Consumer electronics', 'Phone & computer accessories', 'Lithium-battery products', 'Smart home devices'],
    gateways: ['Yantian & Shekou ports', "Shenzhen Bao'an Airport (SZX)", 'Hong Kong Airport (HKG) by road'],
    originHref: '/origins/shipping-from-shenzhen',
    isHeadquarters: true,
  },
  {
    slug: 'guangzhou',
    city: 'Guangzhou',
    cityZh: '广州',
    province: 'Guangdong',
    provinceZh: '广东',
    role: 'Operating location',
    heading: 'Guangzhou: Wholesale Markets, Nansha Port and Baiyun Airport',
    summary:
      "Guangzhou is one of China's largest trading cities and hosts the Canton Fair every spring and autumn. Its wholesale markets supply clothing, textiles, leather goods, cosmetics and packaging to buyers around the world. Our Guangzhou team works close to these suppliers, and cargo can leave through Nansha port or Guangzhou Baiyun International Airport (CAN), one of China's busiest air-cargo gateways.",
    industries: ['Apparel & textiles', 'Leather goods & bags', 'Cosmetics & beauty', 'Packaging & printing'],
    gateways: ['Nansha port', 'Guangzhou Baiyun Airport (CAN)'],
    originHref: '/origins/shipping-from-guangzhou',
  },
  {
    slug: 'yiwu',
    city: 'Yiwu',
    cityZh: '义乌',
    province: 'Zhejiang',
    provinceZh: '浙江',
    role: 'Operating location',
    heading: 'Yiwu: Small Commodities from the Yiwu Market',
    summary:
      "Yiwu, in Zhejiang province, is home to Yiwu International Trade City, one of the world's largest wholesale markets for small commodities. Buyers here often order small quantities from many different stalls, so most of the work is collecting each order, checking it and combining everything into one shipment, which is what our Yiwu team does. Cargo from Yiwu usually sails from Ningbo-Zhoushan port or travels by China-Europe rail from Yiwu.",
    industries: ['Toys & gifts', 'Stationery', 'Household goods', 'Party & festival supplies', 'Jewellery & accessories'],
    gateways: ['Ningbo-Zhoushan port', 'Yiwu China-Europe rail terminal'],
    originHref: '/origins/shipping-from-yiwu',
  },
  {
    slug: 'foshan',
    city: 'Foshan',
    cityZh: '佛山',
    province: 'Guangdong',
    provinceZh: '广东',
    role: 'Operating location',
    heading: 'Foshan: Furniture, Ceramics and Home Appliances',
    summary:
      "Foshan, next to Guangzhou, is one of China's main production centres for furniture, ceramic tiles, sanitary ware, aluminium profiles and home appliances, and the Lecong furniture market in Shunde draws buyers from around the world. These goods are heavy or bulky, so checking packing, choosing the right container and loading it carefully matter. Foshan cargo usually goes by truck or barge to Nansha or Shekou for sea freight.",
    industries: ['Furniture', 'Ceramic tiles & sanitary ware', 'Home appliances', 'Aluminium & building materials'],
    gateways: ['Nansha & Shekou ports', 'Guangzhou Baiyun Airport (CAN)'],
  },
  {
    slug: 'dongguan',
    city: 'Dongguan',
    cityZh: '东莞',
    province: 'Guangdong',
    provinceZh: '广东',
    role: 'Operating location',
    heading: 'Dongguan: Electronics and Manufacturing',
    summary:
      'Dongguan, between Guangzhou and Shenzhen, has thousands of factories making electronics, furniture, toys, shoes, clothing and hardware. Our Dongguan team handles pickups from these factories, a short truck ride from our Shenzhen warehouse and from the Humen, Shekou and Yantian ports.',
    industries: ['Electronics & components', 'Furniture', 'Toys', 'Shoes & apparel', 'Hardware & tools'],
    gateways: ['Humen (Dongguan) port', 'Shekou & Yantian ports', "Shenzhen Bao'an Airport (SZX)"],
  },
];

export const NETWORK_CITY_NAMES = NETWORK_LOCATIONS.map((l) => l.city);

/** "Shenzhen, Guangzhou, Yiwu, Foshan and Dongguan" */
export const NETWORK_CITY_LIST = `${NETWORK_CITY_NAMES.slice(0, -1).join(', ')} and ${NETWORK_CITY_NAMES[NETWORK_CITY_NAMES.length - 1]}`;
