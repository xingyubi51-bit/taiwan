import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DATA_AS_OF } from "../data/core";
import { EQUIPMENT } from "../data/equipment";
import { UNITS } from "../data/orgs";
import { TW_ARMS } from "../data/arms";
import { PLA_ARMS } from "../data/armsPla";
import { INVENTORY } from "../data/inventory";
import { AL_SYSTEMS } from "../data/antilanding";
import { KIT } from "../data/citykit";
import { UB_WEAPONS, UB_TACTICS, UB_CIVIL } from "../data/urban";
import { GUIDES, LOCAL_VIDEOS, VIDEO_LINKS } from "../data/avideo";
import { Link, go, useRoute } from "../lib/router";
import { mergedEvents, mergedSites, useCustom } from "../lib/store";
import { cn } from "../utils/cn";

export const NAV: { to: string; label: string; match: string; icon: string }[] = [
  { to: "/", label: "首页", match: "", icon: "◎" },
  { to: "/mainland", label: "两岸专题", match: "mainland", icon: "🤝" },
  { to: "/pla", label: "解放军东部战区", match: "pla", icon: "⭐" },
  { to: "/antilanding", label: "抗登陆杀伤链", match: "antilanding", icon: "⚓" },
  { to: "/urban", label: "滩头后城镇防御", match: "urban", icon: "🏙" },
  { to: "/avideo", label: "抗登陆视频库", match: "avideo", icon: "▶" },
  { to: "/inventory", label: "装备保有量与部署", match: "inventory", icon: "📋" },
  { to: "/citykit", label: "城战轻型装备保有量", match: "citykit", icon: "🎯" },
  { to: "/reform", label: "台军改革", match: "reform", icon: "🧭" },
  { to: "/drone", label: "无人系统", match: "drone", icon: "🛩" },
  { to: "/arms", label: "单兵与分队武器", match: "arms", icon: "🔫" },
  { to: "/range", label: "射程可视化", match: "range", icon: "📏" },
  { to: "/map", label: "3D 地图", match: "map", icon: "🗺" },
  { to: "/sim", label: "动画推演", match: "sim", icon: "🎬" },
  { to: "/units", label: "部队番号", match: "units", icon: "🎖" },
  { to: "/landing", label: "滩岸与防备", match: "landing", icon: "⛱" },
  { to: "/aid", label: "援台方案", match: "aid", icon: "📦" },
  { to: "/mobilize", label: "动员方案", match: "mobilize", icon: "📣" },
  { to: "/industry", label: "战时生产", match: "industry", icon: "🏭" },
  { to: "/media", label: "视频图片", match: "media", icon: "🎞" },
  { to: "/sites", label: "防务点位", match: "sites", icon: "🛡" },
  { to: "/equipment", label: "装备", match: "equipment", icon: "🚀" },
  { to: "/timeline", label: "时间线", match: "timeline", icon: "⏱" },
  { to: "/stats", label: "数据图表", match: "stats", icon: "📊" },
  { to: "/taiwan", label: "台湾地区", match: "taiwan", icon: "🇹🇼" },
  { to: "/us", label: "美国", match: "us", icon: "🇺🇸" },
  { to: "/japan", label: "日本", match: "japan", icon: "🇯🇵" },
  { to: "/china", label: "中国政府方针", match: "china", icon: "🇨🇳" },
  { to: "/library", label: "资料库", match: "library", icon: "📚" },
  { to: "/data", label: "数据中心", match: "data", icon: "🗂" },
];

