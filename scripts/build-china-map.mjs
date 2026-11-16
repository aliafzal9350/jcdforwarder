// Builds components/china-network/chinaMapGeometry.ts: the China map on /china-network.
//
//   node scripts/build-china-map.mjs [path/to/100000_full.json] [path/to/440000_full.json]
//
// Boundaries come from Alibaba DataV (China's standard map boundaries, including Taiwan, Hong Kong,
// Macau and the South China Sea islands), downloaded from SOURCE_URL / GUANGDONG_URL unless local
// copies are passed. The Pearl River Delta detail uses Guangdong's city-level boundaries.
// Albers equal-area conic (standard parallels 25°N / 47°N, central meridian 105°E), the usual
// projection for maps of China. Re-run only when the boundaries, insets or cities change.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_URL = "https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json";
const GUANGDONG_URL = "https://geo.datav.aliyun.com/areas_v3/bound/440000_full.json";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "components", "china-network", "chinaMapGeometry.ts");

// Operating cities (lon, lat). Shenzhen is the Bao'an head office and warehouse.
const CITIES = {
  shenzhen: [113.8219, 22.6823],
  guangzhou: [113.2644, 23.1291],
  foshan: [113.122, 23.0215],
  dongguan: [113.7518, 23.0207],
  yiwu: [120.0751, 29.3068],
};
// Context labels inside the Pearl River Delta inset only.
const PRD_CONTEXT = { hongkong: [114.17, 22.32], macau: [113.55, 22.19] };

const PAD = 16;
const MAIN_MIN_LAT = 17.6; // islands further south are shown in the South China Sea inset
const SCS_BOUNDS = { west: 105.5, east: 123, south: 2.5, north: 24.8 };
const PRD_BOUNDS = { west: 112.72, east: 114.5, south: 22.12, north: 23.5 };

const load = async (arg, url) => (arg ? JSON.parse(fs.readFileSync(arg, "utf8")) : (await fetch(url)).json());
const geo = await load(process.argv[2], SOURCE_URL);
const guangdong = await load(process.argv[3], GUANGDONG_URL);

// --- projection -----------------------------------------------------------------------------
const RAD = Math.PI / 180;
const phi1 = 25 * RAD;
const phi2 = 47 * RAD;
const lambda0 = 105 * RAD;
const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
const C = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
const rho0 = Math.sqrt(C) / n;

/** Albers projection; y is flipped so it grows downwards like SVG. */
function albers([lon, lat]) {
  const rho = Math.sqrt(C - 2 * n * Math.sin(lat * RAD)) / n;
  const theta = n * (lon * RAD - lambda0);
  return [rho * Math.sin(theta), -(rho0 - rho * Math.cos(theta))];
}

/** Returns a lon/lat -> SVG point function that fits `rings` into the box. */
function fitTo(rings, box) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const ring of rings) {
    for (const p of ring) {
      const [x, y] = albers(p);
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
  }
  const k = Math.min(box.w / (x1 - x0), box.h / (y1 - y0));
  const ox = box.x + (box.w - (x1 - x0) * k) / 2;
  const oy = box.y + (box.h - (y1 - y0) * k) / 2;
  return (p) => {
    const [x, y] = albers(p);
    return [ox + (x - x0) * k, oy + (y - y0) * k];
  };
}

/** Projected aspect ratio (height / width) of a lon/lat box. */
function boundsAspect(b) {
  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    pts.push([b.west + (b.east - b.west) * t, b.south], [b.west + (b.east - b.west) * t, b.north]);
    pts.push([b.west, b.south + (b.north - b.south) * t], [b.east, b.south + (b.north - b.south) * t]);
  }
  const xy = pts.map(albers);
  const xs = xy.map((p) => p[0]);
  const ys = xy.map((p) => p[1]);
  return (Math.max(...ys) - Math.min(...ys)) / (Math.max(...xs) - Math.min(...xs));
}

function boxRing(b) {
  return [[b.west, b.south], [b.east, b.south], [b.east, b.north], [b.west, b.north]];
}

// --- geometry helpers -----------------------------------------------------------------------
function polygonsOf(feature) {
  const g = feature.geometry;
  return g.type === "Polygon" ? [g.coordinates] : g.coordinates;
}

