import { useMemo, useState } from "react";
import { ARM_CATS, ARM_LEVELS, ARM_LEVEL_DESC, TW_ARMS, type Arm, type ArmSide } from "../data/arms";
import { PLA_ARMS } from "../data/armsPla";
import { ARMS_AS_OF, ARMS_SOURCES, ARMS_VIEW, ARMS_VOICES, COMPARE, PLA_GOALS, TARGET_MATRIX, TOE, TW_GOALS } from "../data/armsMisc";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle, Source } from "../components/ui";
import { getImg } from "../lib/images";
import Squad from "./Squad";
import { RangeMini } from "../components/RangeViz";
import { rangesFor } from "../data/ranges";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "catalog", label: "武器图鉴" },
  { k: "toe", label: "班·排·连·营配置" },
  { k: "compare", label: "单兵装具对照" },
  { k: "targets", label: "目标类型对照" },
  { k: "goals", label: "采购与列装目标" },
  { k: "squad", label: "新时代小班组" },
  { k: "voice", label: "中国政府表态" },
  { k: "sources", label: "来源与边界" },
] as const;

const ALL: Arm[] = [...PLA_ARMS, ...TW_ARMS];
const SIDE_LABEL: Record<ArmSide, string> = { PLA: "解放军", TW: "台方" };
const SIDE_COLOR: Record<ArmSide, string> = { PLA: "#ef4444", TW: "#38bdf8" };

/** 非本方实物照片需要如实说明 */
const IMG_NOTE: Record<string, string> = {
  "arms-tow": "美军使用同型装备的照片，仅作外形参考",
  "arms-m72": "越南战争时期美军照片，仅作外形参考",
  "arms-at4": "格鲁吉亚军队使用 AT4 的训练照片，仅作外形参考",
  "arms-mk19": "美军同型装备照片，仅作外形参考",
  "arms-m2": "美军同型装备照片，仅作外形参考",
  "arms-mortar": "美军 60/81 mm 级迫击炮训练照片，仅作外形参考",
  "arms-switchblade": "美军使用的 Switchblade 300，仅作外形参考",
  "arms-m249": "美军 M249，台方另有同级自产 T75",
  "javelin": "美军使用 Javelin 的照片",
  "stinger": "美军发射 FIM-92 的照片",
  "arms-fn6": "孟加拉国军队装备的 QW-2 出口型，仅作外形参考",
  "arms-qbu88": "QBU-88 狙击步枪",
  "arms-tw-hmmwv": "台军悍马 M1045（TOW 型）车顶，示意",
  "arms-tw-soldier": "台军步兵（后备/训练照片，装备较旧）",
};

