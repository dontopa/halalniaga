/**
 * Place helpers for the shop list. The admin editor only asks for a name and
 * coordinates; area and distance are worked out here.
 */

// A town may appear more than once: the nearest point decides the area.
const TOWNS = [
  ['Kota Kinabalu', 5.9804, 116.0735],
  ['Kota Kinabalu', 6.0302, 116.1506], // Menggatal
  ['Kota Kinabalu', 6.0676, 116.1831], // Sepanggar
  ['Penampang', 5.9076, 116.1036],
  ['Putatan', 5.887, 116.048],
  ['Kinarut', 5.8167, 116.05],
  ['Papar', 5.7333, 115.9333],
  ['Membakut', 5.4833, 115.7833],
  ['Beaufort', 5.3473, 115.7455],
  ['Sipitang', 5.0778, 115.55],
  ['Tenom', 5.1263, 115.9426],
  ['Keningau', 5.3378, 116.1602],
  ['Tambunan', 5.67, 116.3646],
  ['Tuaran', 6.0969, 116.1905], // Telipok
  ['Tuaran', 6.1797, 116.2311],
  ['Kota Belud', 6.351, 116.4305],
  ['Kudat', 6.8837, 116.8467],
  ['Ranau', 5.9538, 116.6641],
  ['Beluran', 5.8936, 117.555],
  ['Sandakan', 5.8402, 118.1179],
  ['Lahad Datu', 5.0268, 118.327],
  ['Kunak', 4.6833, 118.25],
  ['Semporna', 4.4818, 118.6112],
  ['Tawau', 4.2448, 117.8912],
] as const;

export type Area = (typeof TOWNS)[number][0];

export const AREAS: Area[] = [...new Set(TOWNS.map(([name]) => name))];

/** Demo stall, Tanjung Aru. */
const STALL = { lat: 5.9495, lng: 116.0455 };

/** Straight-line distance in km, one decimal. */
const distanceKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) *
      Math.cos(lat2 * rad) *
      Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * 10) / 10;
};

/** Reads "6.0675, 116.1830" as copied from Google Maps; null if not in Sabah. */
export const parseCoords = (text: string) => {
  const match = text.trim().match(/^\(?(\d{1,2}\.\d+)[,\s]+(\d{3}\.\d+)\)?$/);
  if (!match) return null;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  return lat >= 4 && lat <= 7.6 && lng >= 115 && lng <= 119.5 ? { lat, lng } : null;
};

export const placeFields = ({ lat, lng }: { lat: number; lng: number }) => {
  const nearest = [...TOWNS].sort(
    (a, b) =>
      distanceKm(lat, lng, a[1], a[2]) - distanceKm(lat, lng, b[1], b[2]),
  )[0];
  return {
    lat,
    lng,
    area: nearest[0],
    distanceKm: distanceKm(lat, lng, STALL.lat, STALL.lng),
  };
};

/** A shop as stored in src/content/suppliers.json. */
export interface ShopContent {
  id: string;
  name: string;
  shortName: string;
  area: Area;
  address: string;
  categories: string[];
  distanceKm: number;
  certificateNo: string | null;
  issuedDaysAgo: number | null;
  validInDays: number | null;
  /** Real expiry date, YYYY-MM-DD. Wins over the demo value validInDays. */
  validUntil?: string | null;
  rating: number;
  reviewCount: number;
  tags: string[];
  accent: string;
  image?: string;
  lat?: number;
  lng?: number;
}

export const DEFAULT_SHOP_IMAGE = '/images/shops/kedai.webp';

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'kedai';

/**
 * New shops carry no certificate, rating or goods, so nothing is implied
 * about their halal status until someone records it.
 */
export const createShop = (
  name: string,
  coords: { lat: number; lng: number },
  existingIds: Iterable<string>,
): ShopContent => {
  const ids = new Set(existingIds);
  const base = `sup-${slug(name)}`;
  let id = base;
  for (let n = 2; ids.has(id); n += 1) id = `${base}-${n}`;
  const place = placeFields(coords);
  return {
    id,
    name,
    shortName: name.slice(0, 28),
    address: `${place.area}, Sabah`,
    categories: ['Poultry & meat'],
    certificateNo: null,
    issuedDaysAgo: null,
    validInDays: null,
    rating: 0,
    reviewCount: 0,
    tags: [],
    accent: '#0f6b52',
    image: DEFAULT_SHOP_IMAGE,
    ...place,
  };
};

/** One shop per line: "Shop name 6.0675, 116.1830". */
export const parseShops = (text: string, existingIds: string[]) => {
  const ids = new Set(existingIds);
  const shops: ShopContent[] = [];
  const invalid: string[] = [];
  for (const line of text.split('\n').map((item) => item.trim())) {
    if (!line) continue;
    const match = line.match(/^(.*?)[\s,:(-]+(\d{1,2}\.\d+[,\s]+\d{3}\.\d+)\)?$/);
    const coords = match && parseCoords(match[2]);
    if (!match || !match[1] || !coords) {
      invalid.push(line);
      continue;
    }
    const shop = createShop(match[1].trim(), coords, ids);
    ids.add(shop.id);
    shops.push(shop);
  }
  return { shops, invalid };
};
