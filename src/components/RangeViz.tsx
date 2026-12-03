import { useMemo, useRef } from "react";
import { GEO, VIEWS, kmToPx, proj, unproj, distKm } from "../lib/geo";
import { REF_CITIES, RANGE_SIDES, type RangeWeapon } from "../data/ranges";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";

export const RING_COLORS = ["#f87171", "#fb923c", "#facc15", "#4ade80", "#22d3ee", "#60a5fa", "#c084fc", "#f472b6", "#a3e635", "#2dd4bf"];

export type ViewKey = "wide" | "taiwan" | "ryukyu";
export interface OriginPt {
  lat: number;
  lng: number;
  label: string;
}

/** 射程圈地图：以公开射程为半径的等距圈，叠加在海岸线示意图上。非实战覆盖分析。 */
export function RangeMap({
  items,
  origin,
  view,
  showHigh,
  onPick,
  className,
}: {
  items: RangeWeapon[];
  origin: OriginPt;
  view: ViewKey;
  showHigh: boolean;
  onPick?: (lat: number, lng: number) => void;
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const vb = VIEWS[view];
  const u = vb.w / 800;
  const [ox, oy] = proj(origin.lat, origin.lng);
  const inside = (x: number, y: number) => x > vb.x + 12 * u && x < vb.x + vb.w - 12 * u && y > vb.y + 12 * u && y < vb.y + vb.h - 12 * u;

  const rings = useMemo(
    () =>
      items.map((w, i) => {
        const r = kmToPx(w.km);
        const rh = w.kmHigh ? kmToPx(w.kmHigh) : 0;
        // 为每个圈找一个落在视窗内的标签位置，避免多圈标签叠在一起
        let lx = NaN;
        let ly = NaN;
        const start = -30 - i * 17;
        for (let k = 0; k < 36; k++) {
          const a = ((start - k * 10) * Math.PI) / 180;
          const x = ox + r * Math.cos(a);
          const y = oy + r * Math.sin(a);
          if (inside(x, y)) {
            lx = x;
            ly = y;
            break;
          }
        }
        return { w, r, rh, lx, ly, color: RING_COLORS[i % RING_COLORS.length] };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, ox, oy, view],
  );

  const handle = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onPick || !svgRef.current) return;
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    if (!m) return;
    const p = pt.matrixTransform(m.inverse());
    const [lat, lng] = unproj(p.x, p.y);
    onPick(lat, lng);
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
      className={cn("w-full rounded-xl border border-slate-800 bg-[#07101f]", onPick && "cursor-crosshair", className)}
      onClick={handle}
      role="img"
      aria-label={`以${origin.label}为起点的射程圈示意图`}
    >
      {GEO.paths.map((p, i) => (
        <path key={i} d={p} fill={i === 1 ? "#1d3a2b" : "#16253b"} stroke={i === 1 ? "#4ade80" : "#4b6283"} strokeWidth={(i === 1 ? 1.1 : 0.7) * u} strokeLinejoin="round" />
      ))}
      {rings.map(({ w, r, rh, color }) => (
        <g key={w.id}>
          {showHigh && rh > r && <circle cx={ox} cy={oy} r={rh} fill="none" stroke={color} strokeOpacity={0.45} strokeWidth={1 * u} strokeDasharray={`${2 * u} ${5 * u}`} />}
          <circle cx={ox} cy={oy} r={r} fill={color} fillOpacity={0.05} stroke={color} strokeWidth={1.5 * u} strokeDasharray={`${6 * u} ${4 * u}`} />
        </g>
      ))}
      {rings.map(({ w, lx, ly, color }) =>
        Number.isNaN(lx) ? null : (
          <text key={w.id + "t"} x={lx} y={ly} fontSize={9.5 * u} fill={color} stroke="#020617" strokeWidth={3 * u} paintOrder="stroke" textAnchor="middle" style={{ pointerEvents: "none" }}>
            {w.name.replace(/（.*?）|\(.*?\)/g, "").slice(0, 14)} {w.km >= 10 ? Math.round(w.km) : w.km} km
          </text>
        ),
      )}
      {REF_CITIES.map((c) => {
        const [x, y] = proj(c.lat, c.lng);
        if (!inside(x, y)) return null;
        return (
          <g key={c.id} style={{ pointerEvents: "none" }}>
            <circle cx={x} cy={y} r={2.2 * u} fill="#e2e8f0" stroke="#020617" strokeWidth={0.8 * u} />
            <text x={x + 4 * u} y={y + 3 * u} fontSize={8.5 * u} fill="#cbd5e1" stroke="#020617" strokeWidth={2.4 * u} paintOrder="stroke">
              {c.label}
            </text>
          </g>
        );
      })}
      <g style={{ pointerEvents: "none" }}>
        <circle cx={ox} cy={oy} r={5.5 * u} fill="#fde047" stroke="#020617" strokeWidth={1.4 * u} />
        <circle cx={ox} cy={oy} r={11 * u} fill="none" stroke="#fde047" strokeOpacity={0.6} strokeWidth={1 * u} />
        <text x={ox + 9 * u} y={oy - 8 * u} fontSize={10 * u} fontWeight={700} fill="#fde047" stroke="#020617" strokeWidth={3 * u} paintOrder="stroke">
          ◎ {origin.label}
        </text>
      </g>
      {/* 比例尺 */}
      <g style={{ pointerEvents: "none" }}>
        <line x1={vb.x + 14 * u} x2={vb.x + 14 * u + kmToPx(view === "taiwan" ? 50 : 100)} y1={vb.y + vb.h - 16 * u} y2={vb.y + vb.h - 16 * u} stroke="#e2e8f0" strokeWidth={2 * u} />
        <text x={vb.x + 14 * u} y={vb.y + vb.h - 22 * u} fontSize={9 * u} fill="#e2e8f0" stroke="#020617" strokeWidth={2.4 * u} paintOrder="stroke">
          {view === "taiwan" ? "50 km" : "100 km"}
        </text>
      </g>
    </svg>
  );
}