export function Shell({ children }: { children: ReactNode }) {
  const route = useRoute();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const cur = route.path[0] ?? "";
  const fullBleed = cur === "map";

  useEffect(() => {
    setMenu(false);
  }, [route.path.join("/")]);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t && /INPUT|TEXTAREA|SELECT/.test(t.tagName);
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "Escape") {
        setSearch(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  useEffect(() => {
    if (!fullBleed) window.scrollTo({ top: 0 });
  }, [route.path.join("/"), fullBleed]);

  return (
    <div className={cn("flex min-h-screen flex-col", fullBleed && "h-[100dvh] overflow-hidden")}>
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-3 sm:px-5">
          <Link to="/" className="flex shrink-0 items-center gap-2 font-bold text-white">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 text-sm">台</span>
            <span className="hidden sm:inline">台海态势 · 两岸专题</span>
          </Link>
          <nav className="hidden flex-1 items-center gap-0.5 overflow-x-auto lg:flex" aria-label="主导航">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={cn("whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition", cur === n.match ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-900 hover:text-slate-100")}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button onClick={() => setSearch(true)} className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-400 hover:border-slate-500 hover:text-slate-200" aria-label="搜索">
              <span>🔍</span>
              <span className="hidden sm:inline">搜索</span>
              <kbd className="hidden rounded bg-slate-800 px-1.5 text-[10px] text-slate-400 md:inline">/</kbd>
            </button>
            <button onClick={() => setMenu((m) => !m)} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-200 lg:hidden" aria-expanded={menu} aria-label="菜单">
              {menu ? "✕" : "☰"}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="grid grid-cols-2 gap-1 border-t border-slate-800 bg-slate-950 p-3 sm:grid-cols-3 lg:hidden" aria-label="移动导航">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={cn("flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm", cur === n.match ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-900")}>
                <span aria-hidden>{n.icon}</span>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className={cn("flex-1", fullBleed ? "relative min-h-0" : "mx-auto w-full max-w-[1400px] px-3 py-6 sm:px-5 sm:py-8")}>{children}</main>

      {!fullBleed && (
        <footer className="border-t border-slate-800 px-4 py-8 text-center text-xs leading-relaxed text-slate-500">
          <p>本站仅整理<strong className="text-slate-300">公开可获取</strong>信息，用于信息可视化与研究性展示，不代表任何官方立场；数据可能滞后或有误，请以权威来源为准。</p>
          <p className="mt-1">
            数据核对至 {DATA_AS_OF} · 图片均来自 Wikimedia Commons 并保留署名 ·{" "}
            <Link to="/data?tab=sources" className="underline">来源与署名</Link>
          </p>
        </footer>
      )}
      {search && <SearchPalette onClose={() => setSearch(false)} />}
    </div>
  );
}

function SearchPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const custom = useCustom();
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);

  const items = useMemo(() => {
    const out: { kind: string; label: string; sub?: string; to: string }[] = [];
    mergedSites(custom).forEach((s) => out.push({ kind: "点位", label: s.name, sub: `${s.region ?? ""} · ${s.nameEn ?? ""}`, to: `/sites/${s.slug}` }));
    EQUIPMENT.forEach((e) => out.push({ kind: "装备", label: e.name, sub: `${e.category} · ${e.nameEn ?? ""}`, to: `/equipment/${e.slug}` }));
    [...PLA_ARMS, ...TW_ARMS].forEach((a) => out.push({ kind: "单兵武器", label: a.name, sub: `${a.side === "PLA" ? "解放军" : "台方"} · ${a.level} · ${a.cat}`, to: `/arms?tab=catalog&q=${encodeURIComponent(a.name.split(/[ /（(·]/)[0])}` }));
    INVENTORY.forEach((i) => out.push({ kind: "保有量", label: i.name, sub: `${i.branch} · ${i.qtyText}`, to: `/inventory?tab=list&id=${i.id}` }));
    AL_SYSTEMS.forEach((a) => out.push({ kind: "抗登陆", label: a.name, sub: `${a.cat} · ${a.status}`, to: `/antilanding?tab=weapons&sys=${a.id}` }));
    KIT.forEach((k) => out.push({ kind: "城战装备", label: k.name, sub: `${k.group} · ${k.qtyText}`, to: `/citykit?tab=${encodeURIComponent(k.group)}&id=${k.id}` }));
    UB_WEAPONS.forEach((w) => out.push({ kind: "城镇防御", label: w.name, sub: `${w.cat} · ${w.status}`, to: `/urban?tab=weapons&id=${w.id}` }));
    UB_TACTICS.forEach((t) => out.push({ kind: "巷战战术", label: t.name, sub: "滩头稳固后", to: "/urban?tab=tactics" }));
    UB_CIVIL.forEach((c) => out.push({ kind: "平民影响", label: c.name, sub: "滩头稳固后", to: "/urban?tab=civil" }));
    LOCAL_VIDEOS.forEach((v) => out.push({ kind: "视频", label: v.title, sub: "抗登陆视频库 · 可离线", to: "/avideo?tab=videos" }));
    VIDEO_LINKS.forEach((l) => out.push({ kind: "视频链接", label: l.title, sub: `${l.outlet} · ${l.date}`, to: "/avideo?tab=links" }));
    GUIDES.forEach((g) => out.push({ kind: "观看指引", label: g.why.slice(0, 40), sub: "抗登陆视频库", to: "/avideo?tab=guides" }));
    UNITS.forEach((u) => out.push({ kind: "部队", label: u.name, sub: u.nameEn, to: `/sites/${u.site}` }));
    mergedEvents(custom).forEach((e) => out.push({ kind: "事件", label: e.title, sub: e.date, to: `/timeline?q=${encodeURIComponent(e.title.slice(0, 12))}` }));
    return out;
  }, [custom]);

  const res = useMemo(() => {
    const k = q.trim().toLowerCase();
    if (!k) return items.filter((i) => i.kind !== "事件").slice(0, 8);
    return items.filter((i) => (i.label + " " + (i.sub ?? "")).toLowerCase().includes(k)).slice(0, 30);
  }, [q, items]);

  useEffect(() => setIdx(0), [q]);

  function pick(i: number) {
    const r = res[i];
    if (r) {
      go(r.to);
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 p-3 pt-[10vh]" onClick={onClose} role="dialog" aria-modal aria-label="全站搜索">
      <div className="w-full max-w-xl overflow-hidden rounded-xl border border-slate-700 bg-slate-950 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <input
          ref={ref}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") (e.preventDefault(), setIdx((i) => Math.min(res.length - 1, i + 1)));
            if (e.key === "ArrowUp") (e.preventDefault(), setIdx((i) => Math.max(0, i - 1)));
            if (e.key === "Enter") pick(idx);
          }}
          placeholder="搜索基地、装备、部队、事件…（F-16V、嘉手纳、正义使命）"
          className="w-full border-b border-slate-800 bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-slate-500"
        />
        <ul className="max-h-[55vh] overflow-y-auto p-1">
          {res.length === 0 && <li className="px-4 py-6 text-center text-sm text-slate-500">没有结果</li>}
          {res.map((r, i) => (
            <li key={r.kind + r.to + r.label}>
              <button onMouseEnter={() => setIdx(i)} onClick={() => pick(i)} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left", i === idx ? "bg-slate-800" : "")}>
                <span className="min-w-10 shrink-0 whitespace-nowrap rounded bg-slate-800 px-1.5 py-0.5 text-center text-[10px] text-slate-300">{r.kind}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-slate-100">{r.label}</span>
                  {r.sub && <span className="block truncate text-xs text-slate-500">{r.sub}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-slate-800 px-3 py-1.5 text-[11px] text-slate-500">
          <span>↑↓ 选择 · Enter 打开 · Esc 关闭</span>
          <span>{items.length} 条可检索</span>
        </div>
      </div>
    </div>
  );
}
