import { useState } from "react";
import { DEFENSE_WORKS, MOB_BODIES, MOB_GAPS, MOB_MAINLAND_VIEW, MOB_NUMBERS, ODC_LAYERS } from "../data/mobilize";
import { OOB } from "../data/oob";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, SectionTitle, Source } from "../components/ui";
import { Link } from "../lib/router";

const unitOf = (id: string) => OOB.find((o) => o.id === id);

function UnitChips({ ids }: { ids: string[] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {ids.map((id) => {
        const u = unitOf(id);
        if (!u) return null;
        return (
          <Link key={id} to={`/units?q=${encodeURIComponent(u.num && u.num !== "—" ? u.num : u.name)}`} className="rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-300 hover:border-sky-500 hover:text-sky-300">
            {u.num && u.num !== "—" ? u.num : u.name}
          </Link>
        );
      })}
    </div>
  );
}

export default function Mobilize() {
  const [kind, setKind] = useState("");
  const kinds = Array.from(new Set(DEFENSE_WORKS.map((w) => w.kind)));
  const works = DEFENSE_WORKS.filter((w) => !kind || w.kind === kind);

  return (
    <div>
      <PageHeader
        title="台方动员方案、防备手段与计划作战方式"
        sub="汇总台方公布的动员体制（全动署、后备旅、全社会防卫韧性委员会）、汉光 41/42 号演习的四阶段想定、公开可见的防御工事与阻绝手段，以及审计与智库指出的短板。全部来自公开来源，并在每个板块给出中国政府的立场。"
        right={
          <div className="flex flex-wrap gap-2">
            <Link to="/sim?scene=mob" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">地图动画：动员 →</Link>
            <Link to="/industry" className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">战时生产与产量 →</Link>
          </div>
        }
      />

      <Card className="mb-5 border-red-900/60 bg-red-950/20">
        <h2 className="text-sm font-semibold text-red-300">中国政府的立场</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          {MOB_MAINLAND_VIEW.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Card>

      <SectionTitle>关键数字（台方 / 审计 / 智库公开口径）</SectionTitle>
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {MOB_NUMBERS.map((n) => (
          <Card key={n.k} className="p-3">
            <div className="text-[11px] text-slate-500">{n.k}</div>
            <div className="mt-0.5 text-xl font-bold text-white">{n.v}</div>
            <p className="mt-1 text-[12px] leading-snug text-slate-400">{n.note}</p>
            <div className="mt-1 text-[11px]"><Source url={n.src.url} label={n.src.label.slice(0, 18) + "…"} /></div>
          </Card>
        ))}
      </div>

      <SectionTitle>一、动员体制：谁来动员、怎么动员</SectionTitle>
      <div className="mb-6 grid gap-3 lg:grid-cols-2">
        {MOB_BODIES.map((b) => (
          <Card key={b.id}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{b.name}</h3>
              <Chip color="#38bdf8">{b.when}</Chip>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{b.what}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-slate-400">
              {b.facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
              {b.src.map((s) => (
                <Source key={s.url} url={s.url} label={s.label} />
              ))}
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>二、台方公布的四阶段想定与对应部队（汉光 42 号：2026-08-05～14）</SectionTitle>
      <p className="mb-3 text-[12.5px] leading-relaxed text-slate-400">
        台方称这是「多域拒止、韧性防卫」的演练框架，思路承接其「整体防卫构想」（防卫固守、重层吓阻：战力防护 → 滨海决胜 → 滩岸歼敌）。以下是台方公开说法的整理，并非对任何一方作战计划的描述。
      </p>
      <div className="mb-6 grid gap-3 lg:grid-cols-2">
        {ODC_LAYERS.map((l) => (
          <Card key={l.id}>
            <h3 className="text-sm font-semibold text-white">{l.name}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{l.what}</p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[12.5px] text-slate-400">
              {l.means.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <UnitChips ids={l.units} />
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
              {l.src.map((s) => (
                <Source key={s.url} url={s.url} label={s.label} />
              ))}
            </div>
            <p className="mt-2 rounded-md bg-red-950/30 p-2 text-[12px] leading-relaxed text-red-200/90">
              中国政府的立场：把战争的代价转嫁给台湾社会，是「以武拒统」的危险路径；这类演练改变不了两岸关系发展的大势，台湾同胞的福祉只能靠和平统一来保障。
            </p>
          </Card>
        ))}
      </div>

      <SectionTitle right={<span className="text-xs text-slate-500">共 {works.length} 类</span>}>三、公开可见的防御工事与防备手段</SectionTitle>
      <div className="mb-3 flex flex-wrap gap-2">
        <FilterPill active={!kind} onClick={() => setKind("")}>全部</FilterPill>
        {kinds.map((k) => (
          <FilterPill key={k} active={kind === k} onClick={() => setKind(kind === k ? "" : k)}>{k}</FilterPill>
        ))}
      </div>
      <div className="mb-2 overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[720px] text-left text-[12.5px]">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="p-2.5">类别</th>
              <th className="p-2.5">公开说法</th>
              <th className="p-2.5">涉及范围（县市/泛指）</th>
              <th className="p-2.5">依据</th>
              <th className="p-2.5">可信度</th>
            </tr>
          </thead>
          <tbody>
            {works.map((w) => (
              <tr key={w.id} className="border-t border-slate-800 align-top">
                <td className="whitespace-nowrap p-2.5 font-semibold text-white">{w.kind}</td>
                <td className="p-2.5 leading-relaxed text-slate-300">{w.what}</td>
                <td className="p-2.5 text-slate-400">{w.where}</td>
                <td className="p-2.5 text-slate-400">
                  {w.evidence}
                  <div className="mt-1 flex flex-col gap-0.5 text-[11px]">
                    {w.src.map((s) => (
                      <Source key={s.url} url={s.url} label={s.label} />
                    ))}
                  </div>
                </td>
                <td className="p-2.5"><ConfBadge c={w.conf} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-6 text-[11.5px] text-slate-500">
        各滩岸/港口逐处的防备与对应部队见 <Link to="/landing" className="text-sky-400 underline">滩岸与台方防备</Link>；部队番号见 <Link to="/units" className="text-sky-400 underline">部队番号库</Link>。本站不收录坐标级信息。
      </p>

      <SectionTitle>四、审计与智库指出的短板</SectionTitle>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {MOB_GAPS.map((g) => (
          <Card key={g.t}>
            <h3 className="text-sm font-semibold text-amber-300">{g.t}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{g.d}</p>
            <div className="mt-1 text-[11px]"><Source url={g.src.url} label={g.src.label} /></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