/** Douglas-Peucker for a closed ring: split at the point farthest from the start, simplify both halves. */
function simplifyRing(points, epsilon) {
  if (points.length < 5) return points;
  const [x0, y0] = points[0];
  let far = 1, best = -1;
  for (let i = 1; i < points.length - 1; i++) {
    const d = (points[i][0] - x0) ** 2 + (points[i][1] - y0) ** 2;
    if (d > best) { best = d; far = i; }
  }
  const a = simplify(points.slice(0, far + 1), epsilon);
  const b = simplify(points.slice(far), epsilon);
  return [...a, ...b.slice(1)];
}

function simplify(points, epsilon) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const dx = bx - ax, dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    let maxD = 0, idx = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * points[i][0] - dx * points[i][1] + bx * ay - by * ax) / len;
      if (d > maxD) { maxD = d; idx = i; }
    }
    if (maxD > epsilon && idx > 0) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

function ringArea(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

const fmt = (v, decimals = 1) => (Math.round(v * 10 ** decimals) / 10 ** decimals).toString();

/** Sutherland-Hodgman clip of a lon/lat ring to a box (keeps inset paths small). */
function clipRing(ring, b) {
  const edges = [
    [(p) => p[0] >= b.west, (p, q) => [b.west, p[1] + ((q[1] - p[1]) * (b.west - p[0])) / (q[0] - p[0])]],
    [(p) => p[0] <= b.east, (p, q) => [b.east, p[1] + ((q[1] - p[1]) * (b.east - p[0])) / (q[0] - p[0])]],
    [(p) => p[1] >= b.south, (p, q) => [p[0] + ((q[0] - p[0]) * (b.south - p[1])) / (q[1] - p[1]), b.south]],
    [(p) => p[1] <= b.north, (p, q) => [p[0] + ((q[0] - p[0]) * (b.north - p[1])) / (q[1] - p[1]), b.north]],
  ];
  let out = ring;
  for (const [inside, cross] of edges) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i++) {
      const cur = input[i];
      const prev = input[(i + input.length - 1) % input.length];
      if (inside(cur)) {
        if (!inside(prev)) out.push(cross(prev, cur));
        out.push(cur);
      } else if (inside(prev)) {
        out.push(cross(prev, cur));
      }
    }
    if (!out.length) return [];
  }
  return out;
}

function grow(b, f) {
  const dx = (b.east - b.west) * f, dy = (b.north - b.south) * f;
  return { west: b.west - dx, east: b.east + dx, south: b.south - dy, north: b.north + dy };
}

function ringsToPath(rings, project, { epsilon, minArea = 0, decimals = 1 }) {
  const parts = [];
  for (const ring of rings) {
    if (ring.length < 3) continue;
    const projected = ring.map(project);
    let pts = simplifyRing(projected, epsilon);
    if (pts.length < 4) pts = projected;
    if (minArea && ringArea(pts) < minArea) continue;
    parts.push("M" + pts.map(([x, y]) => `${fmt(x, decimals)} ${fmt(y, decimals)}`).join("L") + "Z");
  }
  return parts.join("");
}

function ringBBox(ring) {
  let w = Infinity, e = -Infinity, s = Infinity, nn = -Infinity;
  for (const [lon, lat] of ring) {
    w = Math.min(w, lon); e = Math.max(e, lon); s = Math.min(s, lat); nn = Math.max(nn, lat);
  }
  return { west: w, east: e, south: s, north: nn };
}

const intersects = (a, b) => a.west <= b.east && a.east >= b.west && a.south <= b.north && a.north >= b.south;

// --- layers ---------------------------------------------------------------------------------
const DASH_CODE = "100000_JD"; // the dashed boundary line in the South China Sea
const features = geo.features.filter((f) => f.geometry);
const provinces = features.filter((f) => String(f.properties.adcode) !== DASH_CODE);
const dashes = features.find((f) => String(f.properties.adcode) === DASH_CODE);

/** Outer rings per province, keeping only polygons inside the main frame. */
function mainRings(f) {
  return polygonsOf(f)
    .filter((poly) => ringBBox(poly[0]).north >= MAIN_MIN_LAT)
    .map((poly) => poly[0]);
}

