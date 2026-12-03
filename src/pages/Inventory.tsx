import { useMemo, useState } from "react";
import {
  BRANCH_COLOR, HEADLINES, INVENTORY, INV_AS_OF, INV_BRANCHES, INV_BY_ID, INV_NOTES, INV_REGIONS,
  type InvBranch, type InvItem, type InvRegion,
} from "../data/inventory";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle } from "../components/ui";
import { Link, go, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "list", label: "保有量清单" },
  { k: "deploy", label: "部署与所属部队" },
  { k: "pending", label: "在途与订购" },
  { k: "sources", label: "来源与口径" },
] as const;
type Tab = (typeof TABS)[number]["k"];

const REGION_COLOR: Record<InvRegion, string> = {
  北部: "#38bdf8", 中部: "#34d399", 南部: "#fbbf24", 东部: "#a78bfa", 澎湖: "#f472b6", 金马: "#fb923c", "全军/未公布": "#94a3b8",
};

const fmt = (n: number) => n.toLocaleString("en-US");

function BranchChip({ b }: { b: InvBranch }) {
  return <Chip color={BRANCH_COLOR[b]}>{b}</Chip>;
}

function Headline() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {HEADLINES.map((h) => (
        <Link key={h.label} to={h.to ?? "/inventory"} className="block">
          <Card className="h-full p-3 transition hover:border-slate-600">
            <div className="text-xs text-slate-400">{h.label}</div>
            <div className="mt-0.5 text-2xl font-extrabold text-white">{h.value}</div>
            <div className="mt-1 text-[12px] leading-snug text-slate-400">{h.sub}</div>
          </Card>
        </Link>
      ))}
    </div>
  );
}

const BAR_IDS = ["m60a3", "cm11", "m1a2t", "cm32", "idf", "f16v", "m2000", "m109", "t2000", "ah1w", "ah64e", "kunghua", "chengkung", "kangding", "kidd", "patriot", "tk3"];

function Bars({ go }: { go: (id: string) => void }) {
  const rows = BAR_IDS.map((id) => INV_BY_ID[id]).filter((x) => x && x.qty);
  const max = Math.max(...rows.map((r) => r.qty ?? 0));
  return (
    <div className="space-y-1.5">
      {rows.map((r) => (
        <button key={r.id} onClick={() => go(r.id)} className="group grid w-full grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-2 text-left sm:grid-cols-[14rem_1fr_auto]">
          <span className="truncate text-[13px] text-slate-300 group-hover:text-white">{r.name.split("（")[0]}</span>
          <span className="h-3 overflow-hidden rounded bg-slate-800">
            <span className="block h-full rounded" style={{ width: Math.max(2, ((r.qty ?? 0) / max) * 100) + "%", background: BRANCH_COLOR[r.branch] }} />
          </span>
          <span className="w-14 text-right font-mono text-xs text-slate-300">{fmt(r.qty ?? 0)}</span>
        </button>
      ))}
      <p className="pt-1 text-[11px] text-slate-500">条形图仅取各条目的点估计（见清单中的口径说明），防空导弹为「连/营」数，其余为装备数；颜色对应军种。</p>
    </div>
  );
}

