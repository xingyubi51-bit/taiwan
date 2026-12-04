import { useEffect, useMemo, useRef, useState } from "react";
import {
  KIT, KIT_AS_OF, KIT_BY_ID, KIT_CONFLICTS, KIT_GROUPS, KIT_GROUP_COLOR, KIT_GROUP_DESC, KIT_NOTES, KIT_SOURCES,
  KIT_STATUS_COLOR, KIT_TIMELINE, KIT_TOTALS, KIT_USER_ROWS, type KitGroup, type KitItem, type KitStatus,
} from "../data/citykit";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "防空", label: "防空" },
  { k: "反坦克", label: "反坦克" },
  { k: "班组便携火炮", label: "班组便携火炮" },
  { k: "小型无人机", label: "小型无人机" },
  { k: "users", label: "按使用单位" },
  { k: "timeline", label: "采购与交付时间线" },
  { k: "sources", label: "口径冲突与来源" },
] as const;

const fmt = (n: number) => n.toLocaleString("en-US");

function GroupChip({ g }: { g: KitGroup }) {
  return <Chip color={KIT_GROUP_COLOR[g]}>{g}</Chip>;
}
function StatusChip({ s }: { s: KitStatus }) {
  return <Chip color={KIT_STATUS_COLOR[s]}>{s}</Chip>;
}

/* ---------------- 条形图：现役 vs 在途（对数刻度） ---------------- */
function Bars({ open }: { open: (id: string) => void }) {
  const rows = KIT.filter((k) => (k.qty ?? 0) > 0 || (k.pendingQty ?? 0) > 0).sort((a, b) => (b.qty ?? 0) + (b.pendingQty ?? 0) - ((a.qty ?? 0) + (a.pendingQty ?? 0)));
  const max = Math.log10(Math.max(...rows.map((r) => Math.max(r.qty ?? 0, r.pendingQty ?? 0))) + 1);
  const w = (n?: number | null) => (n && n > 0 ? Math.max(2, (Math.log10(n + 1) / max) * 100) : 0);
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <button key={r.id} onClick={() => open(r.id)} className="group grid w-full grid-cols-[minmax(0,8.5rem)_1fr] items-center gap-2 text-left sm:grid-cols-[15rem_1fr]">
          <span className="truncate text-[13px] text-slate-300 group-hover:text-white" title={r.name}>{r.name.split(/[（(]/)[0]}</span>
          <span className="space-y-0.5">
            {(r.qty ?? 0) > 0 && (
              <span className="flex items-center gap-2">
                <span className="block h-2.5 rounded" style={{ width: w(r.qty) + "%", background: KIT_GROUP_COLOR[r.group] }} />
                <span className="font-mono text-[11px] text-slate-300">{fmt(r.qty!)}</span>
              </span>
            )}
            {(r.pendingQty ?? 0) > 0 && (
              <span className="flex items-center gap-2">
                <span className="block h-2.5 rounded border border-dashed" style={{ width: w(r.pendingQty) + "%", borderColor: KIT_GROUP_COLOR[r.group], background: KIT_GROUP_COLOR[r.group] + "30" }} />
                <span className="font-mono text-[11px] text-slate-400">+{fmt(r.pendingQty!)} 在途/订购/规划</span>
              </span>
            )}
          </span>
        </button>
      ))}
      <p className="pt-1 text-[11px] text-slate-500">对数刻度（便于把 74 与 48,750 画在一张图上）。实心＝现役/已知已交付的点估计；虚线＝在途、订购或规划（不并入保有量）。红隼为「已知订购」，导弹按枚计，其余按门/套/架计。点击条目查看依据。</p>
    </div>
  );
}

