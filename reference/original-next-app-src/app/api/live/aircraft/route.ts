export const dynamic = "force-dynamic";

type Ac = {
  hex?: string;
  flight?: string;
  r?: string;
  t?: string;
  lat?: number;
  lon?: number;
  alt_baro?: number | string;
  gs?: number;
  track?: number;
};

// 实时军用航空器 (ADS-B Exchange 兼容公开源 adsb.lol)。仅为公开广播的军用/政府标记航空器，
// 许多军机会关闭应答机，因此这里的数据一定是不完整的。
const BBOX = { minLat: 5, maxLat: 48, minLon: 100, maxLon: 150 };

let cache: { at: number; body: unknown } | null = null;

export async function GET() {
  if (cache && Date.now() - cache.at < 12_000) {
    return Response.json(cache.body);
  }
  try {
    const res = await fetch("https://api.adsb.lol/v2/mil", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const json = (await res.json()) as { ac?: Ac[] };
    const aircraft = (json.ac ?? [])
      .filter(
        (a) =>
          typeof a.lat === "number" &&
          typeof a.lon === "number" &&
          a.lat >= BBOX.minLat &&
          a.lat <= BBOX.maxLat &&
          a.lon >= BBOX.minLon &&
          a.lon <= BBOX.maxLon,
      )
      .map((a) => ({
        hex: a.hex,
        callsign: (a.flight ?? "").trim(),
        reg: a.r ?? "",
        type: a.t ?? "",
        lat: a.lat,
        lon: a.lon,
        alt: a.alt_baro ?? null,
        gs: a.gs ?? null,
        track: a.track ?? 0,
      }));
    const body = { ok: true, source: "adsb.lol /v2/mil", updatedAt: new Date().toISOString(), aircraft };
    cache = { at: Date.now(), body };
    return Response.json(body);
  } catch (e) {
    return Response.json(
      { ok: false, error: String(e), aircraft: [], updatedAt: new Date().toISOString() },
      { status: 200 },
    );
  }
}
