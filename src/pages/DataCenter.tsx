import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AFFILIATIONS, CONFIDENCE, COUNTRIES, DATA_AS_OF, EVENT_KINDS, SITE_TYPES, type Confidence, type Country, type EventItem, type Site, type SiteAff } from "../data/core";
import { DELIVERIES, DEPLOYMENTS, UNITS } from "../data/orgs";
import { EQUIPMENT } from "../data/equipment";
import { RECORDS } from "../data/records";
import { allCredits } from "../lib/images";
import { replaceQuery, useRoute } from "../lib/router";
import { download, exportAll, mergedEvents, mergedSites, setCustom, toCSV, useCustom } from "../lib/store";
import { Card, FilterPill, PageHeader, SectionTitle } from "../components/ui";

const SOURCES: { name: string; url: string; use: string }[] = [
  { name: "Focus Taiwan / CNA", url: "https://focustaiwan.tw/", use: "台湾官方通讯社：F-16V 交付、特别预算、2027 预算、海鲲号" },
  { name: "Taipei Times / Taiwan News", url: "https://www.taipeitimes.com/", use: "汉光42号、选举、台湾地区防务部门通报、海警动态" },
  { name: "Taiwan Security Monitor (GMU)", url: "https://tsm.schar.gmu.edu/category/arms-sales-backlog/", use: "对台军售积压月报、NDAA、特别预算" },
  { name: "Congressional Research Service", url: "https://www.congress.gov/crs-product/IF12481", use: "美国对台政策与国防议题综述 (IF12481 / IF10275)" },
  { name: "ISW / AEI China-Taiwan Update", url: "https://understandingwar.org/research/china-taiwan/", use: "2026-10/11 解放军大规模行动评估" },
  { name: "Global Taiwan Institute", url: "https://globaltaiwan.org/2026/03/the-contents-and-controversies-of-taiwans-special-defense-budget/", use: "特别预算内容与争议" },
  { name: "The Diplomat", url: "https://thediplomat.com/2026/08/as-taiwans-drone-budget-debate-drags-on-time-is-running-out/", use: "国产无人机特别条例僵局；日本 FY2026 预算" },
  { name: "日本防卫省 (MOD Japan)", url: "https://www.mod.go.jp/en/", use: "25 式地对舰导弹/HVGP 部署声明、防卫白皮书" },
  { name: "Brookings / NHK World", url: "https://www.brookings.edu/articles/japans-forthcoming-national-security-and-defense-strategies-watch-this-space/", use: "日本三份安保文件修订" },
  { name: "Wikipedia: Justice Mission-2025 等", url: "https://en.wikipedia.org/wiki/Justice_Mission-2025", use: "演习过程；Reuters/USNI/Xinhua 交叉核对" },
  { name: "globalmilitary.net ADIZ 统计", url: "https://www.globalmilitary.net/conflicts/china-taiwan/adiz-violations/", use: "年度/月度 ADIZ 架次" },
];

export default function DataCenter() {
  const route = useRoute();
  const [tab, setTab] = useState(route.query.get("tab") ?? "export");
  const setT = (t: string) => {
    setTab(t);
    replaceQuery("/data", { tab: t });
  };
  return (
    <div>
      <PageHeader title="数据中心" sub={`导出完整数据集、补录自己的点位与事件（保存在本机浏览器，可备份/恢复），并查看来源与图片署名。数据核对至 ${DATA_AS_OF}。`} />
      <div className="mb-5 flex gap-1.5 overflow-x-auto">
        <FilterPill active={tab === "export"} onClick={() => setT("export")}>导出 / 备份</FilterPill>
        <FilterPill active={tab === "add"} onClick={() => setT("add")}>补录数据</FilterPill>
        <FilterPill active={tab === "sources"} onClick={() => setT("sources")}>来源与署名</FilterPill>
      </div>
      {tab === "export" && <ExportTab />}
      {tab === "add" && <AddTab />}
      {tab === "sources" && <SourcesTab />}
    </div>
  );
}

