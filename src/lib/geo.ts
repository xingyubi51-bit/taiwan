import geo from "../data/geo.json";

export const GEO = geo as { W: number; E: number; S: number; N: number; LAT0: number; SC: number; w: number; h: number; paths: string[] };
const K = Math.cos((GEO.LAT0 * Math.PI) / 180);

/** [纬度, 经度] → SVG 用户坐标（等距圆柱 + 余弦校正） */
export function proj(lat: number, lng: number): [number, number] {
  return [(lng - GEO.W) * K * GEO.SC, (GEO.N - lat) * GEO.SC];
}

export function kmToPx(km: number): number {
  return (km / 111.2) * GEO.SC;
}

export type ViewBox = { x: number; y: number; w: number; h: number };

function box(lat1: number, lng1: number, lat2: number, lng2: number): ViewBox {
  const [x1, y1] = proj(lat1, lng1);
  const [x2, y2] = proj(lat2, lng2);
  return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
}

export const VIEWS: Record<string, ViewBox> = {
  wide: box(30.0, 117.0, 18.4, 131.6),
  taiwan: box(26.6, 118.0, 21.4, 123.6),
  ryukyu: box(29.2, 119.8, 22.6, 130.4),
  taiwanTight: box(25.6, 119.4, 21.7, 122.9),
};

const Kc = Math.cos((GEO.LAT0 * Math.PI) / 180);

/** SVG 用户坐标 → [纬度, 经度]（proj 的逆运算） */
export function unproj(x: number, y: number): [number, number] {
  return [GEO.N - y / GEO.SC, x / (Kc * GEO.SC) + GEO.W];
}

/** 大圆距离（km） */
export function distKm(a: [number, number], b: [number, number]): number {
  const R = 6371;
  const t = (d: number) => (d * Math.PI) / 180;
  const dLat = t(b[0] - a[0]);
  const dLng = t(b[1] - a[1]);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(t(a[0])) * Math.cos(t(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
