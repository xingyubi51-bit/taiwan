"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Map as MLMap, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import Link from "next/link";
import { AFFILIATIONS, SITE_TYPES } from "@/lib/constants";
import type { MapSite, SiteDetail } from "@/lib/types";
import { SiteDetailView } from "./SiteDetailView";
import { FullUrl } from "./FullUrl";

const TYPE_ICON: Record<string, string> = {
  airbase: "✈",
  naval: "⚓",
  army: "🛡",
  missile: "🚀",
  radar: "📡",
  defense_line: "🧱",
  island: "🏝",
  hq: "★",
  garrison: "⌂",
};

const PRESETS: { label: string; center: [number, number]; zoom: number; pitch: number; bearing: number }[] = [
  { label: "台湾本岛", center: [121.0, 23.7], zoom: 7.4, pitch: 60, bearing: -15 },
  { label: "金马/福建沿海", center: [119.3, 25.3], zoom: 8, pitch: 55, bearing: 0 },
  { label: "冲绳/先岛", center: [126.0, 25.6], zoom: 6.3, pitch: 55, bearing: -10 },
  { label: "巴士海峡/吕宋", center: [121.4, 19.2], zoom: 6.8, pitch: 55, bearing: 0 },
  { label: "关岛", center: [144.8, 13.5], zoom: 9.2, pitch: 55, bearing: 0 },
  { label: "第一岛链全景", center: [127, 25], zoom: 4.3, pitch: 35, bearing: 0 },
];

type Aircraft = {
  hex?: string;
  callsign: string;
  reg: string;
  type: string;
  lat: number;
  lon: number;
  alt: number | string | null;
  gs: number | null;
  track: number;
};

const ANCHOR = "tunnel_motorway_link_casing"; // OpenFreeMap liberty 中道路层最底部，卫星图/山体阴影插在它之下