// Main map: fitted to MAIN_W, leaving room on the right for the South China Sea inset
const MAIN_W = 860;
const mainAll = provinces.flatMap(mainRings);
const probe = fitTo(mainAll, { x: 0, y: 0, w: MAIN_W, h: 100000 });
let minY = Infinity, maxY = -Infinity;
for (const r of mainAll) for (const p of r) { const [, y] = probe(p); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
const HEIGHT = Math.round(maxY - minY + 2 * PAD);
const mainProject = fitTo(mainAll, { x: PAD, y: PAD, w: MAIN_W, h: HEIGHT - 2 * PAD });

const mainProvinces = provinces.map((f) => ({
  code: Number(f.properties.adcode),
  d: ringsToPath(mainRings(f), mainProject, { epsilon: 0.7, minArea: 1.2, decimals: 0 }),
}));
const mainDashRings = dashes
  ? polygonsOf(dashes).map((p) => p[0]).filter((r) => ringBBox(r).south >= MAIN_MIN_LAT)
  : [];
const mainDashes = ringsToPath(mainDashRings, mainProject, { epsilon: 0.3 });

// South China Sea inset: bottom-right, just east of the Taiwan / Fujian coast
const COAST = new Set([710000, 350000, 330000, 310000, 440000, 460000]);
let coastEast = 0;
for (const f of provinces) {
  if (!COAST.has(Number(f.properties.adcode))) continue;
  for (const r of mainRings(f)) for (const p of r) coastEast = Math.max(coastEast, mainProject(p)[0]);
}
const scsW = 132;
const scsH = Math.round(scsW * boundsAspect(SCS_BOUNDS));
const scsX = Math.round(coastEast + 24);
const WIDTH = Math.max(Math.round(scsX + scsW + PAD), MAIN_W + 2 * PAD);
const scsBox = { x: scsX, y: HEIGHT - PAD - scsH, w: scsW, h: scsH };
const scsProject = fitTo([boxRing(SCS_BOUNDS)], scsBox);
const scsClip = grow(SCS_BOUNDS, 0.05);
const scsProvinces = provinces
  .map((f) => {
    const rings = polygonsOf(f)
      .map((p) => p[0])
      .filter((r) => intersects(ringBBox(r), scsClip))
      .map((r) => clipRing(r, scsClip));
    return { code: Number(f.properties.adcode), d: ringsToPath(rings, scsProject, { epsilon: 0.3 }) };
  })
  .filter((p) => p.d);
const scsDashes = dashes ? ringsToPath(polygonsOf(dashes).map((p) => p[0]), scsProject, { epsilon: 0.2 }) : "";

// Pearl River Delta detail: its own small map, shown beside the main one
const PRD_W = 480;
const PRD_H = Math.round(PRD_W * boundsAspect(PRD_BOUNDS));
const prdProject = fitTo([boxRing(PRD_BOUNDS)], { x: 0, y: 0, w: PRD_W, h: PRD_H });
const prdClip = grow(PRD_BOUNDS, 0.08);
// Guangdong's cities replace the province outline here; Hong Kong and Macau come from the national file.
const prdAreas = [
  ...guangdong.features.filter((f) => f.geometry),
  ...provinces.filter((f) => [810000, 820000].includes(Number(f.properties.adcode))),
];
const prdProvinces = prdAreas
  .map((f) => {
    const rings = polygonsOf(f)
      .map((p) => p[0])
      .filter((r) => intersects(ringBBox(r), prdClip))
      .map((r) => clipRing(r, prdClip));
    return { code: Number(f.properties.adcode), d: ringsToPath(rings, prdProject, { epsilon: 0.35 }) };
  })
  .filter((p) => p.d);

// Where the Pearl River Delta detail sits on the main map
const [ax, ay] = mainProject([PRD_BOUNDS.west, PRD_BOUNDS.north]);
const [bx, by] = mainProject([PRD_BOUNDS.east, PRD_BOUNDS.south]);
const prdOnMain = { x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(bx - ax), h: Math.abs(by - ay) };

const round = ([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
const roundBox = (b) => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, Math.round(v * 10) / 10]));
const mainCities = Object.fromEntries(Object.entries(CITIES).map(([k, ll]) => [k, round(mainProject(ll))]));
const prdCities = Object.fromEntries(
  Object.entries({ ...CITIES, ...PRD_CONTEXT })
    .filter(([k]) => k !== "yiwu")
    .map(([k, ll]) => [k, round(prdProject(ll))])
);

// --- overlap check: the inset must sit on an empty part of the main map ----------------------
function overlapReport(box, label) {
  const hits = new Set();
  for (const f of provinces) {
    for (const r of mainRings(f)) {
      for (const p of r) {
        const [x, y] = mainProject(p);
        if (x > box.x - 4 && x < box.x + box.w + 4 && y > box.y - 4 && y < box.y + box.h + 4) hits.add(f.properties.name);
      }
    }
  }
  console.log(hits.size ? `WARNING ${label} inset overlaps: ${[...hits].join(", ")}` : `${label} inset: clear`);
}
overlapReport(scsBox, "South China Sea");