function Btn({ onClick, children, kind = "default" }: { onClick: () => void; children: ReactNode; kind?: "default" | "danger" | "primary" }) {
  const cls = kind === "primary" ? "bg-sky-600 hover:bg-sky-500 text-white" : kind === "danger" ? "border border-red-700 text-red-300 hover:bg-red-950" : "border border-slate-700 text-slate-200 hover:border-slate-500 hover:bg-slate-900";
  return (
    <button onClick={onClick} className={"rounded-lg px-3.5 py-2 text-sm transition " + cls}>
      {children}
    </button>
  );
}

function ExportTab() {
  const custom = useCustom();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const all = exportAll(custom);
  const tables: [string, string, Record<string, unknown>[]][] = [
    ["sites", "点位", all.sites as unknown as Record<string, unknown>[]],
    ["units", "部队", UNITS as unknown as Record<string, unknown>[]],
    ["equipment", "装备", EQUIPMENT as unknown as Record<string, unknown>[]],
    ["deployments", "装备布置", DEPLOYMENTS as unknown as Record<string, unknown>[]],
    ["deliveries", "到货记录", DELIVERIES as unknown as Record<string, unknown>[]],
    ["events", "时间线", all.events as unknown as Record<string, unknown>[]],
    ["records", "记录", RECORDS as unknown as Record<string, unknown>[]],
  ];
  function importFile(f?: File) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(String(r.result));
        const next = { sites: j.sites ?? [], events: j.events ?? [], notes: j.notes ?? {} };
        setCustom({ sites: [...custom.sites, ...next.sites.filter((s: Site) => s.custom)], events: [...custom.events, ...next.events.filter((e: EventItem) => e.custom)], notes: { ...custom.notes, ...next.notes } });
        setMsg(`已导入：${next.sites.length} 点位、${next.events.length} 事件、${Object.keys(next.notes).length} 备注（仅合并带「自定义」标记的条目）。`);
      } catch {
        setMsg("导入失败：文件不是有效的 JSON。");
      }
    };
    r.readAsText(f);
  }
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="font-semibold text-slate-100">完整数据集</h2>
        <p className="mt-1 text-sm text-slate-400">包含 {all.sites.length} 个点位、{UNITS.length} 支部队、{EQUIPMENT.length} 项装备、{DEPLOYMENTS.length} 条布置、{DELIVERIES.length} 条到货、{all.events.length} 条事件、{RECORDS.length} 条记录。</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn kind="primary" onClick={() => download("taiwan-atlas-dataset.json", JSON.stringify(all, null, 2))}>下载完整 JSON</Btn>
          {tables.map(([k, label, rows]) => (
            <Btn key={k} onClick={() => download(`${k}.csv`, toCSV(rows), "text/csv")}>
              {label} CSV
            </Btn>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="font-semibold text-slate-100">我的数据（自定义条目与备注）</h2>
        <p className="mt-1 text-sm text-slate-400">当前：{custom.sites.length} 点位、{custom.events.length} 事件、{Object.keys(custom.notes).length} 条备注。数据仅保存在本机浏览器的 localStorage，清理浏览器数据会丢失，请定期备份。</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn onClick={() => download("my-taiwan-atlas-data.json", JSON.stringify(custom, null, 2))}>备份我的数据</Btn>
          <Btn onClick={() => fileRef.current?.click()}>导入备份</Btn>
          <Btn
            kind="danger"
            onClick={() => {
              if (confirm("确定清空所有自定义数据吗？内置数据不受影响。")) setCustom({ sites: [], events: [], notes: {} });
            }}
          >
            清空我的数据
          </Btn>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => importFile(e.target.files?.[0])} />
        </div>
        {msg && <p className="mt-3 text-sm text-emerald-300">{msg}</p>}
      </Card>
    </div>
  );
}

const inputCls = "w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500";
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-xs text-slate-400">
      <span className="mb-1 block">{label}</span>
      {children}
    </label>
  );
}