function Spec({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/40 text-[13px]">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[7rem_1fr] gap-2 px-3 py-1.5 sm:grid-cols-[9rem_1fr]">
          <dt className="text-slate-500">{k}</dt>
          <dd className="leading-snug text-slate-200">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function ArmCard({ a, open, onToggle }: { a: Arm; open: boolean; onToggle: () => void }) {
  const hasImg = !!getImg(a.img);
  return (
    <Card className={cn("flex flex-col gap-3 p-0", open && "sm:col-span-2 xl:col-span-3")}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full flex-col gap-2 p-4 text-left">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip color={SIDE_COLOR[a.side]}>{SIDE_LABEL[a.side]}</Chip>
          <Chip color="#a78bfa">{a.level}</Chip>
          <Chip>{a.cat}</Chip>
          <ConfBadge c={a.conf} />
        </div>
        <h3 className="text-[15px] font-semibold leading-snug text-white">{a.name}</h3>
        {!open && <p className="line-clamp-2 text-[12.5px] leading-relaxed text-slate-400">{a.specs[0][0]}：{a.specs[0][1]}</p>}
        {!open && (
          <p className="text-[12px] text-slate-500">
            目标：<span className="text-slate-300">{a.targets}</span>
          </p>
        )}
        <span className="text-[11px] text-sky-400">{open ? "收起 ▲" : "展开性能与目标 ▼"}</span>
      </button>
      {open && (
        <div className={cn("grid gap-4 px-4 pb-4", hasImg && "md:grid-cols-[1fr_16rem]")}>
          <div className="space-y-3">
            <Spec rows={a.specs} />
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-800 p-3 text-[13px]">
                <div className="mb-1 text-[11px] text-slate-500">设计面对的目标类别</div>
                <p className="leading-relaxed text-slate-200">{a.targets}</p>
              </div>
              <div className="rounded-lg border border-slate-800 p-3 text-[13px]">
                <div className="mb-1 text-[11px] text-slate-500">配发层级 / 采购与列装目标</div>
                <p className="leading-relaxed text-slate-200">{a.goal}</p>
              </div>
            </div>
            {a.note && <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-[12.5px] leading-relaxed text-amber-200">说明：{a.note}</p>}
            <RangeMini items={rangesFor(a.name)} />
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span>原产/研制：{a.origin}</span>
              <span>来源：{a.src}</span>
              <Source url={a.url} />
            </div>
          </div>
          {hasImg && <Photo k={a.img} alt={a.name} note={IMG_NOTE[a.img!]} ratio="aspect-[4/3]" />}
        </div>
      )}
    </Card>
  );
}

function Overview({ go }: { go: (t: string) => void }) {
  const stats = [
    { k: "收录武器", v: String(ALL.length), n: `解放军 ${PLA_ARMS.length} 项 · 台方 ${TW_ARMS.length} 项，覆盖单兵到旅` },
    { k: "台方无人机目标", v: "≈48,750 架", n: "2026–2027 年商规军用无人机；A 型 FPV 34,000 架" },
    { k: "台方反坦克导弹新案", v: "2,595 枚", n: "标枪 1,050 + TOW-2B 1,545（2025-12 DSCA）" },
    { k: "解放军班级反装甲", v: "PF-98A", n: "120 mm 可复用火箭筒进入步兵班，约 800 m" },
    { k: "轻型合成营", v: "750–850 人", n: "3 摩步连 + 突击炮连 + 火力连 + 支援保障" },
    { k: "摩步连", v: "≈134 人", n: "3 排 + 火力排；排 29 人、班 9 人" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.k} className="p-3">
            <div className="text-[11px] text-slate-500">{s.k}</div>
            <div className="mt-0.5 text-xl font-bold text-white">{s.v}</div>
            <p className="mt-1 text-[12px] leading-snug text-slate-400">{s.n}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>中国政府视角下的四点归纳</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {ARMS_VIEW.map((v) => (
          <Card key={v.title}>
            <h3 className="font-semibold text-white">{v.title}</h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-300">{v.body}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>从单兵到旅：六级火力阶梯</SectionTitle>
      <div className="space-y-2">
        {ARM_LEVELS.map((lv) => {
          const p = PLA_ARMS.filter((a) => a.level === lv).length;
          const t = TW_ARMS.filter((a) => a.level === lv).length;
          return (
            <Card key={lv} className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="w-24 shrink-0 text-lg font-bold text-white">{lv}</div>
              <p className="flex-1 text-[13px] leading-relaxed text-slate-400">{ARM_LEVEL_DESC[lv]}</p>
              <div className="flex shrink-0 gap-2 text-xs">
                <Chip color={SIDE_COLOR.PLA}>解放军 {p}</Chip>
                <Chip color={SIDE_COLOR.TW}>台方 {t}</Chip>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2 pt-2">
        {TABS.slice(1, -1).map((t) => (
          <button key={t.k} onClick={() => go(t.k)} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-200 hover:border-sky-500">
            {t.label} →
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Photo k="arms-qbz191" alt="QBZ-191 自动步枪" ratio="aspect-[4/3]" />
        <Photo k="arms-hj12" alt="红箭-12" ratio="aspect-[4/3]" />
        <Photo k="arms-tw-soldier" alt="台军步兵" note={IMG_NOTE["arms-tw-soldier"]} ratio="aspect-[4/3]" />
      </div>
    </div>
  );
}

function Catalog() {
  const { query } = useRoute();
  const [side, setSide] = useState(query.get("side") ?? "");
  const [level, setLevel] = useState(query.get("level") ?? "");
  const [cat, setCat] = useState(query.get("cat") ?? "");
  const [q, setQ] = useState(query.get("q") ?? "");
  const [open, setOpen] = useState<string | null>(null);
  const sync = (s: string, l: string, c: string, k: string) => {
    setSide(s);
    setLevel(l);
    setCat(c);
    setQ(k);
    replaceQuery("/arms", { tab: "catalog", side: s || undefined, level: l || undefined, cat: c || undefined, q: k || undefined });
  };
  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return ALL.filter(
      (a) =>
        (!side || a.side === side) &&
        (!level || a.level === level) &&
        (!cat || a.cat === cat) &&
        (!kw || [a.name, a.cat, a.targets, a.goal, a.note ?? "", ...a.specs.flat()].join(" ").toLowerCase().includes(kw)),
    ).sort((x, y) => ARM_LEVELS.indexOf(x.level) - ARM_LEVELS.indexOf(y.level));
  }, [side, level, cat, q]);

  return (
    <div>
      <div className="sticky top-14 z-30 -mx-3 space-y-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:-mx-5 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <input value={q} onChange={(e) => sync(side, level, cat, e.target.value)} placeholder="搜索：标枪、HJ-12、无人机、反坦克…" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 sm:w-72" aria-label="搜索武器" />
          <FilterPill active={!side} onClick={() => sync("", level, cat, q)}>双方</FilterPill>
          <FilterPill active={side === "PLA"} color={SIDE_COLOR.PLA} onClick={() => sync("PLA", level, cat, q)}>解放军</FilterPill>
          <FilterPill active={side === "TW"} color={SIDE_COLOR.TW} onClick={() => sync("TW", level, cat, q)}>台方</FilterPill>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <FilterPill active={!level} onClick={() => sync(side, "", cat, q)}>全部层级</FilterPill>
          {ARM_LEVELS.map((l) => (
            <FilterPill key={l} active={level === l} color="#a78bfa" onClick={() => sync(side, l, cat, q)}>{l}</FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <FilterPill active={!cat} onClick={() => sync(side, level, "", q)}>全部类别</FilterPill>
          {ARM_CATS.map((c) => (
            <FilterPill key={c} active={cat === c} color="#34d399" onClick={() => sync(side, level, c, q)}>{c}</FilterPill>
          ))}
        </div>
      </div>
      <p className="my-3 text-xs text-slate-500">共 {list.length} 项 · 点击卡片展开性能数据、目标与采购/列装目标</p>
      {list.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500">没有符合条件的武器。</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((a) => (
            <ArmCard key={a.id} a={a} open={open === a.id} onToggle={() => setOpen(open === a.id ? null : a.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

function Toe() {
  return (
    <div className="space-y-4">
      <Card className="text-[13px] leading-relaxed text-slate-300">
        解放军不公布编制装备表；下表「解放军」栏为 The PLA Brief（轻型合成营）、China Defense Blog（步兵班 2025）等外界分析，各旅差异很大。
        台方也未公布完整的班排连编装表，「台方」栏是按公开采购与报道整理的<b className="text-white">配发层级</b>，不是官方编成。
      </Card>
      {TOE.map((r) => (
        <Card key={r.level} className="p-0">
          <div className="flex flex-wrap items-baseline gap-3 border-b border-slate-800 px-4 py-2.5">
            <h3 className="text-lg font-bold text-white">{r.level}</h3>
            <span className="text-xs text-slate-400">{r.size}</span>
          </div>
          <div className="grid divide-y divide-slate-800 md:grid-cols-2 md:divide-x md:divide-y-0">
            {[{ s: "PLA" as ArmSide, rows: r.pla }, { s: "TW" as ArmSide, rows: r.tw }].map((col) => (
              <div key={col.s} className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Chip color={SIDE_COLOR[col.s]}>{SIDE_LABEL[col.s]}</Chip>
                </div>
                <ul className="space-y-1.5 text-[13px] leading-relaxed text-slate-300">
                  {col.rows.map((x, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: SIDE_COLOR[col.s] }} />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

function CompareTable({ rows, cols }: { rows: { a: string; pla: string; tw: string }[]; cols: [string, string, string] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full min-w-[640px] text-left text-[13px]">
        <thead className="bg-slate-900 text-xs text-slate-400">
          <tr>
            <th className="w-32 px-3 py-2">{cols[0]}</th>
            <th className="px-3 py-2 text-red-300">{cols[1]}</th>
            <th className="px-3 py-2 text-sky-300">{cols[2]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {rows.map((r) => (
            <tr key={r.a} className="align-top hover:bg-slate-900/50">
              <th className="px-3 py-2 font-medium text-white">{r.a}</th>
              <td className="px-3 py-2 leading-relaxed text-slate-300">{r.pla}</td>
              <td className="px-3 py-2 leading-relaxed text-slate-300">{r.tw}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Goals() {
  return (
    <div className="space-y-6">
      <SectionTitle>台方：采购数量与目标</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {TW_GOALS.map((g) => (
          <Card key={g.item}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-white">{g.item}</h3>
              <ConfBadge c={g.conf} />
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-200">目标：{g.target}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">进度：{g.status}</p>
            <div className="mt-1.5 text-xs text-slate-500">
              {g.src} · <Source url={g.url} />
            </div>
          </Card>
        ))}
      </div>
      <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-[12.5px] leading-relaxed text-amber-200">
        提示：DSCA 通知的金额是上限，最终合同常小于此数；台方 2026-05 立法机构通过的 7,800 亿新台币特别条例，第一阶段上限 3,000 亿对应 2025-12 军售，并删除了国造无人机等经费，约 4,700 亿（本站既有条目）。因此上列数字属于「申请/规划目标」，不等于实际到位。
      </p>
      <SectionTitle>解放军：列装与改革进度（外界观察）</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {PLA_GOALS.map((g) => (
          <Card key={g.item}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-white">{g.item}</h3>
              <ConfBadge c={g.conf} />
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{g.status}</p>
            <div className="mt-1.5 text-xs text-slate-500">
              {g.src} · <Source url={g.url} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Voice() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">以下为中国政府部门（外交部、国务院台办、国防部）涉及对台军售与「武装台湾」的发言摘录，保留原文用词，并附来源链接。</p>
      {ARMS_VOICES.map((v) => (
        <Card key={v.date + v.who}>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <time className="font-mono text-slate-400">{v.date}</time>
            <Chip color="#ef4444">{v.who}</Chip>
          </div>
          <blockquote className="mt-2 border-l-2 border-red-500/60 pl-3 text-[14px] leading-relaxed text-slate-200">{v.text}</blockquote>
          <div className="mt-2 text-xs text-slate-500">
            {v.src} · <Source url={v.url} />
          </div>
        </Card>
      ))}
      <p className="text-xs text-slate-500">
        更多发言与解放军东部战区的表态见 <Link to="/pla?tab=voice" className="text-sky-400 underline">解放军东部战区 · 中国政府表态</Link>。
      </p>
    </div>
  );
}

function Sources() {
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="font-semibold text-white">数据核对至 {ARMS_AS_OF}</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          <li>全部为公开信息整理；每个条目标「官方/多源确认 · 媒体报道 · 待核实」。</li>
          <li>性能数据中「约」「级」代表同类型参考或各来源不一致；红隼二代等参数冲突处已并列写明。</li>
          <li>不含坐标、驻地、作战细节或任何位置信息；「目标」仅指武器设计面对的目标类别。</li>
          <li>图片来自 Wikimedia Commons，署名见「数据中心 → 来源与署名」；部分照片是同型装备的外军使用照，已在图注说明。</li>
          <li>解放军装备数据多来自外界分析，不代表官方；国防部对装备部署「事关军事秘密」不予公布。</li>
        </ul>
      </Card>
      <div className="grid gap-2 md:grid-cols-2">
        {ARMS_SOURCES.map((s) => (
          <Card key={s.url} className="p-3">
            <div className="text-sm font-medium text-white">{s.name}</div>
            <p className="mt-0.5 text-xs text-slate-400">{s.note}</p>
            <Source url={s.url} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function Arms() {
  const { query } = useRoute();
  const [tab, setTab] = useState<string>(query.get("tab") ?? "overview");
  const go = (t: string) => {
    setTab(t);
    replaceQuery("/arms", { tab: t === "overview" ? undefined : t });
  };
  return (
    <div>
      <PageHeader
        title="单兵与分队武器 · 班排连营"
        sub="从中国政府视角，对照解放军与台方从单兵防护、步枪、单兵反坦克/防空、班级小型无人机，到连营重火力、旅级远程火力的配置、性能数据与目标。"
      />
      <div role="tablist" className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-800 pb-px">
        {TABS.map((t) => (
          <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => go(t.k)} className={cn("whitespace-nowrap rounded-t-lg px-3 py-2 text-sm transition", tab === t.k ? "bg-slate-800 font-medium text-white" : "text-slate-400 hover:text-slate-100")}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview go={go} />}
      {tab === "catalog" && <Catalog />}
      {tab === "toe" && <Toe />}
      {tab === "compare" && <CompareTable cols={["项目", "解放军", "台方"]} rows={COMPARE.map((c) => ({ a: c.item, pla: c.pla, tw: c.tw }))} />}
      {tab === "targets" && (
        <div className="space-y-3">
          <p className="text-[13px] text-slate-400">「目标」只列武器设计面对的目标类别，以及双方各自对应的手段，不涉及任何具体位置或行动。</p>
          <CompareTable cols={["目标类别", "解放军对应手段", "台方对应手段"]} rows={TARGET_MATRIX.map((c) => ({ a: c.target, pla: c.pla, tw: c.tw }))} />
        </div>
      )}
      {tab === "goals" && <Goals />}
      {tab === "squad" && <Squad />}
      {tab === "voice" && <Voice />}
      {tab === "sources" && <Sources />}
    </div>
  );
}
