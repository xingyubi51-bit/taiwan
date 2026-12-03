import { ARSENALS, CIVIL_GEAR, CLUSTERS, DRONE_TIMELINE, DRONE_TYPES, INDUSTRY_MAINLAND_VIEW, INDUSTRY_RISKS, OUTPUT } from "../data/industry";
import { Card, Chip, ConfBadge, PageHeader, Photo, SectionTitle, Source } from "../components/ui";
import { Link } from "../lib/router";

const fmt = (n: number) => n.toLocaleString("en-US");

export default function Industry() {
  const t26 = DRONE_TYPES.reduce((a, d) => a + d.y26, 0);
  const t27 = DRONE_TYPES.reduce((a, d) => a + d.y27, 0);
  const max = Math.max(...DRONE_TYPES.map((d) => d.y27));

  return (
    <div>
      <PageHeader
        title="战时生产、廉价易损耗装备与产业分布"
        sub="整理台方公布的无人机采购目标、兵工厂战时增产演练、民间产业集群与公开可见的后备/民防端装备，并列出业界与智库指出的风险。产量均为目标或估算，地点只到县市/园区级。"
        right={
          <div className="flex flex-wrap gap-2">
            <Link to="/sim?scene=mob" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">地图动画：疏迁与生产 →</Link>
            <Link to="/mobilize" className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">动员方案 →</Link>
          </div>
        }
      />

      <Card className="mb-5 border-red-900/60 bg-red-950/20">
        <h2 className="text-sm font-semibold text-red-300">大陆方面的立场</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          {INDUSTRY_MAINLAND_VIEW.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Card>

      <SectionTitle>一、产量、目标与对照</SectionTitle>
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {OUTPUT.map((m) => (
          <Card key={m.k} className="p-3">
            <div className="flex items-center justify-between gap-1 text-[11px] text-slate-500">
              <span>{m.k}</span>
              <ConfBadge c={m.conf} />
            </div>
            <div className="mt-0.5 text-lg font-bold text-white">{m.v}</div>
            <p className="mt-1 text-[12px] leading-snug text-slate-400">{m.note}</p>
            <div className="mt-1 text-[11px]"><Source url={m.src.url} label={m.src.label.slice(0, 20) + "…"} /></div>
          </Card>
        ))}
      </div>

      <SectionTitle right={<span className="text-xs text-slate-500">2026：{fmt(t26)} 架 · 2027：{fmt(t27)} 架 · 合计 {fmt(t26 + t27)}</span>}>二、2026–2027 年 48,750 架无人机采购（军备局，A–E 五型）</SectionTitle>
      <Card className="mb-3">
        <div className="space-y-3">
          {DRONE_TYPES.map((d) => (
            <div key={d.t}>
              <div className="flex flex-wrap items-baseline gap-2 text-[13px]">
                <span className="font-semibold text-white">{d.t}</span>
                <span className="text-slate-400">{d.kind}</span>
                <span className="text-[11.5px] text-slate-500">{d.spec}</span>
              </div>
              <div className="mt-1 grid grid-cols-[3rem_1fr_5rem] items-center gap-2 text-[11px] text-slate-400">
                <span>2026</span>
                <div className="h-2.5 rounded bg-slate-800"><div className="h-2.5 rounded bg-sky-500" style={{ width: `${(d.y26 / max) * 100}%` }} /></div>
                <span className="text-right text-slate-300">{fmt(d.y26)}</span>
                <span>2027</span>
                <div className="h-2.5 rounded bg-slate-800"><div className="h-2.5 rounded bg-emerald-500" style={{ width: `${(d.y27 / max) * 100}%` }} /></div>
                <span className="text-right text-slate-300">{fmt(d.y27)}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
          招标要求全部在台湾制造与组装、严禁使用大陆零件。数据来源：美国商务部 trade.gov（2025-11-26）。
          <Source url="https://www.trade.gov/country-commercial-guides/taiwan-highly-automated-and-autonomous-systems" label="原文" />
        </p>
      </Card>

      <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
        <h3 className="mb-2 text-sm font-semibold text-white">预算与立法时间线</h3>
        <ol className="space-y-2 border-l border-slate-700 pl-4">
          {DRONE_TIMELINE.map((e) => (
            <li key={e.d + e.t.slice(0, 8)} className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-sky-500" />
              <div className="text-[12px] font-semibold text-sky-300">{e.d}</div>
              <p className="text-[12.5px] leading-relaxed text-slate-300">{e.t}</p>
              <div className="text-[11px]"><Source url={e.src.url} label={e.src.label} /></div>
            </li>
          ))}
        </ol>
      </div>

      <SectionTitle>三、军备局兵工厂：战时增产的「老底子」</SectionTitle>
      <div className="mb-6 grid gap-3 lg:grid-cols-2">
        {ARSENALS.map((a) => (
          <Card key={a.id}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{a.name}</h3>
              <Chip color="#22c55e">{a.place}</Chip>
            </div>
            <dl className="mt-2 space-y-1 text-[12.5px] leading-relaxed">
              <div><dt className="inline text-slate-500">产品：</dt><dd className="inline text-slate-300">{a.makes}</dd></div>
              <div><dt className="inline text-slate-500">动员/疏迁：</dt><dd className="inline text-slate-300">{a.mob}</dd></div>
            </dl>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px]">
              <Link to={`/units?q=${encodeURIComponent(a.name.replace("军备局生产制造中心", "").trim().slice(0, 6))}`} className="text-sky-400 underline">番号库条目</Link>
              <Source url={a.src.url} label={a.src.label} />
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>四、民间产业集群：谁在做「廉价、可替换」的平台</SectionTitle>
      <div className="mb-3 grid gap-3 lg:grid-cols-3">
        {CLUSTERS.slice(0, 3).map((c) => (
          <Card key={c.id}>
            <div className="flex items-center gap-2">
              <Chip color="#f59e0b">{c.area}</Chip>
              <h3 className="text-sm font-semibold text-white">{c.place}</h3>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-slate-300">
              {c.who.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p className="mt-2 text-[12px] leading-relaxed text-slate-400">{c.note}</p>
            <div className="mt-1 flex items-center gap-2 text-[11px]"><ConfBadge c={c.conf} /><Source url={c.src.url} label={c.src.label} /></div>
          </Card>
        ))}
      </div>
      <div className="mb-6 grid gap-3 lg:grid-cols-2">
        {CLUSTERS.slice(3).map((c) => (
          <Card key={c.id}>
            <div className="flex items-center gap-2">
              <Chip color="#a78bfa">{c.area}</Chip>
              <h3 className="text-sm font-semibold text-white">{c.place}</h3>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[12.5px] leading-relaxed text-slate-300">
              {c.who.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <p className="mt-2 text-[12px] leading-relaxed text-slate-400">{c.note}</p>
            <div className="mt-1 flex items-center gap-2 text-[11px]"><ConfBadge c={c.conf} /><Source url={c.src.url} label={c.src.label} /></div>
          </Card>
        ))}
        <div className="grid grid-cols-2 gap-3">
          <Photo k="tw-drone" alt="台湾卓越无人机海外商机联盟大会" note="台湾卓越无人机海外商机联盟大会师（台湾地区领导人办公室，CC BY 4.0）" />
          <Photo k="tw-aidc" alt="汉翔航空工业考察" note="台湾地区立法机构考察汉翔国防自主能量（Commons）" />
        </div>
      </div>

      <SectionTitle>五、后备与民防端：公开可见的装备与训练</SectionTitle>
      <Card className="mb-3 border-amber-900/50 bg-amber-950/10">
        <p className="text-[12.5px] leading-relaxed text-amber-100/90">
          说明：台方并未公布向平民大规模发放武器的计划。公开资料显示的是后备军人装备、民防与急救训练、以及无人机等「廉价可替换」平台的大批量采购。对平民真正「快速发放」的部分，公开口径集中在手册、训练与医疗。
        </p>
      </Card>
      <div className="mb-6 overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[640px] text-left text-[12.5px]">
          <thead className="bg-slate-900 text-slate-400">
            <tr><th className="p-2.5">项目</th><th className="p-2.5">说明</th><th className="p-2.5">规模</th><th className="p-2.5">来源</th></tr>
          </thead>
          <tbody>
            {CIVIL_GEAR.map((g) => (
              <tr key={g.item} className="border-t border-slate-800 align-top">
                <td className="whitespace-nowrap p-2.5 font-semibold text-white">{g.item}</td>
                <td className="p-2.5 leading-relaxed text-slate-300">{g.what}</td>
                <td className="p-2.5 text-slate-400">{g.scale}</td>
                <td className="p-2.5 text-[11px]"><Source url={g.src.url} label={g.src.label} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>六、公开讨论中的风险</SectionTitle>
      <div className="mb-6 grid gap-3 md:grid-cols-2">
        {INDUSTRY_RISKS.map((r) => (
          <Card key={r.t}>
            <h3 className="text-sm font-semibold text-amber-300">{r.t}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{r.d}</p>
            <div className="mt-1 text-[11px]"><Source url={r.src.url} label={r.src.label} /></div>
          </Card>
        ))}
      </div>
    </div>
  );
}
