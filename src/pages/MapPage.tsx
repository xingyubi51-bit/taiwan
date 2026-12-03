import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import maplibreWorkerSource from "maplibre-gl/dist/maplibre-gl-worker.mjs?raw";
type MLMap = maplibregl.Map;
type Marker = maplibregl.Marker;
type Feat = { type: "Feature"; properties: Record<string, unknown>; geometry: { type: "LineString"; coordinates: [number, number][] } };
import "maplibre-gl/dist/maplibre-gl.css";
import { AFFILIATIONS, SITE_TYPES, type Site } from "../data/core";
import { EQUIPMENT } from "../data/equipment";
import { getImg } from "../lib/images";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { deploysBySite, equipBySlug, equipSlugsBySite, mergedSites, unitsBySite, useCustom } from "../lib/store";
import { AffBadge, Chip, ConfBadge, StatusBadge } from "../components/ui";
import { cn } from "../utils/cn";

const PRESETS: { label: string; center: [number, number]; zoom: number; pitch: number; bearing: number }[] = [
  { label: "台湾本岛", center: [121.0, 23.7], zoom: 7.4, pitch: 60, bearing: -15 },
  { label: "金马/福建沿海", center: [119.3, 25.3], zoom: 8, pitch: 55, bearing: 0 },
  { label: "冲绳/先岛", center: [126.0, 25.6], zoom: 6.3, pitch: 55, bearing: -10 },
  { label: "巴士海峡/吕宋", center: [121.4, 19.2], zoom: 6.8, pitch: 55, bearing: 0 },
  { label: "关岛", center: [144.8, 13.5], zoom: 9.2, pitch: 55, bearing: 0 },
  { label: "第一岛链全景", center: [127, 25], zoom: 4.3, pitch: 35, bearing: 0 },
];

type Aircraft = { hex?: string; callsign: string; reg: string; type: string; lat: number; lon: number; alt: number | string | null; gs: number | null; track: number };
const ANCHOR = "tunnel_motorway_link_casing";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// 单文件构建（vite-plugin-singlefile）只输出 index.html，maplibre 默认按
// import.meta.url 去找 maplibre-gl-worker.mjs，构建后该文件并不存在，worker 加载失败、
// 地图无法初始化。这里把 worker 源码内联成 Blob URL 交给 MapLibre。
let workerUrlSet = false;
function ensureWorkerUrl() {
  if (workerUrlSet) return;
  workerUrlSet = true;
  try {
    const blob = new Blob([maplibreWorkerSource], { type: "text/javascript" });
    maplibregl.setWorkerUrl(URL.createObjectURL(blob));
  } catch {
    /* 失败时退回 MapLibre 默认行为（非单文件构建可用） */
  }
}