// --- output -------------------------------------------------------------------------------
// The land shapes are static, so they go into two SVG files the browser can cache. Markers and
// labels are drawn inline by components/china-network/ChinaNetworkMap.tsx using the positions
// in chinaMapGeometry.ts. Colours match the site's Tailwind palette (light theme).
const COLOR = {
  land: "#e2e8f0", // slate-200
  highlight: "#bfdbfe", // blue-200
  sar: "#cbd5e1", // slate-300
  border: "#ffffff",
  dash: "#64748b", // slate-500
  sea: "#f0f9ff", // sky-50
  frame: "#94a3b8", // slate-400
  insetLand: "#cbd5e1", // slate-300
  insetHighlight: "#93c5fd", // blue-300
};
const HIGHLIGHT = new Set([440000, 330000]); // Guangdong, Zhejiang
const SAR = new Set([810000, 820000]); // Hong Kong, Macau
const JCD_CITY_AREAS = new Set([440100, 440300, 440600, 441900]); // Guangzhou, Shenzhen, Foshan, Dongguan

const landFill = (code) => (HIGHLIGHT.has(code) ? COLOR.highlight : SAR.has(code) ? COLOR.sar : COLOR.land);
const svgFile = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>\n`;

const chinaSvg = svgFile(
  WIDTH,
  HEIGHT,
  `<g stroke="${COLOR.border}" stroke-width="0.9" stroke-linejoin="round">` +
    mainProvinces.map((p) => `<path fill="${landFill(p.code)}" d="${p.d}"/>`).join("") +
    `</g><path fill="${COLOR.dash}" stroke="${COLOR.dash}" stroke-width="1.1" d="${mainDashes}"/>` +
    // South China Sea islands inset, bottom-right as on China's standard maps
    `<rect x="${scsBox.x}" y="${scsBox.y}" width="${scsBox.w}" height="${scsBox.h}" fill="${COLOR.sea}" stroke="${COLOR.frame}"/>` +
    `<clipPath id="scs"><rect x="${scsBox.x}" y="${scsBox.y}" width="${scsBox.w}" height="${scsBox.h}"/></clipPath>` +
    `<g clip-path="url(#scs)" stroke-width="0.4">` +
    scsProvinces
      .map((p) => {
        const c = HIGHLIGHT.has(p.code) ? COLOR.insetHighlight : COLOR.insetLand;
        return `<path fill="${c}" stroke="${c}" d="${p.d}"/>`;
      })
      .join("") +
    `<path fill="${COLOR.dash}" stroke="${COLOR.dash}" stroke-width="1.1" d="${scsDashes}"/></g>`
);

const prdSvg = svgFile(
  PRD_W,
  PRD_H,
  `<g stroke="${COLOR.border}" stroke-width="1.2" stroke-linejoin="round">` +
    prdProvinces
      .map((p) => {
        const fill = SAR.has(p.code) ? COLOR.sar : JCD_CITY_AREAS.has(p.code) ? COLOR.highlight : COLOR.land;
        return `<path fill="${fill}" d="${p.d}"/>`;
      })
      .join("") +
    `</g>`
);

const PUBLIC_DIR = path.join(path.dirname(OUT), "..", "..", "public", "images", "china-network");
fs.mkdirSync(PUBLIC_DIR, { recursive: true });
fs.writeFileSync(path.join(PUBLIC_DIR, "china-map.svg"), chinaSvg);
fs.writeFileSync(path.join(PUBLIC_DIR, "pearl-river-delta-map.svg"), prdSvg);

const out = `// Generated by scripts/build-china-map.mjs. Do not edit by hand; re-run the script instead.
// Boundaries: Alibaba DataV (${SOURCE_URL}), China's standard map boundaries.
// The land shapes live in public/images/china-network/*.svg; these are the overlay positions.

export const CHINA_MAP = ${JSON.stringify({
  src: "/images/china-network/china-map.svg",
  width: WIDTH,
  height: HEIGHT,
  scsBox,
  prdOnMain: roundBox(prdOnMain),
  cities: mainCities,
})} as const;

export const PRD_MAP = ${JSON.stringify({
  src: "/images/china-network/pearl-river-delta-map.svg",
  width: PRD_W,
  height: PRD_H,
  cities: prdCities,
})} as const;
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, out);
const kb = (s) => `${(s.length / 1024).toFixed(1)} KB`;
console.log(`Wrote china-map.svg (${kb(chinaSvg)}), pearl-river-delta-map.svg (${kb(prdSvg)}), ${path.basename(OUT)} (${kb(out)}); viewBox ${WIDTH}x${HEIGHT}`);