function Overview({ setTab, open }: { setTab: (t: Tab) => void; open: (id: string) => void }) {
  const byBranch = INV_BRANCHES.map((b) => ({ b, n: INVENTORY.filter((i) => i.branch === b).length, d: INVENTORY.filter((i) => i.branch === b).reduce((s, i) => s + i.deploy.length, 0) }));
  const pend = INVENTORY.filter((i) => i.pending).length;
  return (
    <div className="space-y-6">
      <Headline />
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <h3 className="mb-3 font-semibold text-white">主要装备保有量对比（点击查看部署）</h3>
          <Bars go={open} />
        </Card>
        <div className="space-y-4">
          <Card>
            <h3 className="mb-2 font-semibold text-white">数据范围</h3>
            <ul className="space-y-1.5 text-[13px] text-slate-300">
              {byBranch.map((x) => (
                <li key={x.b} className="flex items-center justify-between gap-2">
                  <BranchChip b={x.b} />
                  <span>{x.n} 项装备 · {x.d} 条部署记录</span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-2 border-t border-slate-800 pt-1.5">
                <span className="text-slate-400">合计</span>
                <span>{INVENTORY.length} 项 · {pend} 项有在途/订购</span>
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm text-white hover:bg-sky-500" onClick={() => setTab("list")}>查看保有量清单</button>
              <button className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm text-slate-200 hover:border-slate-400" onClick={() => setTab("deploy")}>按地区/部队查看</button>
            </div>
          </Card>
          <Card className="border-amber-500/30 bg-amber-950/10">
            <h3 className="mb-1 font-semibold text-amber-200">怎么读这些数字</h3>
            <p className="text-[13px] leading-relaxed text-slate-300">
              台方对多数装备数量与阵地不公布。本页取 IISS《军事平衡》、维基装备表与 2025–2026 年台方/台媒/美国 DSCA 公布的数字，
              口径冲突时并列原因，并以「官方/多源确认 · 媒体报道 · 待核实」标记。截至 {INV_AS_OF}。
            </p>
          </Card>
        </div>
      </div>
      <SectionTitle>地区分布速览</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {INV_REGIONS.map((r) => {
          const rows = INVENTORY.filter((i) => i.deploy.some((d) => d.region === r));
          return (
            <Card key={r} className="p-3">
              <div className="flex items-center justify-between">
                <Chip color={REGION_COLOR[r]}>{r}</Chip>
                <span className="text-xs text-slate-400">{rows.length} 项装备</span>
              </div>
              <p className="mt-2 line-clamp-3 text-[12px] leading-snug text-slate-400">{rows.slice(0, 8).map((x) => x.name.split(/[（(]/)[0]).join("、")}…</p>
              <Link to={`/inventory?tab=deploy&region=${encodeURIComponent(r)}`} className="mt-2 inline-block text-xs text-sky-400 underline">查看该区域 →</Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function DeployTable({ item }: { item: InvItem }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800">
      <table className="w-full min-w-[640px] text-left text-[12.5px]">
        <thead className="bg-slate-900 text-slate-400">
          <tr>
            <th className="px-2 py-1.5 font-medium">区域</th>
            <th className="px-2 py-1.5 font-medium">位置</th>
            <th className="px-2 py-1.5 font-medium">所属部队</th>
            <th className="px-2 py-1.5 font-medium">上级</th>
            <th className="px-2 py-1.5 font-medium">数量/说明</th>
            <th className="px-2 py-1.5 font-medium">可信度</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/70">
          {item.deploy.map((d, i) => (
            <tr key={i} className="align-top">
              <td className="px-2 py-1.5"><Chip color={REGION_COLOR[d.region]}>{d.region}</Chip></td>
              <td className="px-2 py-1.5 text-slate-200">{d.place}</td>
              <td className="px-2 py-1.5 text-slate-100">
                {d.q ? <Link to={`/units?q=${encodeURIComponent(d.q)}`} className="underline decoration-slate-600 hover:text-sky-300">{d.unit}</Link> : d.unit}
              </td>
              <td className="px-2 py-1.5 text-slate-400">{d.parent ?? "—"}</td>
              <td className="px-2 py-1.5 text-slate-300">
                {d.count && <div className="text-emerald-300/90">{d.count}</div>}
                {d.note && <div className="text-slate-400">{d.note}</div>}
              </td>
              <td className="px-2 py-1.5"><ConfBadge c={d.conf} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ItemCard({ item, open, toggle }: { item: InvItem; open: boolean; toggle: () => void }) {
  return (
    <Card className={cn("p-0 overflow-hidden", open && "border-sky-500/40")}>
      <button type="button" onClick={toggle} aria-expanded={open} className="grid w-full gap-3 p-4 text-left sm:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <BranchChip b={item.branch} />
            <Chip>{item.cat}</Chip>
            <ConfBadge c={item.conf} />
            <span className="text-[11px] text-slate-500">数据 {item.asOf}</span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold leading-snug text-white">{item.name}</h3>
          <p className="text-xs text-slate-500">{item.nameEn} · {item.origin}</p>
          <p className="mt-1.5 text-sm font-medium text-emerald-300">{item.qtyText}</p>
          {item.pending && <p className="mt-1 text-[12.5px] text-amber-300/90">在途/订购：{item.pending}</p>}
          <p className="mt-1.5 text-[12px] text-slate-400">
            部署 {item.deploy.length} 处：{item.deploy.slice(0, 3).map((d) => d.unit.split("·")[0].trim()).join("；")}
            {item.deploy.length > 3 ? " …" : ""}
          </p>
        </div>
        <span className="self-start text-xs text-sky-400">{open ? "收起 ▲" : "展开 ▼"}</span>
      </button>
      {open && (
        <div className="space-y-3 border-t border-slate-800 bg-slate-950/40 p-4">
          <div className={cn("grid gap-4", item.img && "lg:grid-cols-[320px_1fr]")}>
            {item.img && <Photo k={item.img} alt={item.name} note={item.imgNote} ratio="aspect-[4/3]" />}
            <div className="space-y-2 text-[13px] leading-relaxed text-slate-300">
              <p><b className="text-slate-100">数量口径：</b>{item.basis}</p>
              {item.role && <p><b className="text-slate-100">用途：</b>{item.role}</p>}
              {item.note && <p><b className="text-slate-100">备注：</b>{item.note}</p>}
              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-xs">
                {item.src.map(([l, u]) =>
                  u.startsWith("#") ? (
                    <Link key={l} to={u.slice(1)} className="text-sky-400 underline">{l} →</Link>
                  ) : (
                    <a key={l} href={u} target="_blank" rel="noreferrer" className="text-sky-400 underline decoration-sky-900">{l} ↗</a>
                  ),
                )}
              </div>
            </div>
          </div>
          <h4 className="text-sm font-semibold text-slate-100">部署位置与所属部队</h4>
          <DeployTable item={item} />
        </div>
      )}
    </Card>
  );
}

function List({ initial }: { initial: { branch: string; cat: string; q: string; id: string } }) {
  const [branch, setBranch] = useState(initial.branch);
  const [cat, setCat] = useState(initial.cat);
  const [q, setQ] = useState(initial.q);
  const [openId, setOpenId] = useState(initial.id);
  const cats = useMemo(() => Array.from(new Set(INVENTORY.filter((i) => !branch || i.branch === branch).map((i) => i.cat))), [branch]);
  const rows = useMemo(() => {
    const k = q.trim().toLowerCase();
    return INVENTORY.filter((i) => (!branch || i.branch === branch) && (!cat || i.cat === cat) && (!k || [i.name, i.nameEn, i.cat, i.qtyText, i.deploy.map((d) => d.unit + d.place).join(" ")].join(" ").toLowerCase().includes(k)));
  }, [branch, cat, q]);
  const sync = (b: string, c: string, qq: string, id: string) => replaceQuery("/inventory", { tab: "list", branch: b || undefined, cat: c || undefined, q: qq || undefined, id: id || undefined });
  return (
    <div>
      <div className="sticky top-14 z-20 -mx-1 space-y-2 border-b border-slate-800 bg-slate-950/95 px-1 py-2 backdrop-blur">
        <div className="flex flex-wrap items-center gap-1.5">
          <FilterPill active={!branch} onClick={() => { setBranch(""); setCat(""); sync("", "", q, openId); }}>全部军种</FilterPill>
          {INV_BRANCHES.map((b) => (
            <FilterPill key={b} active={branch === b} color={BRANCH_COLOR[b]} onClick={() => { setBranch(b); setCat(""); sync(b, "", q, openId); }}>{b}</FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select value={cat} onChange={(e) => { setCat(e.target.value); sync(branch, e.target.value, q, openId); }} className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-sm text-slate-200" aria-label="按类别筛选">
            <option value="">全部类别</option>
            {cats.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input value={q} onChange={(e) => { setQ(e.target.value); sync(branch, cat, e.target.value, openId); }} placeholder="搜索装备、部队或基地，如 584旅、嘉义、F-16" className="min-w-[14rem] flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500" />
          <span className="text-xs text-slate-400">{rows.length} / {INVENTORY.length} 项</span>
        </div>
      </div>
      <div className="mt-3 space-y-3">
        {rows.map((i) => (
          <ItemCard key={i.id} item={i} open={openId === i.id} toggle={() => { const n = openId === i.id ? "" : i.id; setOpenId(n); sync(branch, cat, q, n); }} />
        ))}
        {!rows.length && <p className="py-10 text-center text-sm text-slate-500">没有符合条件的装备。</p>}
      </div>
    </div>
  );
}

function Deploy({ initialRegion }: { initialRegion: string }) {
  const [mode, setMode] = useState<"region" | "unit">("region");
  const [region, setRegion] = useState<string>(initialRegion);
  const [q, setQ] = useState("");

  const flat = useMemo(() => INVENTORY.flatMap((i) => i.deploy.map((d) => ({ item: i, d }))), []);
  const byUnit = useMemo(() => {
    const m = new Map<string, { unit: string; parent?: string; q?: string; rows: typeof flat }>();
    flat.forEach((r) => {
      const key = r.d.unit.split("·")[0].replace(/（.*?）/g, "").trim();
      const e = m.get(key) ?? { unit: key, parent: r.d.parent, q: r.d.q, rows: [] };
      e.rows.push(r);
      m.set(key, e);
    });
    return [...m.values()].sort((a, b) => b.rows.length - a.rows.length);
  }, [flat]);

  const kw = q.trim().toLowerCase();
  const match = (s: string) => !kw || s.toLowerCase().includes(kw);

  return (
    <div>
      <div className="sticky top-14 z-20 -mx-1 space-y-2 border-b border-slate-800 bg-slate-950/95 px-1 py-2 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <FilterPill active={mode === "region"} onClick={() => setMode("region")}>按地区</FilterPill>
          <FilterPill active={mode === "unit"} onClick={() => setMode("unit")}>按部队</FilterPill>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索部队、位置或装备" className="min-w-[12rem] flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500" />
        </div>
        {mode === "region" && (
          <div className="flex flex-wrap gap-1.5">
            <FilterPill active={!region} onClick={() => setRegion("")}>全部</FilterPill>
            {INV_REGIONS.map((r) => <FilterPill key={r} active={region === r} color={REGION_COLOR[r]} onClick={() => setRegion(r)}>{r}</FilterPill>)}
          </div>
        )}
      </div>

      {mode === "region" ? (
        <div className="mt-3 space-y-5">
          {INV_REGIONS.filter((r) => !region || r === region).map((r) => {
            const rows = flat.filter((x) => x.d.region === r && match(`${x.item.name} ${x.d.unit} ${x.d.place} ${x.d.parent ?? ""}`));
            if (!rows.length) return null;
            return (
              <section key={r}>
                <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-white"><Chip color={REGION_COLOR[r]}>{r}</Chip><span className="text-xs font-normal text-slate-400">{rows.length} 条部署记录</span></h3>
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full min-w-[760px] text-left text-[12.5px]">
                    <thead className="bg-slate-900 text-slate-400">
                      <tr><th className="px-2 py-1.5 font-medium">装备</th><th className="px-2 py-1.5 font-medium">位置</th><th className="px-2 py-1.5 font-medium">所属部队</th><th className="px-2 py-1.5 font-medium">上级</th><th className="px-2 py-1.5 font-medium">数量/说明</th><th className="px-2 py-1.5 font-medium">可信度</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {rows.map(({ item, d }, i) => (
                        <tr key={item.id + i} className="align-top">
                          <td className="px-2 py-1.5"><Link to={`/inventory?tab=list&id=${item.id}`} className="font-medium text-sky-300 underline decoration-sky-900">{item.name.split(/[（(]/)[0]}</Link><div className="text-[11px] text-slate-500">{item.qtyText.slice(0, 26)}</div></td>
                          <td className="px-2 py-1.5 text-slate-200">{d.place}</td>
                          <td className="px-2 py-1.5 text-slate-100">{d.unit}</td>
                          <td className="px-2 py-1.5 text-slate-400">{d.parent ?? "—"}</td>
                          <td className="px-2 py-1.5 text-slate-300">{d.count && <div className="text-emerald-300/90">{d.count}</div>}{d.note && <div className="text-slate-400">{d.note}</div>}</td>
                          <td className="px-2 py-1.5"><ConfBadge c={d.conf} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {byUnit.filter((u) => match(u.unit + " " + u.rows.map((r) => r.item.name + r.d.place).join(" "))).map((u) => (
            <Card key={u.unit} className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">{u.unit}</h3>
                  <p className="text-[11px] text-slate-500">{u.parent ?? ""}</p>
                </div>
                {u.q && <Link to={`/units?q=${encodeURIComponent(u.q)}`} className="shrink-0 text-xs text-sky-400 underline">番号库 →</Link>}
              </div>
              <ul className="mt-2 space-y-1">
                {u.rows.map(({ item, d }, i) => (
                  <li key={item.id + i} className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-slate-300">
                    <Chip color={REGION_COLOR[d.region]}>{d.region}</Chip>
                    <Link to={`/inventory?tab=list&id=${item.id}`} className="text-sky-300 underline decoration-sky-900">{item.name.split(/[（(]/)[0]}</Link>
                    {d.count && <span className="text-emerald-300/90">{d.count}</span>}
                    <span className="text-slate-500">· {d.place}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function Pending() {
  const rows = INVENTORY.filter((i) => i.pending);
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">以下数量尚未到货或尚未成军，不计入保有量。交付常有延迟，台方亦多次调整；美方对台军售违反一个中国原则，中方坚决反对。</p>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[720px] text-left text-[13px]">
          <thead className="bg-slate-900 text-slate-400"><tr><th className="px-3 py-2 font-medium">装备</th><th className="px-3 py-2 font-medium">已有</th><th className="px-3 py-2 font-medium">在途/订购/计划</th><th className="px-3 py-2 font-medium">可信度</th></tr></thead>
          <tbody className="divide-y divide-slate-800/70">
            {rows.map((i) => (
              <tr key={i.id} className="align-top">
                <td className="px-3 py-2"><BranchChip b={i.branch} /><Link to={`/inventory?tab=list&id=${i.id}`} className="ml-1 font-medium text-sky-300 underline decoration-sky-900">{i.name.split(/[（(]/)[0]}</Link></td>
                <td className="px-3 py-2 text-slate-300">{i.qtyText.slice(0, 60)}</td>
                <td className="px-3 py-2 text-amber-200/90">{i.pending}</td>
                <td className="px-3 py-2"><ConfBadge c={i.conf} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Sources() {
  const srcs = useMemo(() => {
    const m = new Map<string, string>();
    INVENTORY.forEach((i) => i.src.forEach(([l, u]) => m.set(l, u)));
    return [...m.entries()];
  }, []);
  return (
    <div className="space-y-5">
      <Card>
        <h3 className="mb-2 font-semibold text-white">口径与边界</h3>
        <ol className="list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">{INV_NOTES.map((n) => <li key={n}>{n}</li>)}</ol>
      </Card>
      <Card>
        <h3 className="mb-2 font-semibold text-white">来源（{srcs.length}）</h3>
        <ul className="grid gap-1 text-[13px] sm:grid-cols-2">
          {srcs.map(([l, u]) => (
            <li key={l}>{u.startsWith("#") ? <Link to={u.slice(1)} className="text-sky-400 underline">{l}</Link> : <a href={u} target="_blank" rel="noreferrer" className="text-sky-400 underline decoration-sky-900">{l} ↗</a>}</li>
          ))}
        </ul>
      </Card>
      <Card>
        <h3 className="mb-2 font-semibold text-white">离线数据</h3>
        <p className="text-[13px] leading-relaxed text-slate-300">
          仓库 <code className="rounded bg-slate-800 px-1">data-export/inventory.json</code>、<code className="rounded bg-slate-800 px-1">inventory.csv</code>（保有量）、
          <code className="rounded bg-slate-800 px-1">inventory-deploy.csv</code>（部署与所属部队）可直接用 Excel 打开；
          运行 <code className="rounded bg-slate-800 px-1">node tools/export-inventory.mjs</code> 重新生成。配图署名见「数据中心 → 来源与署名」，抓图脚本 <code className="rounded bg-slate-800 px-1">tools/fetch-inventory-images.mjs</code>。
        </p>
      </Card>
    </div>
  );
}

export default function Inventory() {
  const { query } = useRoute();
  const initialTab = (query.get("tab") as Tab) || (query.get("id") ? "list" : "overview");
  const [tab, setTabState] = useState<Tab>(TABS.some((t) => t.k === initialTab) ? initialTab : "overview");
  const setTab = (t: Tab) => {
    setTabState(t);
    replaceQuery("/inventory", { tab: t === "overview" ? undefined : t });
    window.scrollTo({ top: 0 });
  };
  const openItem = (id: string) => {
    go(`/inventory?tab=list&id=${id}`);
  };
  return (
    <div>
      <PageHeader
        title="台军现役装备保有量与部署"
        sub={`陆军、陆战队、海军、空军与导弹/无人系统共 ${INVENTORY.length} 项装备：现役保有量、在途订购、部署位置与所属部队，附配图与来源。数据截至 ${INV_AS_OF}，均为公开信息整理，不含坐标与作战安排。`}
      />
      <div className="mb-4 flex gap-1 overflow-x-auto border-b border-slate-800" role="tablist">
        {TABS.map((t) => (
          <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => setTab(t.k)} className={cn("whitespace-nowrap border-b-2 px-3 py-2 text-sm transition", tab === t.k ? "border-sky-400 text-white" : "border-transparent text-slate-400 hover:text-slate-200")}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview setTab={setTab} open={openItem} />}
      {tab === "list" && <List initial={{ branch: query.get("branch") ?? "", cat: query.get("cat") ?? "", q: query.get("q") ?? "", id: query.get("id") ?? "" }} />}
      {tab === "deploy" && <Deploy initialRegion={query.get("region") ?? ""} />}
      {tab === "pending" && <Pending />}
      {tab === "sources" && <Sources />}
    </div>
  );
}