/** 米到公里级的近距离同心圈：用于单兵与班组武器。 */
export function RangeLocal({ items, className }: { items: RangeWeapon[]; className?: string }) {
  const max = Math.max(...items.map((w) => w.kmHigh ?? w.km), 1) * 1.08;
  const R = 175;
  const cx = 230;
  const cy = 200;
  const sorted = [...items].sort((a, b) => b.km - a.km);
  const ticks = [0.25, 0.5, 0.75, 1].map((f) => f * max);
  const fmt = (km: number) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km >= 10 ? Math.round(km) : km.toFixed(1)} km`);
  return (
    <svg viewBox="0 0 640 400" className={cn("w-full rounded-xl border border-slate-800 bg-[#07101f]", className)} role="img" aria-label="单兵与班组武器射程同心圈示意">
      {ticks.map((t, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={(t / max) * R} fill="none" stroke="#1e3a5f" strokeWidth={0.8} />
          <text x={cx + 3} y={cy - (t / max) * R - 2} fontSize={8} fill="#3b5b86">{fmt(t)}</text>
        </g>
      ))}
      {sorted.map((w) => {
        const i = items.indexOf(w);
        const color = RING_COLORS[i % RING_COLORS.length];
        const r = (w.km / max) * R;
        const rh = w.kmHigh ? (w.kmHigh / max) * R : 0;
        return (
          <g key={w.id}>
            {rh > r && <circle cx={cx} cy={cy} r={rh} fill="none" stroke={color} strokeOpacity={0.4} strokeDasharray="2 5" />}
            <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity={0.07} stroke={color} strokeWidth={1.6} strokeDasharray="6 4" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={5} fill="#fde047" stroke="#020617" />
      <text x={cx + 8} y={cy + 14} fontSize={9} fill="#fde047">分队位置</text>
      {sorted.map((w, k) => {
        const i = items.indexOf(w);
        const color = RING_COLORS[i % RING_COLORS.length];
        const y = 36 + k * 30;
        return (
          <g key={w.id + "l"}>
            <line x1={430} x2={452} y1={y} y2={y} stroke={color} strokeWidth={2.4} strokeDasharray="6 3" />
            <text x={458} y={y - 3} fontSize={11} fill="#e2e8f0">{w.name.replace(/（.*?）|\(.*?\)/g, "").slice(0, 16)}</text>
            <text x={458} y={y + 10} fontSize={10} fill="#94a3b8">{fmt(w.km)}{w.kmHigh ? `（高 ${fmt(w.kmHigh)}）` : ""}</text>
          </g>
        );
      })}
      <text x={430} y={382} fontSize={9} fill="#64748b">台湾海峡最窄约 130 km，此图最大圈仅占 {((max / 1.08 / 130) * 100).toFixed(0)}%</text>
    </svg>
  );
}

const LOG_MAX = Math.log10(5000);
const pos = (km: number) => Math.max(0.005, Math.min(1, Math.log10(Math.max(km, 1)) / LOG_MAX));

/** 对数射程尺：把单兵武器到 3,000 km 导弹放在同一把尺子上，并标出海峡最窄/平均宽度。 */
export function RangeBar({ w, color, compact }: { w: RangeWeapon; color?: string; compact?: boolean }) {
  const c = color ?? RANGE_SIDES[w.side].color;
  const ticks = [1, 10, 100, 1000];
  return (
    <div>
      {!compact && (
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[12px]">
          <span className="text-slate-200">{w.name}</span>
          <span className="font-mono text-slate-400">
            {w.km} km{w.kmHigh ? `（高 ${w.kmHigh}）` : ""}
          </span>
        </div>
      )}
      <div className="relative h-5 rounded bg-slate-800/80">
        {ticks.map((t) => (
          <span key={t} className="absolute top-0 h-full border-l border-slate-700" style={{ left: pos(t) * 100 + "%" }}>
            <span className="absolute -bottom-4 -translate-x-1/2 text-[9px] text-slate-500">{t}</span>
          </span>
        ))}
        <span className="absolute top-0 h-full border-l-2 border-dashed border-amber-400/80" style={{ left: pos(130) * 100 + "%" }} title="海峡最窄约 130 km" />
        <span className="absolute top-0 h-full border-l border-dashed border-amber-300/50" style={{ left: pos(180) * 100 + "%" }} title="海峡平均宽约 180 km" />
        {w.kmHigh && <span className="absolute top-1 h-3 rounded-r opacity-35" style={{ left: 0, width: pos(w.kmHigh) * 100 + "%", background: c }} />}
        <span className="absolute top-1 h-3 rounded-r" style={{ left: 0, width: pos(w.km) * 100 + "%", background: c }} />
      </div>
      <div className="mt-5 flex justify-between text-[10px] text-slate-500">
        <span>km（对数尺）</span>
        <span className="text-amber-300/80">┆ 海峡最窄约 130 km</span>
      </div>
    </div>
  );
}

/** 嵌在武器卡片里的小型射程示意：对数尺 + 跳转到射程地图。 */
export function RangeMini({ items, title = "射程示意" }: { items: RangeWeapon[]; title?: string }) {
  if (!items.length) return null;
  const shown = items.slice(0, 3);
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-300">📏 {title}</span>
        <Link to={`/range?w=${shown.map((s) => s.id).join(",")}`} className="text-xs text-sky-400 underline" onClick={(e) => e.stopPropagation()}>
          在射程地图上查看 →
        </Link>
      </div>
      <div className="space-y-2">
        {shown.map((w, i) => (
          <RangeBar key={w.id} w={w} color={RING_COLORS[i % RING_COLORS.length]} />
        ))}
      </div>
      <p className="mt-2 text-[11px] leading-snug text-slate-500">公开说法、非实战覆盖分析；解放军与台方数值均为外界公开估计，中国政府不公布装备性能。</p>
    </div>
  );
}

/** 起点到各参考城市的距离，并判断是否落在各武器的中位射程内 */
export function cityReach(origin: OriginPt, items: RangeWeapon[]) {
  return REF_CITIES.map((c) => {
    const d = distKm([origin.lat, origin.lng], [c.lat, c.lng]);
    return { id: c.id, label: c.label, d, within: items.map((w) => ({ id: w.id, ok: d <= w.km, high: !!w.kmHigh && d <= w.kmHigh && d > w.km })) };
  })
    .filter((c) => c.d > 15)
    .sort((a, b) => a.d - b.d);
}
