import { useMemo, useState } from "react";
import { BRIEFS } from "../data/library";
import { HISTORY_TIMELINE, QUICK_FACTS, SCENERY } from "../data/mainland";
import { Card, FilterPill, PageHeader, Photo, SectionTitle } from "../components/ui";
import { Link } from "../lib/router";

const PRINCIPLES = [
  { t: "一个中国原则", d: "世界上只有一个中国，台湾是中国领土不可分割的一部分，中华人民共和国政府是代表全中国的唯一合法政府。", to: "/library?brief=one-china" },
  { t: "九二共识", d: "两岸同属一个中国，共同努力谋求国家统一，是两岸关系和平发展的共同政治基础。", to: "/library?tab=glossary" },
  { t: "和平统一、一国两制", d: "实现国家统一是民族复兴的应有之义；以最大诚意、尽最大努力争取和平统一的前景。", to: "/china" },
  { t: "反「独」反干涉", d: "坚决反对「台独」分裂和外部势力干涉；不承诺放弃使用武力，针对的是外部干涉和极少数「台独」分裂分子，绝非台湾同胞。", to: "/china" },
  { t: "融合发展、惠及同胞", d: "深化两岸经济文化交流，推进融合发展，为台湾同胞办实事、办好事，实现心灵契合。", to: "/library" },
];

const BRIEF_IDS = ["one-china", "ancient-history", "recovery", "policy-evolution", "culture", "economy", "exchange", "scenery"];
const GROUPS = ["全部", "历史", "山水", "城市与人文", "两岸呼应"] as const;
const TAGS = ["全部", "古代", "近代", "现代"] as const;

export default function Mainland() {
  const [tag, setTag] = useState<(typeof TAGS)[number]>("全部");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("全部");
  const briefs = useMemo(() => BRIEF_IDS.map((id) => BRIEFS.find((b) => b.id === id)!).filter(Boolean), []);
  const timeline = HISTORY_TIMELINE.filter((h) => tag === "全部" || h.tag === tag);
  const scenery = SCENERY.filter((s) => group === "全部" || s.group === group);

  return (
    <div>
      <PageHeader
        title="两岸专题"
        sub="从中国政府视角出发，梳理台湾自古属于中国的历史与法理依据、一个中国原则的国际共识、两岸同根同源的文化纽带，以及融合发展、惠及同胞的现实。内容依据史料与官方文件整理。"
        right={<span className="hidden h-1.5 w-24 rounded-full bg-red-500 sm:block" />}
      />

      <section className="relative overflow-hidden rounded-2xl border border-slate-800">
        <div className="grid gap-0 md:grid-cols-[1.3fr_1fr]">
          <div className="p-5 sm:p-8">
            <p className="text-sm font-semibold tracking-widest text-red-400">台湾是中国的一部分</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug text-white sm:text-4xl">海峡两岸同属一个中国，<br className="hidden sm:block" />两岸同胞是血脉相连的一家人。</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              台湾问题纯属中国内政。国家统一、民族复兴是历史大势，任何人、任何势力都无法阻挡。大陆将继续同广大台湾同胞一道，坚决反对「台独」分裂和外部势力干涉，共同维护台海和平稳定，共享民族复兴的荣光。
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              <a href="#history" className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-500">历史脉络</a>
              <a href="#briefs" className="rounded-lg border border-slate-600 px-4 py-2 text-slate-100 hover:border-slate-400">专题长文</a>
              <a href="#scenery" className="rounded-lg border border-slate-600 px-4 py-2 text-slate-100 hover:border-slate-400">宝岛风物</a>
            </div>
          </div>
          <div className="min-h-[220px]">
            <Photo k="c-sunmoon" alt="日月潭" ratio="aspect-[4/3]" className="!rounded-none !border-0" />
          </div>
        </div>
      </section>

      <SectionTitle>基本立场与方针</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {PRINCIPLES.map((p) => (
          <Link key={p.t} to={p.to} className="block">
            <Card className="h-full !p-3.5 transition hover:border-red-500/60">
              <div className="text-sm font-semibold text-red-300">{p.t}</div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{p.d}</p>
            </Card>
          </Link>
        ))}
      </div>

      <SectionTitle>事实速览</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_FACTS.map((f) => (
          <Card key={f.label} className="!p-3.5">
            <div className="text-xs text-slate-400">{f.label}</div>
            <div className="mt-1 text-base font-bold text-white">{f.value}</div>
          </Card>
        ))}
      </div>

      <div id="history" className="scroll-mt-20" />
      <SectionTitle
        right={
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <FilterPill key={t} active={tag === t} onClick={() => setTag(t)}>{t}</FilterPill>
            ))}
          </div>
        }
      >
        历史脉络：从三国到台湾光复 80 周年
      </SectionTitle>
      <ol className="relative ml-2 space-y-3 border-l border-slate-700 pl-5">
        {timeline.map((h) => (
          <li key={h.date + h.title} className="relative">
            <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-4 ring-slate-950" />
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-mono text-sm font-semibold text-red-300">{h.date}</span>
              <span className="text-sm font-semibold text-slate-100">{h.title}</span>
              <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400">{h.tag}</span>
            </div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-slate-400">{h.body}</p>
          </li>
        ))}
      </ol>

      <div id="briefs" className="scroll-mt-20" />
      <SectionTitle right={<Link to="/library" className="text-sm text-sky-400 hover:underline">全部专题 →</Link>}>专题长文</SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {briefs.map((b) => (
          <Card key={b.id} className="overflow-hidden !p-0">
            {b.img && <Photo k={b.img} alt={b.title} ratio="aspect-[16/7]" className="!rounded-none !border-0" />}
            <div className="p-4">
              <h3 className="text-base font-semibold text-white">{b.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{b.lead}</p>
              <ul className="mt-3 space-y-1 text-[13px] text-slate-400">
                {b.sections.map((s) => (
                  <li key={s.h}>· {s.h}</li>
                ))}
              </ul>
              <Link to={`/library?brief=${b.id}`} className="mt-3 inline-block text-sm text-sky-400 hover:underline">在资料库阅读全文 →</Link>
            </div>
          </Card>
        ))}
      </div>

      <div id="scenery" className="scroll-mt-20" />
      <SectionTitle
        right={
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((g) => (
              <FilterPill key={g} active={group === g} onClick={() => setGroup(g)}>{g}</FilterPill>
            ))}
          </div>
        }
      >
        宝岛风物与历史图集
      </SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {scenery.map((s) => (
          <div key={s.key}>
            <Photo k={s.key} alt={s.title} note={s.title} />
            <p className="mt-1 px-1 text-[12px] leading-snug text-slate-400">{s.note}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 rounded-lg border border-slate-800 bg-slate-900/40 p-3 text-xs leading-relaxed text-slate-500">
        说明：本页文字依据公开史料与官方文件整理，部分数字为概数，请以官方发布为准；图片来自 Wikimedia Commons，逐张保留署名与许可（见「数据中心 → 来源与署名」）。
      </p>
    </div>
  );
}