function Overview({ go, open }: { go: (t: string) => void; open: (id: string) => void }) {
  const counts = KIT_GROUPS.map((g) => ({ g, n: KIT.filter((k) => k.group === g).length, unknown: KIT.filter((k) => k.group === g && k.status === "数量未公布").length }));
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {counts.map(({ g, n, unknown }) => {
          const photo = KIT.find((k) => k.group === g && k.img)?.img;
          return (
            <button key={g} onClick={() => go(g)} className="text-left">
              <Card className="h-full p-3 transition hover:border-slate-600">
                <div className="flex items-center justify-between">
                  <GroupChip g={g} />
                  <span className="text-xs text-slate-400">{n} 项 · {unknown} 项数量未公布</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-snug text-slate-400">{KIT_GROUP_DESC[g]}</p>
                {photo && <span className="mt-2 block text-[11px] text-sky-400 underline">查看 {g} 清单 →</span>}
              </Card>
            </button>
          );
        })}
      </div>

      <Card>
        <h3 className="mb-1 font-semibold text-white">核心数字速览（现役 vs 在途）</h3>
        <p className="mb-3 text-[12.5px] text-slate-400">截至 {KIT_AS_OF}。左列是公开口径下的现役/已知已订，右列是在途、订购或规划，二者不相加。</p>
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full min-w-[640px] text-left text-[13px]">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="px-2 py-1.5 font-medium">类别</th>
                <th className="px-2 py-1.5 font-medium">装备</th>
                <th className="px-2 py-1.5 font-medium">现役 / 已知</th>
                <th className="px-2 py-1.5 font-medium">在途 / 订购 / 规划</th>
                <th className="px-2 py-1.5 font-medium">备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {KIT_TOTALS.map((t) => (
                <tr key={t.label} className="cursor-pointer hover:bg-slate-900/60" onClick={() => open(t.ref)}>
                  <td className="px-2 py-1.5"><GroupChip g={t.group} /></td>
                  <td className="px-2 py-1.5 text-slate-200">{t.label}</td>
                  <td className="px-2 py-1.5 font-mono font-semibold text-white">{t.inService} <span className="text-[11px] font-normal text-slate-500">{t.unit}</span></td>
                  <td className="px-2 py-1.5 font-mono text-sky-300">{t.pending}</td>
                  <td className="px-2 py-1.5 text-[12px] text-slate-400">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <h3 className="mb-3 font-semibold text-white">各装备数量对比（点击跳转）</h3>
          <Bars open={open} />
        </Card>
        <div className="space-y-4">
          <Card className="border-amber-500/30 bg-amber-950/10">
            <h3 className="mb-1 font-semibold text-amber-200">怎么读这些数字</h3>
            <ul className="list-disc space-y-1.5 pl-5 text-[12.5px] leading-relaxed text-slate-300">
              {KIT_NOTES.slice(0, 4).map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="mb-1 font-semibold text-white">三个最明显的缺口</h3>
            <ul className="space-y-2 text-[12.5px] leading-relaxed text-slate-300">
              <li><b className="text-white">反无人机：</b>人携式 635 套被排除、26 套固定式解约，现役反无人机装备全部来自中科院，审计部门指出对光纤与 AI 制导机缺有效对策。</li>
              <li><b className="text-white">无人机：</b>计划 48,750 架（2026–2027），而「战斗相关」库存仅约 5,000 架，国内采购在 2026-05 被立法机构排除。</li>
              <li><b className="text-white">防空导弹交付：</b>2,621 枚刺针里只有首批 500 枚排在 2026 年底，最后一批 2031 年才交付。</li>
            </ul>
          </Card>
          <div className="grid grid-cols-2 gap-3">
            <Photo k="b14-urban-squad" alt="城镇训练" note="外军城镇作战训练（类型参考）" ratio="aspect-[4/3]" />
            <Photo k="b14-manpads-urban" alt="人携式防空" note="人携式防空训练（类型参考）" ratio="aspect-[4/3]" />
          </div>
        </div>
      </div>

      <Card>
        <h3 className="mb-1 font-semibold text-white">相关页面</h3>
        <div className="flex flex-wrap gap-2 text-sm">
          {[
            ["/inventory", "台军装备保有量与部署"],
            ["/urban", "滩头稳固后城镇防御"],
            ["/drone", "无人系统"],
            ["/arms", "单兵与分队武器"],
            ["/industry", "战时生产与产业"],
            ["/range", "射程可视化"],
          ].map(([to, l]) => (
            <Link key={to} to={to} className="rounded-lg border border-slate-700 px-3 py-1.5 text-slate-200 hover:border-slate-400">{l} →</Link>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ---------------- 条目卡片 ---------------- */
function ItemCard({ it, open, onToggle }: { it: KitItem; open: boolean; onToggle: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [open]);
  return (
    <div ref={ref} id={"kit-" + it.id} className={cn("rounded-xl border bg-slate-900/60 transition", open ? "border-sky-500/50 sm:col-span-2 xl:col-span-3" : "border-slate-800 hover:border-slate-600")}>
      <button onClick={onToggle} className="block w-full p-3 text-left" aria-expanded={open}>
        <div className="flex flex-wrap items-center gap-1.5">
          <GroupChip g={it.group} />
          <Chip>{it.cat}</Chip>
          <StatusChip s={it.status} />
          <ConfBadge c={it.conf} />
        </div>
        <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-white">{it.name}</h3>
        {it.nameEn && <div className="text-[11px] text-slate-500">{it.nameEn} · {it.origin}</div>}
        <div className="mt-2 rounded-lg bg-slate-950/60 px-2.5 py-1.5">
          <div className="text-[11px] text-slate-500">保有量（{it.asOf}）</div>
          <div className="text-[14px] font-bold text-emerald-300">{it.qtyText}</div>
        </div>
        {it.pending && <div className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-sky-300/90">在途/订购：{it.pending}</div>}
      </button>
      {open && (
        <div className="grid gap-4 border-t border-slate-800 p-3 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-3 text-[13px] leading-relaxed text-slate-300">
            <p><b className="text-slate-100">数字口径：</b>{it.basis}</p>
            {it.pending && <p><b className="text-sky-300">在途 / 订购 / 规划：</b>{it.pending}</p>}
            {it.spec && <p><b className="text-slate-100">公开性能：</b>{it.spec}</p>}
            <p><b className="text-slate-100">城镇作战中的位置：</b>{it.urban}</p>
            {it.conflict && <p className="rounded-lg border border-amber-500/30 bg-amber-950/10 p-2 text-amber-100/90"><b>口径冲突：</b>{it.conflict}</p>}
            {it.users.length > 0 && (
              <div className="overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full min-w-[420px] text-left text-[12.5px]">
                  <thead className="bg-slate-900 text-slate-400">
                    <tr><th className="px-2 py-1.5 font-medium">使用单位</th><th className="px-2 py-1.5 font-medium">数量</th><th className="px-2 py-1.5 font-medium">说明</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {it.users.map((u) => (
                      <tr key={u.user}><td className="px-2 py-1.5 text-slate-200">{u.user}</td><td className="px-2 py-1.5 font-mono text-slate-100">{u.qty}</td><td className="px-2 py-1.5 text-slate-400">{u.note ?? ""}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
              来源：
              {it.src.map(([n, u]) => (u.startsWith("http") ? <Source key={u} url={u} label={n} /> : <Link key={u} to={u.replace(/^#/, "")} className="text-sky-400 underline">{n}</Link>))}
            </div>
          </div>
          <div>
            {it.img ? <Photo k={it.img} alt={it.name} note={it.imgNote} /> : <div className="rounded-xl border border-dashed border-slate-700 p-4 text-center text-xs text-slate-500">暂无合适的免费许可图片（宁缺毋滥）</div>}
          </div>
        </div>
      )}
    </div>
  );
}

function GroupTab({ group, initial }: { group: KitGroup; initial: string }) {
  const [st, setSt] = useState<KitStatus | "">("");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(initial || null);
  const list = useMemo(
    () => KIT.filter((k) => k.group === group && (!st || k.status === st) && (!q || (k.name + k.nameEn + k.cat + k.basis).toLowerCase().includes(q.toLowerCase()))),
    [group, st, q],
  );
  const statuses = Array.from(new Set(KIT.filter((k) => k.group === group).map((k) => k.status)));
  const known = KIT.filter((k) => k.group === group && (k.qty ?? 0) > 0).length;
  return (
    <div>
      <Card className="mb-4" >
        <div className="flex flex-wrap items-center gap-2">
          <GroupChip g={group} />
          <span className="text-xs text-slate-400">{KIT.filter((k) => k.group === group).length} 项 · {known} 项有可引用的现役数字</span>
        </div>
        <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{KIT_GROUP_DESC[group]}</p>
      </Card>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索装备…" className="w-40 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-sm text-slate-100 placeholder:text-slate-500" />
        <FilterPill active={!st} onClick={() => setSt("")}>全部 {KIT.filter((k) => k.group === group).length}</FilterPill>
        {statuses.map((s) => (
          <FilterPill key={s} active={st === s} color={KIT_STATUS_COLOR[s]} onClick={() => setSt(st === s ? "" : s)}>{s}</FilterPill>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((it) => (
          <ItemCard key={it.id} it={it} open={openId === it.id} onToggle={() => setOpenId(openId === it.id ? null : it.id)} />
        ))}
      </div>
      {list.length === 0 && <p className="py-8 text-center text-sm text-slate-500">没有符合条件的条目。</p>}
    </div>
  );
}

function Users() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">只写到军种与部队类别，不写驻地与连营级配置。「未分列」表示台方未公布分配。</p>
      {KIT_USER_ROWS.map((r) => (
        <Card key={r.user}>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold text-white">{r.user}</h3>
            <ConfBadge c={r.conf} />
          </div>
          <p className="mt-1 text-[12.5px] text-slate-400">{r.desc}</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {KIT_GROUPS.map((g) => (
              <div key={g} className="rounded-lg border border-slate-800 bg-slate-950/50 p-2">
                <GroupChip g={g} />
                <p className="mt-1 text-[12.5px] leading-snug text-slate-300">{r.cells[g]}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 text-xs text-slate-500">{r.src} <Source url={r.url} /></div>
        </Card>
      ))}
    </div>
  );
}

function Timeline() {
  const [g, setG] = useState<KitGroup | "全部" | "">("");
  const list = KIT_TIMELINE.filter((e) => !g || e.group === g || e.group === "全部").sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <FilterPill active={!g} onClick={() => setG("")}>全部 {KIT_TIMELINE.length}</FilterPill>
        {KIT_GROUPS.map((x) => (
          <FilterPill key={x} active={g === x} color={KIT_GROUP_COLOR[x]} onClick={() => setG(g === x ? "" : x)}>{x}</FilterPill>
        ))}
      </div>
      <ol className="relative space-y-3 border-l border-slate-700 pl-5">
        {list.map((e, i) => (
          <li key={e.date + i} className="relative">
            <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full" style={{ background: e.group === "全部" ? "#e2e8f0" : KIT_GROUP_COLOR[e.group] }} />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-white">{e.date}</span>
              {e.group !== "全部" ? <GroupChip g={e.group} /> : <Chip>综合</Chip>}
              <ConfBadge c={e.conf} />
            </div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">{e.text}</p>
            <div className="text-xs text-slate-500">{e.src} <Source url={e.url} /></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Sources() {
  return (
    <div className="space-y-5">
      <Card>
        <h3 className="mb-2 font-semibold text-white">口径与边界</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          {KIT_NOTES.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </Card>
      <SectionTitle>口径冲突（如实并列，不强行取平均）</SectionTitle>
      <div className="overflow-x-auto rounded-lg border border-slate-800">
        <table className="w-full min-w-[640px] text-left text-[13px]">
          <thead className="bg-slate-900 text-slate-400">
            <tr><th className="px-2 py-1.5 font-medium">项目</th><th className="px-2 py-1.5 font-medium">口径 A</th><th className="px-2 py-1.5 font-medium">口径 B</th><th className="px-2 py-1.5 font-medium">原因 / 本站处理</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {KIT_CONFLICTS.map((c) => (
              <tr key={c.item}><td className="px-2 py-1.5 font-medium text-white">{c.item}</td><td className="px-2 py-1.5 text-slate-300">{c.a}</td><td className="px-2 py-1.5 text-slate-300">{c.b}</td><td className="px-2 py-1.5 text-slate-400">{c.why}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <SectionTitle>来源（{KIT_SOURCES.length}）</SectionTitle>
      <ul className="space-y-2">
        {KIT_SOURCES.map((s) => (
          <li key={s.url} className="rounded-lg border border-slate-800 px-3 py-2 text-[13px]">
            <a href={s.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">{s.name}</a>
            <span className="ml-2 text-slate-500">{s.note}</span>
          </li>
        ))}
      </ul>
      <p className="text-[12px] text-slate-500">数据导出：<code>node tools/export-citykit.mjs</code> → <code>data-export/citykit.json</code> 与 <code>citykit-*.csv</code>；检索笔记见 <code>docs/research/batch14-citykit.md</code>。</p>
    </div>
  );
}

export default function CityKit() {
  const { query } = useRoute();
  const initialTab = query.get("tab") ?? "overview";
  const [tab, setTab] = useState<string>(initialTab);
  const [pending, setPending] = useState<string>(query.get("id") ?? "");
  const go = (t: string, id?: string) => {
    setTab(t);
    setPending(id ?? "");
    replaceQuery("/citykit", { tab: t === "overview" ? undefined : t, id });
  };
  const open = (id: string) => {
    const it = KIT_BY_ID[id];
    if (it) go(it.group, id);
  };
  return (
    <div>
      <PageHeader
        title="城战轻型装备保有量 · 防空 / 反坦克 / 班组火炮 / 小型无人机"
        sub={`巷战与城镇防御中最重要的四类轻型装备：已交付的数量、在途订购、各使用单位的分配、公开性能、采购与交付时间线，以及相互冲突的数字。截至 ${KIT_AS_OF}，全部来自公开资料；不含部署位置与作战方案。`}
      />
      <div role="tablist" className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-800 pb-px">
        {TABS.map((t) => (
          <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => go(t.k)} className={cn("whitespace-nowrap rounded-t-lg px-3 py-2 text-sm transition", tab === t.k ? "bg-slate-800 font-medium text-white" : "text-slate-400 hover:text-slate-100")}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview go={go} open={open} />}
      {(KIT_GROUPS as string[]).includes(tab) && <GroupTab key={tab + pending} group={tab as KitGroup} initial={pending} />}
      {tab === "users" && <Users />}
      {tab === "timeline" && <Timeline />}
      {tab === "sources" && <Sources />}
    </div>
  );
}
