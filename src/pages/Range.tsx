import { useMemo, useState } from "react";
import { RANGE_CATS, RANGE_ORIGINS, RANGE_PRESETS, RANGE_SIDES, RANGE_WEAPONS, byId, type RangeCat, type RangeSide } from "../data/ranges";
import { RING_COLORS, RangeBar, RangeLocal, RangeMap, cityReach, type OriginPt, type ViewKey } from "../components/RangeViz";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, SectionTitle, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const VIEW_LABEL: Record<ViewKey, string> = { wide: "海峡与东海（全图）", taiwan: "台岛周边（近景）", ryukyu: "琉球与西太（偏东）" };
const MAX_SEL = 8;

export default function Range() {
  const { query } = useRoute();
  const initW = (query.get("w") ?? "").split(",").filter((id) => byId(id));
  const preset0 = RANGE_PRESETS[0];
  const [sel, setSel] = useState<string[]>(initW.length ? initW.slice(0, MAX_SEL) : preset0.weapons);
  const [originId, setOriginId] = useState<string>(query.get("o") ?? (initW.length ? RANGE_ORIGINS.find((o) => o.side === byId(initW[0])!.side)?.id ?? preset0.origin : preset0.origin));
  const [custom, setCustom] = useState<OriginPt | null>(null);
  const [view, setView] = useState<ViewKey>(((query.get("v") as ViewKey) || (initW.length ? "wide" : preset0.view)) as ViewKey);
  const [showHigh, setShowHigh] = useState(true);
  const [side, setSide] = useState<RangeSide | "">("");
  const [cat, setCat] = useState<RangeCat | "">("");
  const [forceMap, setForceMap] = useState(false);

  const originRec = RANGE_ORIGINS.find((o) => o.id === originId) ?? RANGE_ORIGINS[0];
  const origin: OriginPt = custom ?? { lat: originRec.lat, lng: originRec.lng, label: originRec.label };
  const items = useMemo(() => sel.map((id) => byId(id)!).filter(Boolean), [sel]);
  const allShort = items.length > 0 && items.every((w) => (w.kmHigh ?? w.km) <= 20);
  const useLocal = allShort && !forceMap;

  const sync = (nextSel: string[], o: string, v: ViewKey) => replaceQuery("/range", { w: nextSel.join(","), o, v });
  const toggle = (id: string) => {
    const next = sel.includes(id) ? sel.filter((s) => s !== id) : sel.length >= MAX_SEL ? sel : [...sel, id];
    setSel(next);
    sync(next, originId, view);
  };
  const applyPreset = (id: string) => {
    const p = RANGE_PRESETS.find((x) => x.id === id)!;
    setSel(p.weapons);
    setOriginId(p.origin);
    setCustom(null);
    setView(p.view);
    setForceMap(false);
    sync(p.weapons, p.origin, p.view);
  };
  const pool = RANGE_WEAPONS.filter((w) => (!side || w.side === side) && (!cat || w.cat === cat));
  const reach = useMemo(() => cityReach(origin, items), [origin, items]);
  const sorted = [...RANGE_WEAPONS].filter((w) => !side || w.side === side).sort((a, b) => a.km - b.km);

  return (
    <div>
      <PageHeader
        title="射程可视化 · 远程武器公开射程示意"
        sub={
          <>
            把解放军、台方、日美的远程武器按<strong className="text-slate-200">公开射程</strong>画成等距圈，叠在海峡地图上；单兵与班组武器则用近距离同心圈。起点只提供县市级参考区域，也可点击地图自选。
            圈的大小只表示「公开说法的量级」，不考虑地形、雷达视距、拦截、弹种与机动，不代表任何打击或防御效果。
          </>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {RANGE_PRESETS.map((p) => (
          <button key={p.id} type="button" onClick={() => applyPreset(p.id)} title={p.desc} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 transition hover:border-sky-500 hover:text-white">
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div>
          {useLocal ? <RangeLocal items={items} /> : <RangeMap items={items} origin={origin} view={view} showHigh={showHigh} onPick={(lat, lng) => setCustom({ lat, lng, label: `自选点 ${lat.toFixed(2)}°N ${lng.toFixed(2)}°E` })} />}
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
            <span>虚线圈 = 公开中位射程；点线圈 = 公开资料中较高的说法</span>
            <span>白点 = 地理参照城市（非目标清单）</span>
            {!useLocal && <span>点击地图可把起点移到任意位置</span>}
            {allShort && (
              <button className="text-sky-400 underline" onClick={() => setForceMap((v) => !v)}>
                {useLocal ? "改在海峡地图上看（圈会很小）" : "切换回近距离同心圈"}
              </button>
            )}
          </div>
        </div>

        <Card className="space-y-4">
          <div>
            <div className="mb-1 text-xs text-slate-400">起点（参考区域，非阵地）</div>
            <select
              value={custom ? "" : originId}
              onChange={(e) => {
                setOriginId(e.target.value);
                setCustom(null);
                sync(sel, e.target.value, view);
              }}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-sm text-slate-100"
            >
              {custom && <option value="">{custom.label}</option>}
              {(["PLA", "TW", "JP"] as const).map((s) => (
                <optgroup key={s} label={RANGE_SIDES[s].label + "方参考区域"}>
                  {RANGE_ORIGINS.filter((o) => o.side === s).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {!custom && <p className="mt-1 text-[11px] text-slate-500">{originRec.note}</p>}
          </div>
          <div>
            <div className="mb-1 text-xs text-slate-400">视窗</div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(VIEW_LABEL) as ViewKey[]).map((v) => (
                <FilterPill
                  key={v}
                  active={view === v}
                  onClick={() => {
                    setView(v);
                    sync(sel, originId, v);
                  }}
                >
                  {VIEW_LABEL[v]}
                </FilterPill>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={showHigh} onChange={(e) => setShowHigh(e.target.checked)} className="accent-sky-500" />
            同时显示「公开较高说法」点线圈
          </label>
          <div>
            <div className="mb-1 text-xs text-slate-400">
              已选 {items.length}/{MAX_SEL}
            </div>
            <ul className="space-y-1">
              {items.map((w, i) => (
                <li key={w.id} className="flex items-center gap-2 text-[13px]">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: RING_COLORS[i % RING_COLORS.length] }} />
                  <span className="min-w-0 flex-1 truncate text-slate-200" title={w.name}>
                    {w.name}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{w.km} km</span>
                  <button className="text-slate-500 hover:text-red-400" onClick={() => toggle(w.id)} aria-label="移除">
                    ✕
                  </button>
                </li>
              ))}
              {!items.length && <li className="text-xs text-slate-500">在下方选择武器，或点上面的预设。</li>}
            </ul>
          </div>
        </Card>
      </div>

      {items.length > 0 && (
        <>
          <SectionTitle>所选武器 · 射程口径与来源</SectionTitle>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full min-w-[720px] text-left text-[13px]">
              <thead className="bg-slate-900 text-xs text-slate-400">
                <tr>
                  <th className="px-3 py-2">武器</th>
                  <th className="px-3 py-2">射程 km</th>
                  <th className="px-3 py-2">口径</th>
                  <th className="px-3 py-2">可信度</th>
                  <th className="px-3 py-2">来源</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {items.map((w, i) => (
                  <tr key={w.id} className="align-top">
                    <td className="px-3 py-2">
                      <div className="flex items-start gap-2">
                        <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: RING_COLORS[i % RING_COLORS.length] }} />
                        <div>
                          <div className="text-slate-100">{w.name}</div>
                          <div className="mt-0.5 flex gap-1">
                            <Chip color={RANGE_SIDES[w.side].color}>{RANGE_SIDES[w.side].label}</Chip>
                            <Chip>{w.cat}</Chip>
                          </div>
                          {w.note && <p className="mt-1 text-xs text-slate-500">{w.note}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 font-mono text-slate-200">
                      {w.km}
                      {w.kmHigh ? <span className="text-slate-500"> ~ {w.kmHigh}</span> : null}
                    </td>
                    <td className="px-3 py-2 text-slate-300">{w.basis}</td>
                    <td className="px-3 py-2">
                      <ConfBadge c={w.conf} />
                    </td>
                    <td className="px-3 py-2">
                      <div className="text-xs text-slate-400">{w.src}</div>
                      <Source url={w.url} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!useLocal && (
            <>
              <SectionTitle>从「{origin.label}」到参考城市的大圆距离</SectionTitle>
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full min-w-[640px] text-center text-[13px]">
                  <thead className="bg-slate-900 text-xs text-slate-400">
                    <tr>
                      <th className="px-3 py-2 text-left">参考城市</th>
                      <th className="px-3 py-2">距离 km</th>
                      {items.map((w, i) => (
                        <th key={w.id} className="px-2 py-2 font-normal">
                          <span style={{ color: RING_COLORS[i % RING_COLORS.length] }}>●</span> <span className="text-[11px]">{w.name.replace(/（.*?）|\(.*?\)/g, "").slice(0, 8)}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {reach.map((c) => (
                      <tr key={c.id}>
                        <td className="px-3 py-1.5 text-left text-slate-200">{c.label}</td>
                        <td className="px-3 py-1.5 font-mono text-slate-300">{Math.round(c.d)}</td>
                        {c.within.map((x) => (
                          <td key={x.id} className="px-2 py-1.5">
                            {x.ok ? <span className="text-emerald-400">圈内</span> : x.high ? <span className="text-amber-300">高说法内</span> : <span className="text-slate-600">—</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[11px] text-slate-500">「圈内」只表示地表距离小于公开中位射程，不等于能够命中、拦截或完成任务；城市仅作地理参照。</p>
            </>
          )}
        </>
      )}

      <SectionTitle>选择武器</SectionTitle>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <FilterPill active={!side} onClick={() => setSide("")}>
          全部阵营
        </FilterPill>
        {(Object.keys(RANGE_SIDES) as RangeSide[]).map((s) => (
          <FilterPill key={s} active={side === s} color={RANGE_SIDES[s].color} onClick={() => setSide(side === s ? "" : s)}>
            {RANGE_SIDES[s].label}
          </FilterPill>
        ))}
        <span className="mx-1 text-slate-700">|</span>
        <FilterPill active={!cat} onClick={() => setCat("")}>
          全部类别
        </FilterPill>
        {RANGE_CATS.map((c) => (
          <FilterPill key={c} active={cat === c} onClick={() => setCat(cat === c ? "" : c)}>
            {c}
          </FilterPill>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {pool.map((w) => {
          const on = sel.includes(w.id);
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => toggle(w.id)}
              aria-pressed={on}
              className={cn("flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-[13px] transition", on ? "border-sky-500 bg-sky-500/10 text-white" : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-600")}
            >
              <span className="min-w-0">
                <span className="block truncate">{w.name}</span>
                <span className="text-[11px] text-slate-500">
                  {RANGE_SIDES[w.side].label} · {w.cat}
                </span>
              </span>
              <span className="shrink-0 font-mono text-xs" style={{ color: RANGE_SIDES[w.side].color }}>
                {w.km} km
              </span>
            </button>
          );
        })}
      </div>

      <SectionTitle>全部武器 · 对数射程尺（海峡最窄约 130 km 为虚线）</SectionTitle>
      <Card className="space-y-4">
        {sorted.map((w) => (
          <button key={w.id} type="button" onClick={() => toggle(w.id)} className="block w-full text-left">
            <RangeBar w={w} />
          </button>
        ))}
      </Card>

      <SectionTitle>用法与边界</SectionTitle>
      <Card className="space-y-2 text-[13px] leading-relaxed text-slate-300">
        <p>
          <strong className="text-slate-100">口径。</strong>
          射程取公开资料的中位说法，并在有分歧时给出较高的说法。解放军条目全部来自外界估计：中国国防部在 2020-10 的记者会上说明，部署地点「事关军事秘密」，因此本站不收录阵地坐标，也不把任何圈解释为实际部署。
        </p>
        <p>
          <strong className="text-slate-100">圈 ≠ 效果。</strong>
          防空导弹的圈是最大拦截斜距，实际拦截包线随目标高度、速度而变；航空平台的圈是公开作战半径；弹道导弹、巡航导弹是最大射程；单兵武器是最大射程而非有效射程。真实战场还取决于侦察、通信、电子对抗、拦截与后勤，这些都不在这张图上。
        </p>
        <p>
          <strong className="text-slate-100">为什么要画。</strong>
          台湾海峡最窄约 130 km、平均约 180 km。把台方国产「滨海攻击型」无人机（公开说法远低于 50 km）、单兵反装甲/防空武器（数公里）与远程火箭炮、导弹放在同一把尺上，可以直观看到：无人机与小分队武器主要解决「最后 5–50 km」的问题，而 130 km 以上的纵深仍由火箭炮、导弹和航空兵承担。
        </p>
        <p className="text-xs text-slate-500">
          相关页面：<Link to="/arms" className="text-sky-400 underline">单兵与分队武器</Link>、<Link to="/drone" className="text-sky-400 underline">无人系统</Link>、<Link to="/pla?tab=weapons" className="text-sky-400 underline">解放军东部战区装备</Link>、<Link to="/equipment" className="text-sky-400 underline">装备进度</Link>。
        </p>
      </Card>
    </div>
  );
}
