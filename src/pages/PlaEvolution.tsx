import { useState } from "react";
import { EVO_ADIZ, EVO_ADIZ_NOTE, EVO_COMPARE, EVO_ERAS, EVO_OPS, EVO_ROWS, EVO_TRIPLE } from "../data/plaEvolution";
import { Card, Chip, ConfBadge, FilterPill, SectionTitle, Source } from "../components/ui";
import { cn } from "../utils/cn";

export default function PlaEvolution() {
  const [branch, setBranch] = useState<string>("");
  const rows = branch ? EVO_ROWS.filter((r) => r.branch === branch) : EVO_ROWS;
  const max = Math.max(...EVO_ADIZ.map((d) => d.n));

  return (
    <div>
      <Card className="mb-4 border-emerald-900/50 bg-emerald-950/10 text-[13px] leading-relaxed text-slate-300">
        <b className="text-emerald-300">第七批 · 近十年的组成、架构与侧重变化：</b>
        把 2015 年前后（军区体制）到 2026 年按五个时期、八个军种与领域排成一张矩阵，再附 2015→2026 的量化对照、逐年军机架次与历次大型演训的官方科目。
        官方表述保留原文；智库与评论员的判断单独标注归属；非官方统计的口径在备注中说明。
      </Card>

      <SectionTitle>时期 × 军种矩阵</SectionTitle>
      <div className="mb-3 flex flex-wrap gap-2">
        <FilterPill active={!branch} onClick={() => setBranch("")}>全部军种</FilterPill>
        {EVO_ROWS.map((r) => (
          <FilterPill key={r.branch} active={branch === r.branch} color={r.color} onClick={() => setBranch(branch === r.branch ? "" : r.branch)}>
            {r.branch}
          </FilterPill>
        ))}
      </div>

      {/* 桌面：矩阵；移动：纵向时间线 */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-800 lg:block">
        <table className="w-full min-w-[1100px] border-collapse text-left text-[12px]">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="sticky left-0 z-10 w-28 bg-slate-900 px-3 py-2 font-medium">军种 / 领域</th>
              {EVO_ERAS.map((e) => (
                <th key={e.k} className="px-3 py-2 font-medium">
                  <div className="text-slate-200">{e.label}</div>
                  <div className="text-[11px] font-normal text-slate-500">{e.sub}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.branch} className="border-t border-slate-800 align-top">
                <td className="sticky left-0 bg-slate-950 px-3 py-3">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-100">
                    <span className="h-2 w-2 rounded-full" style={{ background: r.color }} />
                    {r.branch}
                  </div>
                  <p className="mt-2 text-[11px] leading-snug text-slate-500">{r.takeaway}</p>
                </td>
                {EVO_ERAS.map((e) => (
                  <td key={e.k} className="px-3 py-3 leading-relaxed text-slate-300">{r.cells[e.k]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-4 lg:hidden">
        {rows.map((r) => (
          <Card key={r.branch}>
            <div className="flex items-center gap-2 font-semibold text-slate-100">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} />
              {r.branch}
            </div>
            <p className="mt-1 text-[12px] text-slate-400">{r.takeaway}</p>
            <ol className="mt-3 space-y-3 border-l border-slate-700 pl-4">
              {EVO_ERAS.map((e) => (
                <li key={e.k} className="relative">
                  <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full" style={{ background: r.color }} />
                  <div className="text-xs font-semibold text-slate-200">{e.label} <span className="font-normal text-slate-500">· {e.sub}</span></div>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">{r.cells[e.k]}</p>
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </div>

      <SectionTitle>2015 前后 → 2026：量化对照</SectionTitle>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2 font-medium">项目</th>
              <th className="px-3 py-2 font-medium">2015 前后</th>
              <th className="px-3 py-2 font-medium">2026</th>
              <th className="px-3 py-2 font-medium">说明</th>
              <th className="px-3 py-2 font-medium">可信度 · 来源</th>
            </tr>
          </thead>
          <tbody>
            {EVO_COMPARE.map((c) => (
              <tr key={c.item} className="border-t border-slate-800 align-top">
                <td className="px-3 py-2 font-medium text-slate-100">{c.item}</td>
                <td className="px-3 py-2 text-slate-400">{c.before}</td>
                <td className="px-3 py-2 text-emerald-300">{c.after}</td>
                <td className="px-3 py-2 text-[12px] leading-relaxed text-slate-400">{c.note}</td>
                <td className="px-3 py-2 text-[12px]">
                  <ConfBadge c={c.conf} />
                  <div className="mt-1 text-slate-500">{c.src}</div>
                  <Source url={c.url} label="链接" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">「2026 年」中的舰艇、飞机数量多来自维基与社区整理，口径不一，不是中国政府公布的数字。</p>

      <SectionTitle>台方公布的解放军军机进入其「识别区」数（逐年）</SectionTitle>
      <Card>
        <div className="space-y-2">
          {EVO_ADIZ.map((d) => (
            <div key={d.year} className="flex items-center gap-3">
              <div className="w-10 font-mono text-xs text-slate-400">{d.year}</div>
              <div className="h-5 flex-1 overflow-hidden rounded bg-slate-800/70">
                <div className="h-full rounded bg-gradient-to-r from-sky-600 to-emerald-500" style={{ width: `${(d.n / max) * 100}%` }} />
              </div>
              <div className="w-14 text-right font-mono text-sm text-slate-100">{d.n.toLocaleString()}</div>
              <div className="hidden w-52 text-[11px] text-slate-500 md:block">{d.note}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[12px] leading-relaxed text-slate-400">{EVO_ADIZ_NOTE}</p>
      </Card>

      <SectionTitle>历次大型演训：官方科目、规模与解读</SectionTitle>
      <div className="space-y-3">
        {EVO_OPS.map((o) => (
          <Card key={o.name}>
            <div className="flex flex-wrap items-center gap-2">
              <Chip color="#ef4444">{o.date}</Chip>
              <h3 className="text-base font-semibold text-slate-100">{o.name}</h3>
              <span className="ml-auto"><Source url={o.url} label="来源" /></span>
            </div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div>
                <div className="text-[11px] font-medium text-red-300">东部战区公布的科目</div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">{o.official}</p>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">规模（台方通报或智库统计，非中国政府数据）</div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-400">{o.scale}</p>
              </div>
              <div>
                <div className="text-[11px] font-medium text-emerald-300">中国方面的解读（国防部、专家、评论员）</div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">{o.officialView}</p>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">外界观察</div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-400">{o.outsideView}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>「登 / 打 / 封」：侧重方式的一种分析框架</SectionTitle>
      <div className="grid gap-3 md:grid-cols-3">
        {EVO_TRIPLE.map((t) => (
          <Card key={t.k} className={cn("p-4")}>
            <div className="text-3xl font-bold text-sky-300">{t.k}</div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{t.text}</p>
          </Card>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">来源：观察者网专栏作者晨枫（2025-04-03）与知乎评论整理，属民间军事评论，不代表中国政府；官方表述始终是「针对『台独』分裂势力和外部干涉势力」。</p>
    </div>
  );
}