export default function MapPage() {
  const route = useRoute();
  const custom = useCustom();
  const sites = useMemo(() => mergedSites(custom), [custom]);
  const slugsBySite = useMemo(() => equipSlugsBySite(), []);

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const markersRef = useRef<Map<string, { el: HTMLDivElement; marker: Marker; site: Site }>>(new Map());
  const acRef = useRef<Marker[]>([]);

  const [mapReady, setMapReady] = useState(false);
  const [fallback, setFallback] = useState(() => !webglOK());
  const [affOn, setAffOn] = useState<Record<string, boolean>>({ TW: true, US: true, JP: true });
  const [typeOff, setTypeOff] = useState<Record<string, boolean>>({});
  const [layers, setLayers] = useState({ buildings: true, terrain: true, satellite: false, lines: true, live: false });
  const [equipFilter, setEquipFilter] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(route.query.get("site"));
  const [ctrlOpen, setCtrlOpen] = useState(false);
  const [aircraft, setAircraft] = useState<Aircraft[]>([]);
  const [acInfo, setAcInfo] = useState("");
  const [mapError, setMapError] = useState("");

  const visible = useCallback((s: Site) => affOn[s.affiliation] && !typeOff[s.type] && (!equipFilter || (slugsBySite[s.slug] ?? []).includes(equipFilter)), [affOn, typeOff, equipFilter, slugsBySite]);

  // ---------- 初始化 ----------
  useEffect(() => {
    if (fallback || !containerRef.current) return;
    let alive = true;
    ensureWorkerUrl();
    const p = PRESETS[0];
    let map: MLMap;
    try {
      map = new maplibregl.Map({ container: containerRef.current, style: "https://tiles.openfreemap.org/styles/liberty", center: p.center, zoom: p.zoom, pitch: p.pitch, bearing: p.bearing, maxPitch: 85, attributionControl: { compact: true } });
    } catch {
      setFallback(true);
      return;
    }
    mapRef.current = map;
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
    map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");
    const timer = setTimeout(() => {
      if (alive && !map.isStyleLoaded()) setMapError("底图加载较慢或无法访问 tiles.openfreemap.org。可切换到「示意图」模式继续浏览。");
    }, 9000);
    map.on("error", (e) => {
      const msg = String((e as unknown as { error?: { message?: string } }).error?.message ?? "");
      if (/style|fetch|Failed/i.test(msg) && !map.isStyleLoaded()) setMapError("底图加载失败（网络无法访问 tiles.openfreemap.org）。可切换到「示意图」模式继续浏览。");
    });
    map.on("zoom", () => containerRef.current?.classList.toggle("show-labels", map.getZoom() >= 6.8));
    map.on("load", () => {
      clearTimeout(timer);
      setMapError("");
      map.addSource("dem", { type: "raster-dem", tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"], encoding: "terrarium", tileSize: 256, maxzoom: 14, attribution: "Terrain: Mapzen / AWS Terrain Tiles" });
      map.addSource("esri", { type: "raster", tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"], tileSize: 256, maxzoom: 18, attribution: "Imagery © Esri, Maxar, Earthstar Geographics" });
      const before = map.getLayer(ANCHOR) ? ANCHOR : undefined;
      map.addLayer({ id: "hillshade", type: "hillshade", source: "dem", paint: { "hillshade-exaggeration": 0.45, "hillshade-shadow-color": "#0f172a" } }, before);
      map.addLayer({ id: "satellite", type: "raster", source: "esri", layout: { visibility: "none" } }, before);
      map.addSource("lines", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      map.addLayer({ id: "lines-glow", type: "line", source: "lines", paint: { "line-color": "#f59e0b", "line-width": 12, "line-opacity": 0.25, "line-blur": 6 } });
      map.addLayer({ id: "lines", type: "line", source: "lines", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fbbf24", "line-width": 3.5, "line-dasharray": [2, 1.2] } });
      map.on("click", "lines", (e) => {
        const slug = e.features?.[0]?.properties?.slug;
        if (slug) setSelected(String(slug));
      });
      map.on("mouseenter", "lines", () => (map.getCanvas().style.cursor = "pointer"));
      map.on("mouseleave", "lines", () => (map.getCanvas().style.cursor = ""));
      map.setTerrain({ source: "dem", exaggeration: 1.5 });
      setMapReady(true);
    });
    return () => {
      alive = false;
      clearTimeout(timer);
      markersRef.current.forEach((m) => m.marker.remove());
      markersRef.current.clear();
      acRef.current.forEach((m) => m.remove());
      acRef.current = [];
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, [fallback]);

  // ---------- 标记 ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    markersRef.current.forEach((m) => m.marker.remove());
    markersRef.current.clear();
    for (const s of sites) {
      const el = document.createElement("div");
      el.className = "mk";
      el.setAttribute("role", "button");
      el.tabIndex = 0;
      el.setAttribute("aria-label", s.name);
      const dot = document.createElement("div");
      dot.className = "mk-dot";
      dot.style.background = AFFILIATIONS[s.affiliation]?.color ?? "#94a3b8";
      dot.textContent = SITE_TYPES[s.type]?.icon ?? "●";
      const label = document.createElement("div");
      label.className = "mk-label";
      label.textContent = s.name;
      el.append(dot, label);
      el.title = s.name;
      const pick = (ev: Event) => {
        ev.stopPropagation();
        setSelected(s.slug);
      };
      el.addEventListener("click", pick);
      el.addEventListener("keydown", (ev) => (ev.key === "Enter" || ev.key === " ") && pick(ev));
      const marker = new maplibregl.Marker({ element: el, anchor: "top", offset: [0, -13] }).setLngLat([s.lng, s.lat]).addTo(map);
      markersRef.current.set(s.slug, { el, marker, site: s });
    }
    containerRef.current?.classList.toggle("show-labels", map.getZoom() >= 6.8);
  }, [sites, mapReady]);

  // ---------- 过滤 / 高亮 ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    const features: Feat[] = [];
    markersRef.current.forEach(({ el, site }, slug) => {
      const isLine = site.type === "defense_line";
      const hidden = !visible(site) || (isLine && !layers.lines);
      el.style.display = hidden ? "none" : "";
      el.classList.toggle("selected", slug === selected);
      if (isLine && !hidden && site.line) {
        features.push({ type: "Feature", properties: { slug: site.slug, name: site.name }, geometry: { type: "LineString", coordinates: site.line } });
      }
    });
    (map.getSource("lines") as maplibregl.GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features } as never);
  }, [visible, layers.lines, sites, mapReady, selected]);

  // ---------- 图层 ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    if (map.getLayer("building-3d")) map.setLayoutProperty("building-3d", "visibility", layers.buildings ? "visible" : "none");
    map.setLayoutProperty("satellite", "visibility", layers.satellite ? "visible" : "none");
    const lv = layers.lines ? "visible" : "none";
    map.setLayoutProperty("lines", "visibility", lv);
    map.setLayoutProperty("lines-glow", "visibility", lv);
    if (layers.terrain) map.setTerrain({ source: "dem", exaggeration: 1.5 });
    else map.setTerrain(null);
  }, [layers, mapReady]);

  // ---------- 选中 ----------
  useEffect(() => {
    replaceQuery("/map", { site: selected ?? undefined });
    const map = mapRef.current;
    const site = sites.find((s) => s.slug === selected);
    if (!map || !mapReady || !site) return;
    const wide = window.innerWidth > 900;
    const padding = { top: 60, bottom: wide ? 40 : Math.round(window.innerHeight * 0.45), left: wide ? 300 : 20, right: wide ? 420 : 20 };
    if (site.line?.length) {
      const lngs = site.line.map((c) => c[0]);
      const lats = site.line.map((c) => c[1]);
      map.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], { padding, pitch: 55, maxZoom: 11.5, duration: 2000 });
    } else {
      map.flyTo({ center: [site.lng, site.lat], zoom: 13.6, pitch: 66, bearing: -25, padding, duration: 2600, essential: true });
    }
  }, [selected, mapReady, sites]);

  // ---------- 实时军用航空器 ----------
  useEffect(() => {
    if (!layers.live) {
      setAircraft([]);
      setAcInfo("");
      return;
    }
    let stop = false;
    async function pull() {
      try {
        const r = await fetch("https://api.adsb.lol/v2/mil", { cache: "no-store" });
        if (!r.ok) throw new Error(String(r.status));
        const j = (await r.json()) as { ac?: Record<string, unknown>[] };
        if (stop) return;
        const list: Aircraft[] = (j.ac ?? [])
          .filter((a) => typeof a.lat === "number" && typeof a.lon === "number" && (a.lat as number) >= 5 && (a.lat as number) <= 48 && (a.lon as number) >= 100 && (a.lon as number) <= 150)
          .map((a) => ({ hex: a.hex as string, callsign: String(a.flight ?? "").trim(), reg: String(a.r ?? ""), type: String(a.t ?? ""), lat: a.lat as number, lon: a.lon as number, alt: (a.alt_baro as number | string) ?? null, gs: (a.gs as number) ?? null, track: Number(a.track ?? 0) }));
        setAircraft(list);
        setAcInfo(`${list.length} 架 · 更新于 ${new Date().toLocaleTimeString()} · adsb.lol（军机常关闭应答机，数据不完整）`);
      } catch {
        if (!stop) {
          setAircraft([]);
          setAcInfo("实时航空数据源暂不可用（可能被浏览器跨域或网络限制）");
        }
      }
    }
    pull();
    const t = setInterval(pull, 20000);
    return () => {
      stop = true;
      clearInterval(t);
    };
  }, [layers.live]);

  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    acRef.current.forEach((m) => m.remove());
    acRef.current = [];
    for (const a of aircraft) {
      const el = document.createElement("div");
      el.className = "ac";
      el.textContent = "✈";
      el.style.transform = `rotate(${(a.track || 0) - 45}deg)`;
      const popup = new maplibregl.Popup({ offset: 12, closeButton: false }).setHTML(`<div style="color:#0f172a"><b>${esc(a.callsign || a.hex || "未知")}</b><br/>机型 ${esc(a.type || "?")} · 注册号 ${esc(a.reg || "?")}<br/>高度 ${esc(String(a.alt ?? "?"))} ft · 地速 ${esc(String(a.gs ?? "?"))} kt</div>`);
      acRef.current.push(new maplibregl.Marker({ element: el }).setLngLat([a.lon, a.lat]).setPopup(popup).addTo(map));
    }
  }, [aircraft, mapReady]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return sites.filter((s) => (s.name + (s.nameEn ?? "") + (s.region ?? "")).toLowerCase().includes(q)).slice(0, 8);
  }, [query, sites]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { TW: 0, US: 0, JP: 0 };
    sites.forEach((s) => (c[s.affiliation] += 1));
    return c;
  }, [sites]);

  const toggle = (k: keyof typeof layers) => setLayers((l) => ({ ...l, [k]: !l[k] }));
  const sel = sites.find((s) => s.slug === selected);
  const equipOptions = EQUIPMENT.filter((e) => Object.values(slugsBySite).some((l) => l.includes(e.slug)));

  function goPreset(p: (typeof PRESETS)[number]) {
    setSelected(null);
    mapRef.current?.flyTo({ center: p.center, zoom: p.zoom, pitch: p.pitch, bearing: p.bearing, duration: 2000, padding: { top: 0, bottom: 0, left: 0, right: 0 } });
  }

  const controls = (
    <div className="space-y-3 text-xs">
      <div className="relative">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索点位 / 基地 / 防线…" className="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm outline-none focus:border-sky-500" aria-label="搜索点位" />
        {results.length > 0 && (
          <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded-md border border-slate-700 bg-slate-900 shadow-lg">
            {results.map((s) => (
              <li key={s.slug}>
                <button
                  onClick={() => {
                    setSelected(s.slug);
                    setQuery("");
                    setCtrlOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-2.5 py-2 text-left hover:bg-slate-800"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: AFFILIATIONS[s.affiliation]?.color }} />
                  <span className="truncate">{s.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <div className="mb-1 text-slate-400">阵营</div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(AFFILIATIONS).map(([k, v]) => (
            <button key={k} onClick={() => setAffOn((a) => ({ ...a, [k]: !a[k] }))} aria-pressed={affOn[k]} className={cn("flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition", affOn[k] ? "text-white" : "border-slate-700 text-slate-500")} style={affOn[k] ? { borderColor: v.color, background: v.color + "33" } : undefined}>
              <span className="h-2 w-2 rounded-full" style={{ background: v.color }} />
              {v.label} {counts[k]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-1 text-slate-400">点位类型</div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(SITE_TYPES).map(([k, v]) => (
            <button key={k} onClick={() => setTypeOff((t) => ({ ...t, [k]: !t[k] }))} aria-pressed={!typeOff[k]} className={cn("rounded-full border px-2 py-1 transition", typeOff[k] ? "border-slate-800 text-slate-600 line-through" : "border-slate-600 text-slate-200")}>
              {v.icon} {v.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-1 text-slate-400">按装备筛选（只显示有布置的点位）</div>
        <select value={equipFilter} onChange={(e) => setEquipFilter(e.target.value)} className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-2 text-sm">
          <option value="">全部装备</option>
          {equipOptions.map((e) => (
            <option key={e.slug} value={e.slug}>
              {e.name}
            </option>
          ))}
        </select>
      </div>

      {!fallback && (
        <div>
          <div className="mb-1 text-slate-400">图层</div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ["terrain", "3D 地形"],
                ["buildings", "3D 建筑"],
                ["satellite", "卫星影像"],
                ["lines", "防线(示意)"],
                ["live", "实时军机"],
              ] as const
            ).map(([k, label]) => (
              <label key={k} className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-700 px-2 py-1.5 hover:border-slate-500">
                <input type="checkbox" checked={layers[k]} onChange={() => toggle(k)} />
                {label}
              </label>
            ))}
          </div>
          {layers.live && acInfo && <p className="mt-1 text-[11px] leading-snug text-amber-300">{acInfo}</p>}
        </div>
      )}

      {!fallback && (
        <div>
          <div className="mb-1 text-slate-400">快速定位</div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button key={p.label} onClick={() => { goPreset(p); setCtrlOpen(false); }} className="rounded-md border border-slate-700 px-2 py-1.5 hover:border-sky-500 hover:bg-slate-800">
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button onClick={() => { setFallback((f) => !f); setMapError(""); setSelected(null); }} className="w-full rounded-md border border-slate-700 py-2 text-slate-300 hover:border-sky-500">
        {fallback ? "尝试切换到 3D 地图" : "切换到离线「示意图」模式"}
      </button>
    </div>
  );

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-900">
      {!fallback ? <div ref={containerRef} className="absolute inset-0 map-fill" /> : <Schematic sites={sites.filter(visible)} selected={selected} onSelect={setSelected} />}

      {mapError && !fallback && (
        <div className="absolute left-1/2 top-3 z-30 flex max-w-[92vw] -translate-x-1/2 items-center gap-3 rounded-lg bg-red-950/95 px-3 py-2 text-xs text-red-100 shadow-lg">
          <span>{mapError}</span>
          <button className="shrink-0 rounded bg-red-800 px-2 py-1" onClick={() => setFallback(true)}>示意图</button>
        </div>
      )}

      {/* 控制面板：桌面左侧，移动端为可折叠 */}
      <button onClick={() => setCtrlOpen((o) => !o)} className="absolute left-3 top-3 z-30 rounded-lg border border-slate-600 bg-slate-950/90 px-3 py-2 text-sm text-white shadow-lg backdrop-blur md:hidden" aria-expanded={ctrlOpen}>
        {ctrlOpen ? "✕ 关闭" : "☰ 筛选与图层"}
      </button>
      <div className={cn("absolute left-3 top-3 z-20 max-h-[calc(100%-24px)] w-[290px] max-w-[calc(100vw-24px)] overflow-y-auto rounded-xl border border-slate-700/80 bg-slate-950/90 p-3 shadow-xl backdrop-blur", ctrlOpen ? "mt-12 block md:mt-0" : "hidden md:block")}>
        <div className="mb-3 hidden items-center justify-between md:flex">
          <h2 className="text-sm font-semibold text-white">台海 3D 态势地图</h2>
          <span className="text-[11px] text-slate-500">{sites.length} 点位</span>
        </div>
        {controls}
      </div>

      {/* 详情：桌面右侧，移动端底部抽屉 */}
      {sel && <DetailPanel site={sel} onClose={() => setSelected(null)} />}

      {!sel && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-[11px] text-slate-300 backdrop-blur md:left-auto md:right-14 md:translate-x-0">
          点击标记查看详情{fallback ? "（示意图模式）" : " · 右键拖动旋转视角"}
        </div>
      )}
    </div>
  );
}

function DetailPanel({ site, onClose }: { site: Site; onClose: () => void }) {
  const im = getImg(site.img);
  const units = unitsBySite[site.slug] ?? [];
  const deploys = deploysBySite[site.slug] ?? [];
  return (
    <aside className="absolute inset-x-0 bottom-0 z-20 max-h-[48vh] overflow-y-auto rounded-t-2xl border border-slate-700 bg-slate-950/95 p-4 shadow-2xl backdrop-blur md:inset-x-auto md:bottom-3 md:right-3 md:top-3 md:max-h-none md:w-[390px] md:rounded-2xl" aria-label="点位详情">
      <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-700 md:hidden" />
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold leading-snug text-white">{site.name}</h2>
          {site.nameEn && <div className="text-xs text-slate-500">{site.nameEn}</div>}
        </div>
        <button onClick={onClose} className="shrink-0 rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-700" aria-label="关闭详情">✕</button>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <AffBadge a={site.affiliation} />
        <Chip>{SITE_TYPES[site.type]?.label}</Chip>
        {site.region && <Chip>{site.region}</Chip>}
        {site.status && <Chip color="#38bdf8">{site.status}</Chip>}
        <ConfBadge c={site.confidence} />
      </div>
      {im && <img src={im.url} alt={site.name} className="mt-3 aspect-[16/8] w-full rounded-lg object-cover" />}
      {im && <div className="mt-1 text-[10px] text-slate-500">© {im.author.slice(0, 40)} · {im.license}</div>}
      <p className="mt-3 text-sm leading-relaxed text-slate-200">{site.summary}</p>
      {site.details && <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{site.details}</p>}
      {units.length > 0 && (
        <div className="mt-3">
          <div className="mb-1 text-xs font-semibold text-slate-300">驻军 / 部队</div>
          <ul className="space-y-1 text-[13px] text-slate-300">
            {units.map((u) => (
              <li key={u.name}>• {u.name}{u.equipmentSummary ? <span className="text-slate-500"> — {u.equipmentSummary}</span> : null}</li>
            ))}
          </ul>
        </div>
      )}
      {deploys.length > 0 && (
        <div className="mt-3">
          <div className="mb-1 text-xs font-semibold text-slate-300">装备布置</div>
          <ul className="space-y-1">
            {deploys.map((d, i) => {
              const e = equipBySlug[d.equipment];
              return e ? (
                <li key={i}>
                  <Link to={`/equipment/${e.slug}`} className="flex items-center justify-between gap-2 rounded px-2 py-1.5 text-[13px] hover:bg-slate-800">
                    <span className="truncate text-sky-300">{e.name}</span>
                    <StatusBadge s={e.status} />
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      )}
      <Link to={`/sites/${site.slug}`} className="mt-4 block rounded-lg bg-sky-600 py-2 text-center text-sm font-medium text-white hover:bg-sky-500">
        查看完整资料 →
      </Link>
    </aside>
  );
}

// ---------- 离线示意图（无 WebGL / 无网络时使用） ----------
const TAIWAN: [number, number][] = [[121.9, 25.3], [121.5, 25.3], [121.0, 25.0], [120.7, 24.5], [120.2, 23.5], [120.1, 22.9], [120.3, 22.5], [120.7, 22.0], [121.0, 22.0], [121.4, 22.7], [121.5, 23.5], [121.7, 24.2], [121.9, 24.9]];
const BOX = { x0: 113, x1: 147, y0: 9, y1: 41 };

function Schematic({ sites, selected, onSelect }: { sites: Site[]; selected: string | null; onSelect: (s: string | null) => void }) {
  const W = 1000, H = 940;
  const px = (lng: number) => ((Math.min(lng, BOX.x1) - BOX.x0) / (BOX.x1 - BOX.x0)) * W;
  const py = (lat: number) => H - ((lat - BOX.y0) / (BOX.y1 - BOX.y0)) * H;
  const [zoom, setZoom] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b1626]" onPointerDown={(e) => (drag.current = { x: e.clientX - off.x, y: e.clientY - off.y })} onPointerMove={(e) => drag.current && setOff({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y })} onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)} onWheel={(e) => setZoom((z) => Math.max(0.6, Math.min(5, z * (e.deltaY < 0 ? 1.12 : 0.9))))} style={{ touchAction: "none" }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet" style={{ transform: `translate(${off.x}px, ${off.y}px) scale(${zoom})`, transformOrigin: "center" }}>
        {Array.from({ length: 9 }, (_, i) => 115 + i * 4).map((lng) => (
          <g key={lng}>
            <line x1={px(lng)} x2={px(lng)} y1={0} y2={H} stroke="#13233b" />
            <text x={px(lng) + 3} y={H - 4} fontSize="11" fill="#33507a">{lng}°E</text>
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => 12 + i * 4).map((lat) => (
          <g key={lat}>
            <line y1={py(lat)} y2={py(lat)} x1={0} x2={W} stroke="#13233b" />
            <text x={4} y={py(lat) - 3} fontSize="11" fill="#33507a">{lat}°N</text>
          </g>
        ))}
        <polygon points={TAIWAN.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} fill="#1f3a2e" stroke="#34d399" strokeWidth="1.5" />
        <text x={px(121.3)} y={py(23.5)} fontSize="14" fill="#6ee7b7" textAnchor="middle" opacity="0.7">台湾</text>
        {sites.map((s) =>
          s.type === "defense_line" && s.line ? (
            <polyline key={s.slug} points={s.line.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")} fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 5" onClick={() => onSelect(s.slug)} style={{ cursor: "pointer" }} />
          ) : null,
        )}
        {sites
          .filter((s) => s.type !== "defense_line")
          .map((s) => (
            <g key={s.slug} onClick={(e) => { e.stopPropagation(); onSelect(s.slug); }} style={{ cursor: "pointer" }} role="button" aria-label={s.name}>
              <circle cx={px(s.lng)} cy={py(s.lat)} r={selected === s.slug ? 11 : 7} fill={AFFILIATIONS[s.affiliation]?.color} stroke={selected === s.slug ? "#facc15" : "#fff"} strokeWidth={selected === s.slug ? 3 : 1.5} />
              {(zoom > 1.6 || selected === s.slug) && (
                <text x={px(s.lng) + 11} y={py(s.lat) + 4} fontSize={11 / Math.sqrt(zoom)} fill="#e2e8f0">{s.name.slice(0, 14)}</text>
              )}
            </g>
          ))}
      </svg>
      <div className="pointer-events-none absolute bottom-3 left-3 rounded bg-black/60 px-2 py-1 text-[11px] text-slate-300">示意图（等距投影，台湾轮廓为简化示意）· 滚轮缩放、拖动平移</div>
      <div className="absolute bottom-3 right-3 flex flex-col gap-1">
        <button className="rounded bg-slate-800 px-2.5 py-1 text-white" onClick={() => setZoom((z) => Math.min(5, z * 1.3))}>＋</button>
        <button className="rounded bg-slate-800 px-2.5 py-1 text-white" onClick={() => setZoom((z) => Math.max(0.6, z / 1.3))}>－</button>
        <button className="rounded bg-slate-800 px-2.5 py-1 text-xs text-white" onClick={() => { setZoom(1); setOff({ x: 0, y: 0 }); }}>重置</button>
      </div>
    </div>
  );
}