function AddTab() {
  const custom = useCustom();
  const [kind, setKind] = useState<"event" | "site" | "note">("event");

  function addEvent(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("date"));
    const ev: EventItem = {
      id: "c-" + Date.now(),
      date,
      country: String(f.get("country")) as Country,
      kind: String(f.get("kind")),
      title: String(f.get("title")).trim(),
      summary: String(f.get("summary")).trim() || undefined,
      actor: String(f.get("actor")).trim() || undefined,
      importance: Number(f.get("importance")) as 1 | 2 | 3,
      confidence: String(f.get("confidence")) as Confidence,
      sourceUrl: String(f.get("sourceUrl")).trim() || undefined,
      custom: true,
    };
    setCustom({ ...custom, events: [ev, ...custom.events] });
    e.currentTarget.reset();
  }
  function addSite(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const slug = "custom-" + (name.replace(/[^\w\u4e00-\u9fa5]+/g, "-").slice(0, 20) || "site") + "-" + Date.now().toString(36);
    const site: Site = {
      slug,
      name,
      affiliation: String(f.get("aff")) as SiteAff,
      type: String(f.get("type")),
      region: String(f.get("region")).trim() || undefined,
      lat: Number(f.get("lat")),
      lng: Number(f.get("lng")),
      summary: String(f.get("summary")).trim() || "（自定义点位）",
      confidence: String(f.get("confidence")) as Confidence,
      sourceUrl: String(f.get("sourceUrl")).trim() || undefined,
      custom: true,
    };
    setCustom({ ...custom, sites: [site, ...custom.sites] });
    e.currentTarget.reset();
  }
  function addNote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const key = String(f.get("target"));
    const text = String(f.get("text")).trim();
    const notes = { ...custom.notes };
    if (text) notes[key] = text;
    else delete notes[key];
    setCustom({ ...custom, notes });
    e.currentTarget.reset();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="mb-3 flex gap-1.5">
          <FilterPill active={kind === "event"} onClick={() => setKind("event")}>新增事件</FilterPill>
          <FilterPill active={kind === "site"} onClick={() => setKind("site")}>新增点位</FilterPill>
          <FilterPill active={kind === "note"} onClick={() => setKind("note")}>备注</FilterPill>
        </div>
        {kind === "event" && (
          <form onSubmit={addEvent} className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 sm:grid-cols-2">
            <Field label="日期 *"><input required name="date" pattern="\d{4}-\d{2}(-\d{2})?" placeholder="2026-12-15 或 2026-12" className={inputCls} /></Field>
            <Field label="国家 *">
              <select name="country" className={inputCls}>{Object.entries(COUNTRIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select>
            </Field>
            <Field label="类型"><select name="kind" className={inputCls}>{Object.entries(EVENT_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
            <Field label="重要性"><select name="importance" defaultValue="2" className={inputCls}><option value="1">一般</option><option value="2">重要</option><option value="3">重大</option></select></Field>
            <div className="sm:col-span-2"><Field label="标题 *"><input required name="title" className={inputCls} /></Field></div>
            <div className="sm:col-span-2"><Field label="摘要"><textarea name="summary" rows={3} className={inputCls} /></Field></div>
            <Field label="主体"><input name="actor" className={inputCls} /></Field>
            <Field label="可信度"><select name="confidence" defaultValue="reported" className={inputCls}>{Object.entries(CONFIDENCE).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></Field>
            <div className="sm:col-span-2"><Field label="来源链接"><input name="sourceUrl" type="url" placeholder="https://" className={inputCls} /></Field></div>
            <button className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500 sm:col-span-2">保存事件</button>
          </form>
        )}
        {kind === "site" && (
          <form onSubmit={addSite} className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field label="名称 *"><input required name="name" className={inputCls} /></Field></div>
            <Field label="阵营"><select name="aff" className={inputCls}>{Object.entries(AFFILIATIONS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></Field>
            <Field label="类型"><select name="type" className={inputCls}>{Object.entries(SITE_TYPES).filter(([k]) => k !== "defense_line").map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></Field>
            <Field label="纬度 *"><input required name="lat" type="number" step="any" min="-90" max="90" placeholder="23.5" className={inputCls} /></Field>
            <Field label="经度 *"><input required name="lng" type="number" step="any" min="-180" max="180" placeholder="121.0" className={inputCls} /></Field>
            <Field label="地区"><input name="region" className={inputCls} /></Field>
            <Field label="可信度"><select name="confidence" defaultValue="unverified" className={inputCls}>{Object.entries(CONFIDENCE).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></Field>
            <div className="sm:col-span-2"><Field label="简介"><textarea name="summary" rows={3} className={inputCls} /></Field></div>
            <div className="sm:col-span-2"><Field label="来源链接"><input name="sourceUrl" type="url" placeholder="https://" className={inputCls} /></Field></div>
            <button className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500 sm:col-span-2">保存点位（立即出现在地图与列表中）</button>
          </form>
        )}
        {kind === "note" && (
          <form onSubmit={addNote} className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
            <Field label="对象">
              <select name="target" className={inputCls}>
                <optgroup label="点位">{mergedSites(custom).map((s) => <option key={s.slug} value={"site:" + s.slug}>{s.name}</option>)}</optgroup>
                <optgroup label="装备">{EQUIPMENT.map((e) => <option key={e.slug} value={"equip:" + e.slug}>{e.name}</option>)}</optgroup>
              </select>
            </Field>
            <Field label="备注（留空则删除该备注）"><textarea name="text" rows={4} className={inputCls} /></Field>
            <button className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500">保存备注</button>
          </form>
        )}
      </div>

      <div>
        <SectionTitle>我的条目</SectionTitle>
        <div className="space-y-2">
          {custom.sites.map((s) => (
            <div key={s.slug} className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/40 p-2.5 text-sm">
              <span className="min-w-0 truncate">📍 {s.name}</span>
              <button className="shrink-0 text-xs text-red-400 hover:underline" onClick={() => setCustom({ ...custom, sites: custom.sites.filter((x) => x.slug !== s.slug) })}>删除</button>
            </div>
          ))}
          {mergedEvents(custom).filter((e) => e.custom).map((e) => (
            <div key={e.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/40 p-2.5 text-sm">
              <span className="min-w-0 truncate">🗓 {e.date} {e.title}</span>
              <button className="shrink-0 text-xs text-red-400 hover:underline" onClick={() => setCustom({ ...custom, events: custom.events.filter((x) => x.id !== e.id) })}>删除</button>
            </div>
          ))}
          {Object.entries(custom.notes).map(([k, v]) => (
            <div key={k} className="flex items-start justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/40 p-2.5 text-sm">
              <span className="min-w-0"><b className="text-violet-300">{k}</b> {v}</span>
              <button className="shrink-0 text-xs text-red-400 hover:underline" onClick={() => { const n = { ...custom.notes }; delete n[k]; setCustom({ ...custom, notes: n }); }}>删除</button>
            </div>
          ))}
          {custom.sites.length + custom.events.length + Object.keys(custom.notes).length === 0 && <p className="text-sm text-slate-500">还没有自定义条目。</p>}
        </div>
      </div>
    </div>
  );
}

function SourcesTab() {
  const credits = allCredits();
  return (
    <div>
      <SectionTitle>主要信息来源</SectionTitle>
      <div className="grid gap-2 sm:grid-cols-2">
        {SOURCES.map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-800 bg-slate-900/50 p-3 transition hover:border-sky-700">
            <div className="text-sm font-medium text-sky-300">{s.name} ↗</div>
            <div className="mt-0.5 text-xs text-slate-400">{s.use}</div>
          </a>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        可信度标签：「官方/多源确认」= 官方发布或多家独立来源一致；「媒体报道」= 单一或少数媒体来源；「待核实」= 位置/数量/时间存在不确定性。所有点位坐标为公开地图近似位置。防线为人工示意，不代表实际工事。
      </p>
      <SectionTitle>图片署名（Wikimedia Commons）</SectionTitle>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="px-3 py-2">缩略图</th>
              <th className="px-3 py-2">文件</th>
              <th className="px-3 py-2">作者</th>
              <th className="px-3 py-2">许可</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {credits.map((c) => (
              <tr key={c.key}>
                <td className="px-3 py-1.5"><img src={c.url} alt="" loading="lazy" className="h-9 w-14 rounded object-cover" /></td>
                <td className="px-3 py-1.5"><a className="text-sky-400 underline" href={c.page} target="_blank" rel="noreferrer">{c.title.slice(0, 60)}</a></td>
                <td className="px-3 py-1.5 text-slate-300">{c.author.slice(0, 40) || "—"}</td>
                <td className="px-3 py-1.5 text-slate-300">{c.license}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
