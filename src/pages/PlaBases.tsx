import { useMemo, useState } from "react";
import { AIRFIELD_ROSTER, PLA_BASES, PLA_BASE_KINDS, weaponIndex, type BaseKind, type PlaBase } from "../data/plaBases";
import { Card, Chip, ConfBadge, FilterPill, Photo, SectionTitle, Source } from "../components/ui";
import { cn } from "../utils/cn";

const KIND_COLOR: Record<BaseKind, string> = {
  空军机场: "#a78bfa",
  火箭军旅: "#f43f5e",
  "海军基地·港口": "#38bdf8",
  "陆军驻地·训练": "#22c55e",
  海警: "#fb923c",
  无人与保障: "#f59e0b",
};

const PROV_ORDER = ["江苏", "上海", "浙江", "安徽", "福建", "江西", "广东"];
const provList = (b: PlaBase) => b.prov.split(/[ /]+/).filter(Boolean);

function Block({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] font-medium text-slate-500">{k}</div>
      <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">{children}</p>
    </div>
  );
}

export default function PlaBases({ initialQ = "" }: { initialQ?: string }) {
  const [kind, setKind] = useState<string>("");
  const [prov, setProv] = useState<string>("");
  const [q, setQ] = useState(initialQ);
  const [open, setOpen] = useState<string | null>(null);
  const [onlyConf, setOnlyConf] = useState(false);

  const idx = useMemo(() => weaponIndex(), []);
  const tags = idx.filter((t) => t.ids.length >= 2 || /歼-20|东风-26|东风-17|055|075|PCL-191/.test(t.tag)).slice(0, 30);

  const matrix = useMemo(() => {
    const m: Record<string, Record<string, number>> = {};
    PLA_BASES.forEach((b) => {
      provList(b).forEach((p) => {
        m[p] ??= {};
        m[p][b.kind] = (m[p][b.kind] ?? 0) + 1;
      });
    });
    return m;
  }, []);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return PLA_BASES.filter((b) => {
      if (kind && b.kind !== kind) return false;
      if (prov && !provList(b).includes(prov)) return false;
      if (onlyConf && b.conf === "unverified") return false;
      if (!kw) return true;
      return [b.name, b.prov, b.city, b.parent, b.units.join(" "), b.weapons.join(" "), b.weaponNote, b.role, b.deploy, b.change].join(" ").toLowerCase().includes(kw);
    });
  }, [kind, prov, q, onlyConf]);

  const counts = (k: BaseKind) => PLA_BASES.filter((b) => b.kind === k).length;

  return (
    <div>
      <Card className="mb-4 border-sky-900/50 bg-sky-950/10 text-[13px] leading-relaxed text-slate-300">
        <b className="text-sky-300">第七批 · 基地与武器部署：</b>
        共 {PLA_BASES.length} 处基地 / 机场 / 港口 / 驻地（空军 {counts("空军机场")}、火箭军 {counts("火箭军旅")}、海军 {counts("海军基地·港口")}、陆军 {counts("陆军驻地·训练")}、海警 {counts("海警")}、无人与保障 {counts("无人与保障")}），另附东部战区空军场站名录。
        每条列出驻扎部队、武器、任务、公开可见的部署与设施、近十年变化与来源。国防部 2020-10 答问称装备具体部署地点「事关军事秘密」；
        本页是公开资料的整理，<b className="text-amber-300">不是官方清单</b>，只到县市级，不含坐标与部队代号；来源冲突处并列标「待核实」。
      </Card>

      <SectionTitle>按武器查基地</SectionTitle>
      <div className="mb-2 flex flex-wrap gap-2">
        {tags.map((t) => (
          <button
            key={t.tag}
            type="button"
            onClick={() => setQ(q === t.tag ? "" : t.tag)}
            className={cn("rounded-full border px-2.5 py-1 text-xs transition", q === t.tag ? "border-sky-400 bg-sky-500/20 text-white" : "border-slate-700 text-slate-300 hover:border-slate-500")}
          >
            {t.tag} <span className="text-slate-500">{t.ids.length}</span>
          </button>
        ))}
      </div>

      <SectionTitle>省份 × 类型</SectionTitle>
      <div className="mb-4 overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[560px] border-collapse text-center text-sm">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2 text-left font-medium">省份</th>
              {PLA_BASE_KINDS.map((k) => (
                <th key={k} className="px-3 py-2 font-medium" style={{ color: KIND_COLOR[k] }}>{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROV_ORDER.filter((p) => matrix[p]).map((p) => (
              <tr key={p} className="border-t border-slate-800">
                <td className="px-3 py-1.5 text-left">
                  <button className={cn("hover:text-sky-300", prov === p ? "font-semibold text-sky-300" : "text-slate-200")} onClick={() => setProv(prov === p ? "" : p)}>{p}</button>
                </td>
                {PLA_BASE_KINDS.map((k) => {
                  const n = matrix[p][k] ?? 0;
                  return (
                    <td key={k} className="px-3 py-1.5">
                      {n ? (
                        <button onClick={() => { setProv(p); setKind(k); }} className="inline-block min-w-7 rounded px-1.5 py-0.5 text-xs font-semibold text-white" style={{ background: KIND_COLOR[k] + Math.min(40 + n * 25, 200).toString(16).padStart(2, "0") }}>
                          {n}
                        </button>
                      ) : (
                        <span className="text-slate-700">·</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-3 space-y-2 rounded-xl border border-slate-800 bg-slate-950/95 px-3 py-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <FilterPill active={!kind} onClick={() => setKind("")}>全部 {PLA_BASES.length}</FilterPill>
          {PLA_BASE_KINDS.map((k) => (
            <FilterPill key={k} active={kind === k} color={KIND_COLOR[k]} onClick={() => setKind(kind === k ? "" : k)}>
              {k} {counts(k)}
            </FilterPill>
          ))}
          <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-xs text-slate-400">
            <input type="checkbox" checked={onlyConf} onChange={(e) => setOnlyConf(e.target.checked)} />
            隐藏「待核实」
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索：基地 / 旅 / 武器 / 城市，如「歼-20」「东风-17」「厦门」「无人机」"
            className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-500"
          />
          <select value={prov} onChange={(e) => setProv(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-sm text-slate-200">
            <option value="">全部省份</option>
            {PROV_ORDER.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {(kind || prov || q || onlyConf) && (
            <button className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800" onClick={() => { setKind(""); setProv(""); setQ(""); setOnlyConf(false); }}>
              清除
            </button>
          )}
        </div>
        <div className="text-xs text-slate-500">命中 {list.length} 处；点击卡片展开部署、变化与来源。</div>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {list.map((b) => {
          const isOpen = open === b.id;
          return (
            <Card key={b.id} className={cn("p-0", isOpen && "lg:col-span-2")}>
              <button type="button" onClick={() => setOpen(isOpen ? null : b.id)} className="block w-full p-4 text-left" aria-expanded={isOpen}>
                <div className="flex flex-wrap items-center gap-2">
                  <Chip color={KIND_COLOR[b.kind]}>{b.kind}</Chip>
                  <ConfBadge c={b.conf} />
                  <span className="text-[11px] text-slate-500">{b.prov} · {b.city}</span>
                  <span className="ml-auto text-xs text-slate-500">{isOpen ? "收起 ▲" : "展开 ▼"}</span>
                </div>
                <div className="mt-1.5 text-base font-semibold text-slate-100">{b.name}</div>
                <div className="mt-0.5 text-[12px] text-slate-500">隶属：{b.parent}</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {b.weapons.map((w) => (
                    <Chip key={w} color={KIND_COLOR[b.kind]}>{w}</Chip>
                  ))}
                </div>
                <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-slate-400">{b.role}</p>
              </button>
              {isOpen && (
                <div className="grid gap-4 border-t border-slate-800 p-4 md:grid-cols-[1fr_260px]">
                  <div className="space-y-3">
                    <Block k="驻扎部队">{b.units.join("；")}</Block>
                    <Block k="武器与数量（公开说法）">{b.weaponNote}</Block>
                    <Block k="担负任务">{b.role}</Block>
                    <Block k="部署与设施（公开可见）">{b.deploy}</Block>
                    <Block k="近十年变化">{b.change}</Block>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span>来源：{b.src}</span>
                      <Source url={b.url} label="打开来源" />
                    </div>
                  </div>
                  {b.img && <Photo k={b.img} alt={b.name} ratio="aspect-[4/3]" note={`参考照片：${b.name}（同型号或同类，非该基地实拍）`} />}
                </div>
              )}
            </Card>
          );
        })}
        {!list.length && <Card className="text-sm text-slate-400 lg:col-span-2">没有符合条件的基地。可以清除筛选，或换一个武器关键词。</Card>}
      </div>

      <SectionTitle>东部战区空军场站名录</SectionTitle>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <tbody>
            {AIRFIELD_ROSTER.map((r) => (
              <tr key={r.prov} className="border-t border-slate-800 first:border-t-0 align-top">
                <td className="w-16 px-3 py-2 font-semibold text-slate-200">{r.prov}</td>
                <td className="px-3 py-2 text-[13px] text-slate-300">{r.names}{r.note && <span className="ml-2 text-[11px] text-slate-500">（{r.note}）</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">名录来自中文维基「东部战区空军」导航（2026），只表示该场站被列入东部战区空军或海军航空兵序列，不表示常驻部队、机型或数量；上文已展开的场站才有部队与装备说明。</p>
    </div>
  );
}
