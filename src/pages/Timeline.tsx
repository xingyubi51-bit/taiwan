import { useMemo, useState } from "react";
import { COUNTRIES, EVENT_KINDS } from "../data/core";
import { replaceQuery, useRoute } from "../lib/router";
import { mergedEvents, useCustom } from "../lib/store";
import { EventList, FilterPill, PageHeader } from "../components/ui";

export default function Timeline() {
  const route = useRoute();
  const custom = useCustom();
  const [country, setCountry] = useState(route.query.get("country") ?? "");
  const [kind, setKind] = useState(route.query.get("kind") ?? "");
  const [year, setYear] = useState(route.query.get("year") ?? "");
  const [big, setBig] = useState(route.query.get("big") === "1");
  const [q, setQ] = useState(route.query.get("q") ?? "");
  const [asc, setAsc] = useState(false);
  const all = useMemo(() => mergedEvents(custom), [custom]);

  function sync(n: Partial<{ country: string; kind: string; year: string; big: boolean; q: string }>) {
    const v = { country, kind, year, big, q, ...n };
    setCountry(v.country); setKind(v.kind); setYear(v.year); setBig(v.big); setQ(v.q);
    replaceQuery("/timeline", { country: v.country || undefined, kind: v.kind || undefined, year: v.year || undefined, big: v.big ? "1" : undefined, q: v.q || undefined });
  }

  const years = useMemo(() => Array.from(new Set(all.map((e) => e.date.slice(0, 4)))).sort().reverse(), [all]);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    const r = all.filter((e) => (!country || e.country === country) && (!kind || e.kind === kind) && (!year || e.date.startsWith(year)) && (!big || e.importance === 3) && (!k || (e.title + (e.summary ?? "") + (e.actor ?? "")).toLowerCase().includes(k)));
    return asc ? [...r].reverse() : r;
  }, [all, country, kind, year, big, q, asc]);

  const yearCounts = useMemo(() => {
    const m: Record<string, number> = {};
    all.forEach((e) => (m[e.date.slice(0, 4)] = (m[e.date.slice(0, 4)] ?? 0) + 1));
    return m;
  }, [all]);
  const maxY = Math.max(...Object.values(yearCounts));

  return (
    <div>
      <PageHeader title="时间线 2016 — 2026" sub="台、美、日、大陆四方的政策、发言、军售/采购、军事动向、演习与部署。点击条目展开详情与来源。" />

      <div className="mb-5 grid grid-cols-6 gap-1 sm:grid-cols-11" aria-label="年份分布">
        {[...years].reverse().map((y) => (
          <button key={y} onClick={() => sync({ year: year === y ? "" : y })} className={"group flex flex-col items-center gap-1 rounded-lg p-1.5 transition " + (year === y ? "bg-slate-800" : "hover:bg-slate-900")} aria-pressed={year === y}>
            <div className="flex h-14 w-full items-end justify-center">
              <div className="w-3 rounded-t bg-sky-500/70 transition group-hover:bg-sky-400" style={{ height: Math.max(4, (yearCounts[y] / maxY) * 56) }} />
            </div>
            <span className="text-[11px] text-slate-400">{y}</span>
          </button>
        ))}
      </div>

      <div className="sticky top-14 z-30 -mx-3 mb-4 space-y-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:-mx-5 sm:px-5">
        <div className="flex gap-2">
          <input value={q} onChange={(e) => sync({ q: e.target.value })} placeholder="搜索关键词：F-16、正义使命、高市早苗…" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500" aria-label="搜索事件" />
          <button onClick={() => setAsc((a) => !a)} className="shrink-0 rounded-lg border border-slate-700 px-3 text-sm text-slate-300 hover:border-slate-500">{asc ? "旧→新" : "新→旧"}</button>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <FilterPill active={!country} onClick={() => sync({ country: "" })}>全部国家</FilterPill>
          {Object.entries(COUNTRIES).map(([k, v]) => (
            <FilterPill key={k} active={country === k} color={v.color} onClick={() => sync({ country: country === k ? "" : k })}>{v.label}</FilterPill>
          ))}
          <span className="mx-1 self-center text-slate-700">|</span>
          <FilterPill active={big} color="#f59e0b" onClick={() => sync({ big: !big })}>★ 仅重大事件</FilterPill>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <FilterPill active={!kind} onClick={() => sync({ kind: "" })}>全部类型</FilterPill>
          {Object.entries(EVENT_KINDS).map(([k, v]) => (
            <FilterPill key={k} active={kind === k} onClick={() => sync({ kind: kind === k ? "" : k })}>{v}</FilterPill>
          ))}
          {(country || kind || year || big || q) && (
            <button onClick={() => sync({ country: "", kind: "", year: "", big: false, q: "" })} className="ml-auto shrink-0 text-xs text-sky-400 underline">清除筛选</button>
          )}
        </div>
      </div>

      <p className="mb-3 text-xs text-slate-500">共 {list.length} 条{year && ` · ${year} 年`}</p>
      <EventList events={list} showSite />
    </div>
  );
}
