import { useMemo, useState } from "react";
import { BRIEFS, GLOSSARY, type Term } from "../data/library";
import { EQUIPMENT } from "../data/equipment";
import { SITES } from "../data/sites";
import { Card, FilterPill, PageHeader, Photo } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { ALL_IMAGE_KEYS, getImg } from "../lib/images";

type Tab = "briefs" | "glossary" | "gallery";
const TABS: { id: Tab; label: string }[] = [
  { id: "briefs", label: "专题长文" },
  { id: "glossary", label: "名词表" },
  { id: "gallery", label: "图库" },
];

export default function Library() {
  const { query } = useRoute();
  const initial = (query.get("tab") as Tab) || "briefs";
  const [tab, setTab] = useState<Tab>(TABS.some((t) => t.id === initial) ? initial : "briefs");
  const change = (t: Tab) => {
    setTab(t);
    replaceQuery("/library", { tab: t === "briefs" ? undefined : t });
  };
  return (
    <div>
      <PageHeader title="资料库" sub="专题长文、名词表与全部图片。内容是对公开资料的整理与概括，请以官方发布与原始来源为准；图片均来自 Wikimedia Commons，逐张保留署名与许可。" />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {TABS.map((t) => (
          <FilterPill key={t.id} active={tab === t.id} onClick={() => change(t.id)}>
            {t.label}
          </FilterPill>
        ))}
      </div>
      {tab === "briefs" && <Briefs />}
      {tab === "glossary" && <Glossary />}
      {tab === "gallery" && <Gallery />}
    </div>
  );
}

function Briefs() {
  const { query: bq } = useRoute();
  const want = bq.get("brief");
  const [open, setOpen] = useState<string>(BRIEFS.some((b) => b.id === want) ? want! : BRIEFS[0].id);
  const cur = BRIEFS.find((b) => b.id === open) ?? BRIEFS[0];
  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <nav className="lg:sticky lg:top-20 lg:self-start" aria-label="专题目录">
        <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          {BRIEFS.map((b, i) => (
            <li key={b.id} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpen(b.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={
                  "w-full rounded-lg border px-3 py-2 text-left text-sm transition " +
                  (open === b.id ? "border-sky-500/60 bg-sky-500/10 text-white" : "border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200")
                }
              >
                <span className="mr-2 text-xs text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                {b.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <article className="min-w-0">
        <h2 className="text-2xl font-bold text-white">{cur.title}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{cur.lead}</p>
        {cur.img && <Photo k={cur.img} alt={cur.title} className="mt-4 max-w-2xl" ratio="aspect-[16/8]" />}
        <div className="mt-5 space-y-5">
          {cur.sections.map((s) => (
            <section key={s.h}>
              <h3 className="mb-2 border-l-2 border-sky-500 pl-3 text-lg font-semibold text-slate-100">{s.h}</h3>
              {s.p.map((p, i) => (
                <p key={i} className="mb-2 text-sm leading-7 text-slate-300">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
        {cur.links && (
          <div className="mt-6 flex flex-wrap gap-2">
            {cur.links.map((l) => (
              <Link key={l.to} to={l.to} className="rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-sm text-sky-300 hover:border-sky-500">
                {l.label} →
              </Link>
            ))}
          </div>
        )}
        <p className="mt-8 text-xs text-slate-500">本专题为对公开信息的概括，不代表任何官方立场；涉及数字与日期请回到时间线、装备与点位页查看来源链接。</p>
      </article>
    </div>
  );
}

const CATS: Term["cat"][] = ["历史/法理", "两岸交流", "地理/法律", "政策/机制", "装备", "军演/行动", "机构/部队"];

function Glossary() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return GLOSSARY.filter((t) => (!cat || t.cat === cat) && (!k || (t.term + (t.en ?? "") + t.def).toLowerCase().includes(k)));
  }, [q, cat]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索名词，如 ADIZ、HIMARS、EDCA…"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none sm:w-72"
        />
        <FilterPill active={!cat} onClick={() => setCat("")}>
          全部 {GLOSSARY.length}
        </FilterPill>
        {CATS.map((c) => (
          <FilterPill key={c} active={cat === c} onClick={() => setCat(cat === c ? "" : c)}>
            {c}
          </FilterPill>
        ))}
      </div>
      <p className="mb-3 text-xs text-slate-500">共 {list.length} 条</p>
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((t) => (
          <Card key={t.term} className="!p-3.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-slate-100">{t.term}</h3>
              <span className="shrink-0 rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400">{t.cat}</span>
            </div>
            {t.en && <div className="text-xs italic text-slate-500">{t.en}</div>}
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{t.def}</p>
          </Card>
        ))}
        {list.length === 0 && <p className="py-10 text-center text-slate-500 md:col-span-2">没有匹配的名词</p>}
      </div>
    </div>
  );
}

function Gallery() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"" | "site" | "equip" | "other">("");
  const owners = useMemo(() => {
    const m: Record<string, { type: "site" | "equip"; slug: string; name: string }> = {};
    SITES.forEach((s) => s.img && (m[s.img] ??= { type: "site", slug: s.slug, name: s.name }));
    EQUIPMENT.forEach((e) => e.img && (m[e.img] ??= { type: "equip", slug: e.slug, name: e.name }));
    return m;
  }, []);
  const items = useMemo(() => {
    const k = q.trim().toLowerCase();
    return ALL_IMAGE_KEYS.map((key) => ({ key, o: owners[key], im: getImg(key)! })).filter(({ o, im }) => {
      const kindOk = !kind || (kind === "other" ? !o : o?.type === (kind === "site" ? "site" : "equip"));
      const text = ((o?.name ?? "") + im.title + im.author).toLowerCase();
      return kindOk && (!k || text.includes(k));
    });
  }, [q, kind, owners]);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="按名称、作者或文件名搜索"
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none sm:w-72"
        />
        {([["", "全部"], ["site", "点位"], ["equip", "装备"], ["other", "其他"]] as const).map(([v, l]) => (
          <FilterPill key={v} active={kind === v} onClick={() => setKind(v)}>
            {l}
          </FilterPill>
        ))}
      </div>
      <p className="mb-3 text-xs text-slate-500">共 {items.length} / {ALL_IMAGE_KEYS.length} 张。点击图片放大；署名与许可见图下方。</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(({ key, o }) => (
          <div key={key}>
            <Photo k={key} alt={o?.name ?? key} ratio="aspect-[4/3]" />
            {o ? (
              <Link to={`/${o.type === "site" ? "sites" : "equipment"}/${o.slug}`} className="mt-1 block truncate text-xs text-sky-400 hover:underline">
                {o.type === "site" ? "点位" : "装备"} · {o.name}
              </Link>
            ) : (
              <span className="mt-1 block text-xs text-slate-600">{key}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