export default function MapView({ initialSite }: { initialSite?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const mlRef = useRef<typeof import("maplibre-gl") | null>(null);
  const markersRef = useRef<Map<string, { el: HTMLDivElement; marker: Marker; site: MapSite }>>(new Map());
  const acMarkersRef = useRef<Marker[]>([]);

  const [mapReady, setMapReady] = useState(false);
  const [sites, setSites] = useState<MapSite[]>([]);
  const [equipList, setEquipList] = useState<{ slug: string; name: string }[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [affOn, setAffOn] = useState<Record<string, boolean>>({ TW: true, US: true, JP: true });
  const [layers, setLayers] = useState({ buildings: true, terrain: true, satellite: false, lines: true, live: false });
  const [equipFilter, setEquipFilter] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(initialSite ?? null);
  const [detail, setDetail] = useState<SiteDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [aircraft, setAircraft] = useState<Aircraft[]>([]);
  const [acInfo, setAcInfo] = useState<string>("");
  const [mapError, setMapError] = useState<string>("");

  // ---------- 加载点位（并每 60 秒从数据库同步一次） ----------
  const loadSites = useCallback(async () => {
    try {
      const res = await fetch("/api/map", { cache: "no-store" });
      const json = await res.json();
      if (json.sites) {
        setSites(json.sites);
        setEquipList(json.equipment ?? []);
        setUpdatedAt(json.updatedAt);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSites();
    const t = setInterval(loadSites, 60_000);
    return () => clearInterval(t);
  }, [loadSites]);

  // ---------- 初始化地图 ----------
  useEffect(() => {
    let cancelled = false;
    let map: MLMap | null = null;
    (async () => {
      const ml = await import("maplibre-gl");
      if (cancelled || !containerRef.current) return;
      mlRef.current = ml;
      const p = PRESETS[0];
      map = new ml.Map({
        container: containerRef.current,
        style: "https://tiles.openfreemap.org/styles/liberty",
        center: p.center,
        zoom: p.zoom,
        pitch: p.pitch,
        bearing: p.bearing,
        maxPitch: 85,
        attributionControl: { compact: true },
      });
      mapRef.current = map;
      map.addControl(new ml.NavigationControl({ visualizePitch: true }), "bottom-right");
      map.addControl(new ml.ScaleControl({ unit: "metric" }), "bottom-left");
      map.on("error", (e) => {
        const msg = String(e.error?.message ?? "");
        if (/style|fetch|Failed/i.test(msg) && !map?.isStyleLoaded()) setMapError("底图加载失败，请检查网络是否能访问 tiles.openfreemap.org");
      });
      map.on("zoom", () => {
        containerRef.current?.classList.toggle("show-labels", (map?.getZoom() ?? 0) >= 6.8);
      });
      map.on("load", () => {
        if (!map) return;
        map.addSource("dem", {
          type: "raster-dem",
          tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
          encoding: "terrarium",
          tileSize: 256,
          maxzoom: 14,
          attribution: "Terrain: Mapzen / AWS Terrain Tiles",
        });
        map.addSource("esri", {
          type: "raster",
          tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
          tileSize: 256,
          maxzoom: 18,
          attribution: "Imagery © Esri, Maxar, Earthstar Geographics",
        });
        const before = map.getLayer(ANCHOR) ? ANCHOR : undefined;
        map.addLayer(
          {
            id: "hillshade",
            type: "hillshade",
            source: "dem",
            paint: { "hillshade-exaggeration": 0.45, "hillshade-shadow-color": "#0f172a" },
          },
          before,
        );
        map.addLayer(
          { id: "satellite", type: "raster", source: "esri", layout: { visibility: "none" } },
          before,
        );
        map.addSource("lines", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
        map.addLayer({
          id: "lines-glow",
          type: "line",
          source: "lines",
          paint: { "line-color": "#f59e0b", "line-width": 12, "line-opacity": 0.25, "line-blur": 6 },
        });
        map.addLayer({
          id: "lines",
          type: "line",
          source: "lines",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#fbbf24", "line-width": 3.5, "line-dasharray": [2, 1.2] },
        });
        map.on("click", "lines", (e) => {
          const slug = e.features?.[0]?.properties?.slug;
          if (slug) setSelected(String(slug));
        });
        map.on("mouseenter", "lines", () => (map!.getCanvas().style.cursor = "pointer"));
        map.on("mouseleave", "lines", () => (map!.getCanvas().style.cursor = ""));
        map.setTerrain({ source: "dem", exaggeration: 1.5 });
        setMapReady(true);
      });
    })();
    return () => {
      cancelled = true;
      markersRef.current.forEach((m) => m.marker.remove());
      markersRef.current.clear();
      acMarkersRef.current.forEach((m) => m.remove());
      acMarkersRef.current = [];
      map?.remove();
      mapRef.current = null;
    };
  }, []);

  // ---------- 点位标记 ----------
  useEffect(() => {
    const map = mapRef.current;
    const ml = mlRef.current;
    if (!mapReady || !map || !ml) return;
    markersRef.current.forEach((m) => m.marker.remove());
    markersRef.current.clear();
    for (const s of sites) {
      const color = AFFILIATIONS[s.affiliation]?.color ?? "#94a3b8";
      const el = document.createElement("div");
      el.className = "mk";
      const dot = document.createElement("div");
      dot.className = "mk-dot";
      dot.style.background = color;
      dot.textContent = TYPE_ICON[s.type] ?? "●";
      const label = document.createElement("div");
      label.className = "mk-label";
      label.textContent = s.name;
      el.append(dot, label);
      el.title = `${s.name}\n点击查看详情`;
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        setSelected(s.slug);
      });
      const marker = new ml.Marker({ element: el, anchor: "top", offset: [0, -13] })
        .setLngLat([s.lng, s.lat])
        .addTo(map);
      markersRef.current.set(s.slug, { el, marker, site: s });
    }
    containerRef.current?.classList.toggle("show-labels", map.getZoom() >= 6.8);
  }, [sites, mapReady]);

  // ---------- 过滤 / 高亮 ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    const features: GeoJSON.Feature[] = [];
    markersRef.current.forEach(({ el, site }, slug) => {
      const isLine = site.type === "defense_line";
      const hidden = !affOn[site.affiliation] || (isLine && !layers.lines);
      el.style.display = hidden ? "none" : "";
      const dim = !!equipFilter && !site.equipSlugs.includes(equipFilter);
      el.classList.toggle("dim", dim);
      el.classList.toggle("selected", slug === selected);
      if (isLine && !hidden && site.geometry) {
        features.push({
          type: "Feature",
          properties: { slug: site.slug, name: site.name },
          geometry: site.geometry as unknown as GeoJSON.Geometry,
        });
      }
    });
    const src = map.getSource("lines") as import("maplibre-gl").GeoJSONSource | undefined;
    src?.setData({ type: "FeatureCollection", features });
  }, [affOn, equipFilter, layers.lines, sites, mapReady, selected]);

  // ---------- 图层开关 ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!mapReady || !map) return;
    if (map.getLayer("building-3d")) map.setLayoutProperty("building-3d", "visibility", layers.buildings ? "visible" : "none");
    map.setLayoutProperty("satellite", "visibility", layers.satellite ? "visible" : "none");
    map.setLayoutProperty("lines", "visibility", layers.lines ? "visible" : "none");
    map.setLayoutProperty("lines-glow", "visibility", layers.lines ? "visible" : "none");
    if (layers.terrain) map.setTerrain({ source: "dem", exaggeration: 1.5 });
    else map.setTerrain(null);
  }, [layers, mapReady]);

  // ---------- 选中 → 拉详情、飞行、同步 URL ----------
  useEffect(() => {
    const map = mapRef.current;
    const url = new URL(window.location.href);
    if (selected) url.searchParams.set("site", selected);
    else url.searchParams.delete("site");
    window.history.replaceState(null, "", url.toString());

    if (!selected) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDetail(null);
      return;
    }
    let cancelled = false;
    setDetailLoading(true);
    setPanelOpen(true);
    fetch(`/api/sites/${encodeURIComponent(selected)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setDetail(d);
      })
      .catch(() => {})
      .finally(() => !cancelled && setDetailLoading(false));

    const site = sites.find((s) => s.slug === selected);
    if (map && mapReady && site) {
      const padding = { top: 40, bottom: 40, left: 20, right: window.innerWidth > 900 ? 440 : 20 };
      if (site.geometry?.coordinates?.length) {
        const coords = site.geometry.coordinates;
        const lngs = coords.map((c) => c[0]);
        const lats = coords.map((c) => c[1]);
        map.fitBounds(
          [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
          ],
          { padding, pitch: 55, maxZoom: 11.5, duration: 2200 },
        );
      } else {
        map.flyTo({
          center: [site.lng, site.lat],
          zoom: 14.3,
          pitch: 68,
          bearing: -25,
          padding,
          duration: 2800,
          essential: true,
        });
      }
    }
    return () => {
      cancelled = true;
    };
    // 仅在 selected / 点位加载就绪时触发
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, mapReady, sites.length]);

  // ---------- 实时军用航空器 (ADS-B) ----------
  useEffect(() => {
    if (!layers.live) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAircraft([]);
      setAcInfo("");
      return;
    }
    let stop = false;
    async function pull() {
      try {
        const r = await fetch("/api/live/aircraft", { cache: "no-store" });
        const j = await r.json();
        if (stop) return;
        if (j.ok) {
          setAircraft(j.aircraft);
          setAcInfo(`更新于 ${new Date(j.updatedAt).toLocaleTimeString()} · 来源 ${j.source}`);
        } else {
          setAircraft([]);
          setAcInfo("实时航空数据源暂不可用");
        }
      } catch {
        if (!stop) setAcInfo("实时航空数据源暂不可用");
      }
    }
    pull();
    const t = setInterval(pull, 20_000);
    return () => {
      stop = true;
      clearInterval(t);
    };
  }, [layers.live]);

  useEffect(() => {
    const map = mapRef.current;
    const ml = mlRef.current;
    if (!mapReady || !map || !ml) return;
    acMarkersRef.current.forEach((m) => m.remove());
    acMarkersRef.current = [];
    for (const a of aircraft) {
      const el = document.createElement("div");
      el.className = "ac";
      el.textContent = "✈";
      el.style.transform = `rotate(${(a.track || 0) - 45}deg)`;
      const popup = new ml.Popup({ offset: 12, closeButton: false }).setHTML(
        `<div><b>${esc(a.callsign || a.hex || "未知")}</b><br/>机型 ${esc(a.type || "?")} · 注册号 ${esc(a.reg || "?")}<br/>高度 ${esc(String(a.alt ?? "?"))} ft · 地速 ${esc(String(a.gs ?? "?"))} kt<br/>航向 ${Math.round(a.track || 0)}°</div>`,
      );
      const m = new ml.Marker({ element: el }).setLngLat([a.lon, a.lat]).setPopup(popup).addTo(map);
      acMarkersRef.current.push(m);
    }
  }, [aircraft, mapReady]);

  // ---------- 派生数据 ----------
  const counts = useMemo(() => {
    const c: Record<string, number> = { TW: 0, US: 0, JP: 0 };
    sites.forEach((s) => (c[s.affiliation] = (c[s.affiliation] ?? 0) + 1));
    return c;
  }, [sites]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return sites
      .filter((s) => s.name.toLowerCase().includes(q) || s.slug.includes(q) || (s.region ?? "").includes(q))
      .slice(0, 8);
  }, [query, sites]);

  function goPreset(p: (typeof PRESETS)[number]) {
    setSelected(null);
    mapRef.current?.flyTo({ center: p.center, zoom: p.zoom, pitch: p.pitch, bearing: p.bearing, duration: 2200, padding: { top: 0, bottom: 0, left: 0, right: 0 } });
  }

  const toggle = (k: keyof typeof layers) => setLayers((l) => ({ ...l, [k]: !l[k] }));

  return (
    <div className="relative min-h-[640px] flex-1 overflow-hidden bg-slate-900">
      <div ref={containerRef} className="absolute inset-0" />

      {mapError && (
        <div className="absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded bg-red-900/90 px-3 py-2 text-xs text-red-100">{mapError}</div>
      )}

      {/* 左侧控制面板 */}
      <div className="absolute left-3 top-3 z-20 w-[290px] max-w-[calc(100vw-24px)] space-y-3 overflow-y-auto rounded-xl border border-slate-700/80 bg-slate-950/85 p-3 text-xs shadow-xl backdrop-blur max-h-[calc(100%-24px)]">
        <div className="relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索点位 / 基地 / 防线…"
            className="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-sm outline-none focus:border-sky-500"
          />
          {results.length > 0 && (
            <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded-md border border-slate-700 bg-slate-900 shadow-lg">
              {results.map((s) => (
                <li key={s.slug}>
                  <button
                    onClick={() => {
                      setSelected(s.slug);
                      setQuery("");
                    }}
                    className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left hover:bg-slate-800"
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
          <div className="mb-1 font-semibold text-slate-300">视角</div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button key={p.label} onClick={() => goPreset(p)} className="rounded border border-slate-700 px-2 py-1 hover:bg-slate-800">
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 font-semibold text-slate-300">阵营</div>
          <div className="space-y-1">
            {Object.entries(AFFILIATIONS).map(([k, v]) => (
              <label key={k} className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={affOn[k]} onChange={() => setAffOn((a) => ({ ...a, [k]: !a[k] }))} />
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: v.color }} />
                <span>{v.label}</span>
                <span className="ml-auto text-slate-500">{counts[k] ?? 0}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 font-semibold text-slate-300">按装备查看部署点</div>
          <select
            value={equipFilter}
            onChange={(e) => setEquipFilter(e.target.value)}
            className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-1.5"
          >
            <option value="">全部（不筛选）</option>
            {equipList.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-1 font-semibold text-slate-300">图层</div>
          <div className="grid grid-cols-2 gap-1">
            {(
              [
                ["buildings", "3D 建筑"],
                ["terrain", "3D 地形"],
                ["satellite", "卫星影像"],
                ["lines", "防线"],
              ] as const
            ).map(([k, label]) => (
              <label key={k} className="flex cursor-pointer items-center gap-1.5">
                <input type="checkbox" checked={layers[k]} onChange={() => toggle(k)} />
                {label}
              </label>
            ))}
            <label className="col-span-2 flex cursor-pointer items-center gap-1.5 text-amber-300">
              <input type="checkbox" checked={layers.live} onChange={() => toggle("live")} />
              实时军用航空器 (ADS-B)
            </label>
          </div>
          {layers.live && (
            <p className="mt-1 text-[11px] text-slate-500">
              {aircraft.length} 架（区域内，已开应答机者） · {acInfo || "加载中…"}
            </p>
          )}
          <p className="mt-2 text-[11px] leading-4 text-slate-500">
            缩放到 15 级以上可看到 3D 街区建筑与道路。按住右键拖动可旋转/倾斜视角。
          </p>
        </div>

        <div>
          <div className="mb-1 font-semibold text-slate-300">图例</div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-slate-400">
            {Object.entries(SITE_TYPES).map(([k, v]) => (
              <span key={k}>
                {TYPE_ICON[k]} {v}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-2 text-[11px] text-slate-500">
          共 {sites.length} 个点位 · 数据库同步 {updatedAt ? new Date(updatedAt).toLocaleTimeString() : "…"}（每分钟自动刷新）
          <button onClick={loadSites} className="ml-2 text-sky-400 hover:underline">
            立即刷新
          </button>
        </div>
      </div>

      {/* 右侧详情 */}
      {selected && (
        <aside
          className={`absolute right-0 top-0 z-20 h-full w-full max-w-[430px] overflow-y-auto border-l border-slate-700 bg-slate-950/95 p-4 shadow-2xl backdrop-blur transition-transform ${
            panelOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-3 flex items-center justify-between gap-2 text-xs">
            <Link href={`/sites/${selected}`} className="text-sky-400 hover:underline">
              打开独立页面 ↗
            </Link>
            <button onClick={() => setSelected(null)} className="rounded border border-slate-700 px-2 py-1 hover:bg-slate-800">
              关闭 ✕
            </button>
          </div>
          <div className="mb-3 rounded border border-slate-800 bg-slate-900 p-2 text-[11px] text-slate-400">
            本点位网址：
            <FullUrl path={`/sites/${selected}`} />
          </div>
          {detailLoading && !detail && <p className="text-sm text-slate-400">加载中…</p>}
          {detail && <SiteDetailView detail={detail} compact />}
        </aside>
      )}
    </div>
  );
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}
