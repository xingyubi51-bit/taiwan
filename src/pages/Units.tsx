import { useMemo, useState } from "react";
import { OOB, type OobSide, type OobUnit } from "../data/oob";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const SIDE: Record<OobSide, { label: string; color: string }> = {
  TW: { label: "台军", color: "#22c55e" },
  JP: { label: "日本自卫队", color: "#f43f5e" },
  US: { label: "美军（驻日/西太）", color: "#3b82f6" },
};

export default function Units() {
  const { query } = useRoute();
  const [side, setSide] = useState<string>(query.get("side") ?? "");
  const [branch, setBranch] = useState<string>(query.get("branch") ?? "");
  const [q, setQ] = useState<string>(query.get("q") ?? "");
  const [open, setOpen] = useState<string | null>(null);

  const set = (s: string, b: string, qq: string) => {
    setSide(s);
    setBranch(b);
    setQ(qq);
    replaceQuery("/units", { side: s || undefined, branch: b || undefined, q: qq || undefined });
  };

  const branches = useMemo(() => Array.from(new Set(OOB.filter((u) => !side || u.side === side).map((u) => u.branch))), [side]);
  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return OOB.filter((u) => (!side || u.side === side) && (!branch || u.branch === branch) && (!kw || [u.name, u.num, u.alias, u.base, u.equip, u.role, u.note].filter(Boolean).join(" ").toLowerCase().includes(kw)));
  }, [side, branch, q]);

  const name = (id?: string) => (id ? OOB.find((o) => o.id === id)?.name : undefined);
  const counts = { TW: OOB.filter((u) => u.side === "TW").length, JP: OOB.filter((u) => u.side === "JP").length, US: OOB.filter((u) => u.side === "US").length };

  return (
    <div>
      <PageHeader
        title="部队番号库"
        sub="台军（陆军军团/防卫指挥部/后备旅、海军舰队/大队、空军联队/大队、陆战队旅）、日本自卫队（陆自南西部队、空自南西航空方面队、海自航空群与护卫队群）、美军驻日/西太主要单位的公开番号、驻地、装备与最新改编。"
        right={<Link to="/sim" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">在地图上动画演示 →</Link>}
      />

      <Card className="mb-4 border-amber-900/50 bg-amber-950/10 text-[13px] leading-relaxed text-slate-300">
        <b className="text-amber-300">口径说明：</b>
        数据仅来自台方军种官网/记者会、日本防卫省与各幕僚监部公开页面、日美台媒体与维基类公开资料。台军 2019 年以来多次改编（后备旅整编、2026-07-01 新设「滨海作战指挥部」等），日方 2026–2027 年也有第15旅团师团化等改编，
        不同来源之间存在时间差；「可信度」标签区分「官方/多源确认」「媒体报道」「待核实」。驻地为县市/基地级近似，不含任何非公开信息。
      </Card>

      <div className="sticky top-14 z-20 -mx-3 mb-4 space-y-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <FilterPill active={!side} onClick={() => set("", "", q)}>全部 {OOB.length}</FilterPill>
          {(Object.keys(SIDE) as OobSide[]).map((s) => (
            <FilterPill key={s} active={side === s} color={SIDE[s].color} onClick={() => set(s, "", q)}>
              {SIDE[s].label} {counts[s]}
            </FilterPill>
          ))}
          <input value={q} onChange={(e) => set(side, branch, e.target.value)} placeholder="搜索番号 / 名称 / 驻地 / 装备，如「443」「那霸」「F-16V」" className="ml-auto min-w-[200px] flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none sm:max-w-sm" aria-label="搜索部队" />
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterPill active={!branch} onClick={() => set(side, "", q)}>所有军种</FilterPill>
          {branches.map((b) => (
            <FilterPill key={b} active={branch === b} onClick={() => set(side, b, q)}>
              {b}
            </FilterPill>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2 font-medium">番号</th>
              <th className="px-3 py-2 font-medium">名称</th>
              <th className="px-3 py-2 font-medium">层级</th>
              <th className="px-3 py-2 font-medium">驻地</th>
              <th className="px-3 py-2 font-medium">主要装备</th>
              <th className="px-3 py-2 font-medium">可信度</th>
            </tr>
          </thead>
          <tbody>
            {list.map((u: OobUnit) => {
              const isOpen = open === u.id;
              return (
                <FragmentRow key={u.id} u={u} isOpen={isOpen} toggle={() => setOpen(isOpen ? null : u.id)} parentName={name(u.parent)} />
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="py-10 text-center text-sm text-slate-500">没有符合条件的部队。</p>}
      </div>
      <p className="mt-3 text-xs text-slate-500">共 {list.length} 条。点击行展开：任务、改编说明、来源与相关照片。</p>
    </div>
  );
}

function FragmentRow({ u, isOpen, toggle, parentName }: { u: OobUnit; isOpen: boolean; toggle: () => void; parentName?: string }) {
  const c = SIDE[u.side].color;
  return (
    <>
      <tr onClick={toggle} className={cn("cursor-pointer border-t border-slate-800 transition hover:bg-slate-900/70", isOpen && "bg-slate-900/70")} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && toggle()} aria-expanded={isOpen}>
        <td className="px-3 py-2.5 align-top">
          <span className="inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-semibold" style={{ borderColor: c + "99", color: c, background: c + "14" }}>
            {u.num ?? "—"}
          </span>
        </td>
        <td className="px-3 py-2.5 align-top">
          <div className="font-medium text-slate-100">{u.name}</div>
          <div className="mt-0.5 flex flex-wrap gap-1.5 text-[11px] text-slate-500">
            <span>{u.branch}</span>
            {u.alias && <span>· {u.alias}</span>}
            {parentName && <span>· 隶属：{parentName}</span>}
          </div>
        </td>
        <td className="px-3 py-2.5 align-top text-slate-300">{u.echelon}</td>
        <td className="px-3 py-2.5 align-top text-slate-300">{u.base}</td>
        <td className="px-3 py-2.5 align-top text-[13px] text-slate-400">{u.equip ?? "—"}</td>
        <td className="px-3 py-2.5 align-top"><ConfBadge c={u.conf} /></td>
      </tr>
      {isOpen && (
        <tr className="border-t border-slate-800 bg-slate-900/40">
          <td colSpan={6} className="px-4 py-4">
            <div className="grid gap-4 md:grid-cols-[1fr_260px]">
              <div className="space-y-2 text-[13px] leading-relaxed text-slate-300">
                <div><span className="text-slate-500">任务：</span>{u.role}</div>
                {u.note && <div><span className="text-slate-500">说明：</span>{u.note}</div>}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <Chip>截至 {u.asOf}</Chip>
                  <Chip>来源：{u.src}</Chip>
                  <Source url={u.url} label="查看来源" />
                  {u.lat && <Link to={`/sim`} className="text-sky-400 underline">在推演地图中查看 →</Link>}
                </div>
              </div>
              {u.img && <Photo k={u.img} alt={u.name} ratio="aspect-[16/10]" />}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
