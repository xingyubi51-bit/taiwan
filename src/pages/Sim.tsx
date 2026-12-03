import { useEffect, useMemo, useRef, useState } from "react";
import { GEO, VIEWS, kmToPx, proj, type ViewBox } from "../lib/geo";
import { SCENES, type LL, type Side, type SimRoute, type SimToken } from "../data/sim";
import { OOB } from "../data/oob";
import { Card, Chip, ConfBadge, PageHeader } from "../components/ui";
import { Link, useRoute, replaceQuery } from "../lib/router";
import { cn } from "../utils/cn";

const COLOR: Record<Side, string> = { TW: "#22c55e", US: "#3b82f6", JP: "#f43f5e", NEU: "#94a3b8", RISK: "#ef4444" };
const GLYPH: Record<string, string> = { unit: "陆", air: "空", ship: "舰", missile: "导", base: "基", port: "港", city: "城", beach: "滩", swarm: "·", edge: "→" };

function useAnimatedView(target: ViewBox): ViewBox {
  const [vb, setVb] = useState<ViewBox>(target);
  const cur = useRef(vb);
  cur.current = vb;
  useEffect(() => {
    const from = { ...cur.current };
    const t0 = performance.now();
    const dur = 900;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      setVb({ x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target.x, target.y, target.w, target.h]);
  return vb;
}

function routePath(r: SimRoute): string {
  const P = r.pts.map((p) => proj(p[0], p[1]));
  if (P.length === 2) {
    const [a, b] = P;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const k = r.bend ?? 0;
    return `M${a[0]} ${a[1]} Q${mx - dy * k} ${my + dx * k} ${b[0]} ${b[1]}`;
  }
  // 多点：Catmull-Rom → Bezier 近似
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    const t = 0.18 + (r.bend ?? 0);
    d += ` C${p1[0] + (p2[0] - p0[0]) * t} ${p1[1] + (p2[1] - p0[1]) * t} ${p2[0] - (p3[0] - p1[0]) * t} ${p2[1] - (p3[1] - p1[1]) * t} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const SEA_LABELS: { t: string; ll: LL }[] = [
  { t: "台湾海峡", ll: [24.4, 119.0] },
  { t: "东海", ll: [28.2, 123.6] },
  { t: "菲律宾海", ll: [22.8, 126.6] },
  { t: "巴士海峡", ll: [21.0, 120.9] },
  { t: "南海", ll: [19.2, 118.2] },
  { t: "福建", ll: [25.6, 117.6] },
  { t: "广东", ll: [23.3, 116.7] },
  { t: "琉球群岛", ll: [27.5, 128.8] },
  { t: "吕宋", ll: [18.3, 121.4] },
  { t: "台湾岛", ll: [23.55, 120.95] },
];

export default function Sim() {
  const { query } = useRoute();
  const initScene = Math.max(0, SCENES.findIndex((s) => s.id === query.get("scene")));
  const [si, setSi] = useState(initScene);
  const scene = SCENES[si];
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [sel, setSel] = useState<string | null>(null);
  const n = scene.steps.length;
  const cur = scene.steps[Math.min(step, n - 1)];
  const vb = useAnimatedView(VIEWS[cur.view]);
  const u = vb.w / 820; // 屏幕上保持恒定的符号尺寸

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setStep((s) => (s + 1) % n), 7000);
    return () => clearInterval(id);
  }, [playing, n, si]);

  const pickScene = (i: number) => {
    setSi(i);
    setStep(0);
    setSel(null);
    replaceQuery("/sim", { scene: SCENES[i].id });
  };

  const oobMap = useMemo(() => Object.fromEntries(OOB.map((o) => [o.id, o])), []);
  const selTok = scene.tokens.find((t) => t.id === sel);
  const selOob = selTok?.oob ? oobMap[selTok.oob] : undefined;

  const grid = useMemo(() => {
    const lines: { d: string; label?: string; lx?: number; ly?: number }[] = [];
    for (let lat = 18; lat <= 30; lat += 2) {
      const [x1, y] = proj(lat, 115.5);
      const [x2] = proj(lat, 131.5);
      lines.push({ d: `M${x1} ${y}H${x2}`, label: lat + "°N", lx: x1, ly: y });
    }
    for (let lng = 116; lng <= 132; lng += 2) {
      const [x, y1] = proj(30.5, lng);
      const [, y2] = proj(17.5, lng);
      lines.push({ d: `M${x} ${y1}V${y2}`, label: lng + "°E", lx: x, ly: y1 });
    }
    return lines;
  }, []);

  const renderToken = (t: SimToken) => {
    const pos = t.at[Math.min(step, t.at.length - 1)];
    const visible = !!pos;
    const [x, y] = pos ? proj(pos[0], pos[1]) : proj(23.5, 121);
    const c = COLOR[t.side];
    const isSel = sel === t.id;
    const r = (t.kind === "swarm" ? 4.5 : t.kind === "beach" ? 6.5 : 7.5) * u;
    return (
      <g key={t.id} style={{ transform: `translate(${x}px,${y}px)`, transition: "transform 1.8s cubic-bezier(.45,0,.25,1), opacity .7s", opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none", cursor: "pointer" }} onClick={() => setSel(isSel ? null : t.id)} role="button" tabIndex={visible ? 0 : -1} aria-label={t.label} onKeyDown={(e) => e.key === "Enter" && setSel(isSel ? null : t.id)}>
        {t.kind === "beach" && <circle r={r * 2.4} fill="none" stroke={c} strokeWidth={1.2 * u} className="sim-pulse" />}
        {t.kind === "swarm" ? (
          <g>
            {[[-5, -3], [4, -5], [0, 4], [7, 3], [-7, 5]].map(([dx, dy], i) => (
              <circle key={i} cx={dx * u} cy={dy * u} r={1.9 * u} fill={c} opacity={0.9} className="sim-blink" style={{ animationDelay: i * 0.25 + "s" }} />
            ))}
          </g>
        ) : t.kind === "edge" ? (
          <rect x={-r} y={-r * 0.9} width={r * 2} height={r * 1.8} rx={r * 0.4} fill={c} stroke="#fff" strokeWidth={0.8 * u} opacity={0.9} />
        ) : t.kind === "city" ? (
          <rect x={-r * 0.8} y={-r * 0.8} width={r * 1.6} height={r * 1.6} fill="#e2e8f0" stroke="#0f172a" strokeWidth={1 * u} />
        ) : t.kind === "port" ? (
          <path d={`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0Z`} fill={c} stroke="#0f172a" strokeWidth={1 * u} />
        ) : t.kind === "base" ? (
          <path d={`M0 ${-r} L${r} ${r * 0.8} L${-r} ${r * 0.8}Z`} fill={c} stroke="#fff" strokeWidth={1 * u} />
        ) : (
          <circle r={r} fill={c} stroke={isSel ? "#fde047" : "#fff"} strokeWidth={(isSel ? 2.4 : 1.2) * u} />
        )}
        {!["swarm", "city", "port", "base", "edge"].includes(t.kind) && (
          <text textAnchor="middle" dy={0.34 * r * 1.2} fontSize={r * 1.15} fill="#fff" fontWeight={700} style={{ pointerEvents: "none" }}>
            {GLYPH[t.kind]}
          </text>
        )}
        <text y={r + 10.5 * u} textAnchor="middle" fontSize={10.5 * u} fill="#f8fafc" stroke="#020617" strokeWidth={3 * u} paintOrder="stroke" style={{ pointerEvents: "none" }}>
          {t.label}
        </text>
        {isSel && t.sub && (
          <text y={r + 22 * u} textAnchor="middle" fontSize={9.5 * u} fill="#fde68a" stroke="#020617" strokeWidth={3 * u} paintOrder="stroke" style={{ pointerEvents: "none" }}>
            {t.sub}
          </text>
        )}
      </g>
    );
  };

  return (
    <div>
      <PageHeader title="地图动画推演" sub="把台方公布的防御想定、外界公开文件中的援助通道、日本南西部署，放在同一张地图上逐步演示。位置为基地或责任区近似示意，不是任何一方的实际部署，也不构成作战计划；大陆方面的立场在每一步下方单独列出。" />

      <div className="mb-4 flex flex-wrap gap-2">
        {SCENES.map((s, i) => (
          <button key={s.id} onClick={() => pickScene(i)} className={cn("rounded-lg border px-3 py-2 text-left text-sm transition", i === si ? "border-sky-500 bg-sky-500/15 text-white" : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200")}>
            {s.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div>
          <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#071326]">
            <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} className="block aspect-[4/3] w-full select-none" role="img" aria-label={scene.title + "：" + cur.title}>
              <defs>
                <radialGradient id="sea" cx="50%" cy="45%" r="75%">
                  <stop offset="0%" stopColor="#0c2340" />
                  <stop offset="100%" stopColor="#050d1c" />
                </radialGradient>
              </defs>
              <rect x={-4000} y={-4000} width={9000} height={9000} fill="url(#sea)" />
              {grid.map((g, i) => (
                <g key={i}>
                  <path d={g.d} stroke="#1e3a5f" strokeWidth={0.5 * u} opacity={0.6} fill="none" />
                  {g.label && vb.w >= 500 && <text x={g.lx! + 3 * u} y={g.ly! + (g.label.endsWith("N") ? -3 : 11) * u} fontSize={8 * u} fill="#3b5b86">{g.label}</text>}
                </g>
              ))}
              {GEO.paths.map((p, i) => (
                <path key={i} d={p} fill={i === 1 ? "#1d3a2b" : "#16253b"} stroke={i === 1 ? "#4ade80" : "#4b6283"} strokeWidth={(i === 1 ? 1.1 : 0.7) * u} strokeLinejoin="round" />
              ))}
              {SEA_LABELS.map((s) => {
                const [x, y] = proj(s.ll[0], s.ll[1]);
                return (
                  <text key={s.t} x={x} y={y} fontSize={(s.t === "台湾岛" ? 11 : 10) * u} fill={s.t === "台湾岛" ? "#86efac" : "#5b7ca6"} textAnchor="middle" letterSpacing={2 * u} opacity={0.85} style={{ pointerEvents: "none" }}>
                    {s.t}
                  </text>
                );
              })}
              {/* 射程圈 */}
              {scene.rings.map((r) => {
                const [x, y] = proj(r.center[0], r.center[1]);
                const on = r.steps.includes(step);
                return (
                  <g key={r.id} style={{ opacity: on ? 1 : 0, transition: "opacity .8s" }}>
                    <circle cx={x} cy={y} r={kmToPx(r.km)} fill={COLOR[r.side]} fillOpacity={0.06} stroke={COLOR[r.side]} strokeWidth={1.2 * u} strokeDasharray={`${5 * u} ${4 * u}`} />
                    <text x={x} y={y - kmToPx(r.km) - 3 * u} textAnchor="middle" fontSize={9 * u} fill={COLOR[r.side]} stroke="#020617" strokeWidth={2.5 * u} paintOrder="stroke">
                      {r.label}
                    </text>
                  </g>
                );
              })}
              {/* 路线 */}
              {scene.routes.map((r) => {
                const on = r.steps.includes(step);
                const d = routePath(r);
                const c = COLOR[r.side];
                const mid = r.pts[Math.floor((r.pts.length - 1) / 2)];
                const nxt = r.pts[Math.floor((r.pts.length - 1) / 2) + 1] ?? mid;
                const [lx, ly] = proj((mid[0] + nxt[0]) / 2, (mid[1] + nxt[1]) / 2);
                return (
                  <g key={r.id} style={{ opacity: on ? 1 : 0, transition: "opacity .8s" }}>
                    <path d={d} fill="none" stroke={c} strokeWidth={1.8 * u} strokeDasharray={`${(r.dashed ? 4 : 7) * u} ${5 * u}`} className="sim-dash" opacity={0.85} />
                    {on && r.packet && (
                      <circle r={(r.packet === "missile" ? 2.6 : 3.4) * u} fill={r.packet === "missile" ? "#fde047" : "#fff"} stroke={c} strokeWidth={1.2 * u}>
                        <animateMotion dur={r.packet === "ship" ? "7s" : r.packet === "missile" ? "2.2s" : "4s"} repeatCount="indefinite" path={d} />
                      </circle>
                    )}
                    {on && r.label && (
                      <text x={lx} y={ly - 5 * u} textAnchor="middle" fontSize={9.5 * u} fill="#e2e8f0" stroke="#020617" strokeWidth={3 * u} paintOrder="stroke">
                        {r.label}
                      </text>
                    )}
                  </g>
                );
              })}
              {scene.tokens.map(renderToken)}
            </svg>
            <div className="pointer-events-none absolute left-2 top-2 rounded-md bg-slate-950/80 px-2 py-1 text-[11px] text-slate-300 backdrop-blur">
              第 {step + 1}/{n} 步 · {cur.title}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-800">
              {playing && <div key={step + "-" + si} className="sim-progress h-full bg-sky-400" />}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button onClick={() => setStep((s) => (s - 1 + n) % n)} className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:border-slate-500">← 上一步</button>
            <button onClick={() => setPlaying((p) => !p)} className={cn("rounded-lg px-4 py-1.5 text-sm font-semibold text-white", playing ? "bg-amber-600 hover:bg-amber-500" : "bg-sky-600 hover:bg-sky-500")}>
              {playing ? "❚❚ 暂停" : "▶ 播放"}
            </button>
            <button onClick={() => setStep((s) => (s + 1) % n)} className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:border-slate-500">下一步 →</button>
            <div className="ml-auto flex flex-wrap gap-2 text-[11px] text-slate-400">
              {(["TW", "US", "JP", "RISK"] as Side[]).map((s) => (
                <span key={s} className="inline-flex items-center gap-1">
                  <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLOR[s] }} />
                  {s === "TW" ? "台军" : s === "US" ? "美军" : s === "JP" ? "日本自卫队" : "台方公开「红滩」"}
                </span>
              ))}
              <span>空/舰/陆/导 = 军种符号</span>
            </div>
          </div>

          {selTok && (
            <Card className="mt-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-white">{selTok.label}</span>
                {selTok.sub && <Chip>{selTok.sub}</Chip>}
                {selOob && <ConfBadge c={selOob.conf} />}
                <button className="ml-auto text-xs text-slate-400 hover:text-slate-200" onClick={() => setSel(null)}>关闭 ✕</button>
              </div>
              {selOob ? (
                <div className="mt-2 space-y-1 text-[13px] leading-relaxed text-slate-300">
                  <div><span className="text-slate-500">番号：</span>{selOob.name}{selOob.num ? `（${selOob.num}）` : ""}</div>
                  <div><span className="text-slate-500">驻地：</span>{selOob.base}　<span className="text-slate-500">装备：</span>{selOob.equip ?? "—"}</div>
                  <div><span className="text-slate-500">任务：</span>{selOob.role}</div>
                  {selOob.note && <div className="text-slate-400">{selOob.note}</div>}
                  <div className="flex gap-3 text-xs">
                    <Link to={`/units?q=${encodeURIComponent(selOob.num?.split("（")[0] ?? selOob.name)}`} className="text-sky-400 underline">在番号库中查看 →</Link>
                    {selOob.url && <a href={selOob.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">来源 ↗</a>}
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-[13px] text-slate-400">示意图标：{selTok.label}（位置与数量均为示意，非公开信息）。</p>
              )}
            </Card>
          )}
        </div>

        <div className="space-y-3">
          <Card>
            <p className="text-xs leading-relaxed text-slate-400">{scene.blurb}</p>
            <ol className="mt-3 space-y-1.5">
              {scene.steps.map((s, i) => (
                <li key={i}>
                  <button onClick={() => { setStep(i); setPlaying(false); }} className={cn("w-full rounded-lg border px-3 py-1.5 text-left text-sm transition", i === step ? "border-sky-500 bg-sky-500/10 text-white" : "border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200")}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ol>
          </Card>
          <Card className="border-sky-900/60">
            <h3 className="text-sm font-semibold text-sky-300">{cur.title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{cur.text}</p>
            {cur.refs && (
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                {cur.refs.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="text-sky-400 underline decoration-sky-900 hover:text-sky-300">
                    {r.label} ↗
                  </a>
                ))}
              </div>
            )}
          </Card>
          {cur.mainland && (
            <Card className="border-red-900/60 bg-red-950/20">
              <h3 className="text-sm font-semibold text-red-300">大陆方面的立场与看法</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{cur.mainland}</p>
            </Card>
          )}
          <p className="text-[11px] leading-relaxed text-slate-500">
            说明：以上动画根据台方公开的汉光演习说明、美国国会/CRS/智库公开文件与日本防卫省/媒体公开信息绘制；位置为基地或责任区近似，部队番号取自公开资料，编制变动频繁，请以官方最新公布为准。涉台问题纯属中国内政。
          </p>
        </div>
      </div>
    </div>
  );
}
