import { useMemo } from "react";
import { COUNTRY_INFO } from "../data/countries";
import { COUNTRIES, SITE_TYPES } from "../data/core";
import { EQUIPMENT } from "../data/equipment";
import { DRILLS } from "../data/stats";
import { Link } from "../lib/router";
import { mergedEvents, mergedSites, useCustom } from "../lib/store";
import { AffBadge, Card, Chip, ConfBadge, EventList, PageHeader, Photo, SectionTitle, StatusBadge } from "../components/ui";

const HERO: Record<string, string | undefined> = { US: "nmesis", JP: "type12", TW: "hero-yushan", CN: undefined };

export default function CountryPage({ code }: { code: "US" | "JP" | "CN" | "TW" }) {
  const info = COUNTRY_INFO[code];
  const custom = useCustom();
  const events = useMemo(() => mergedEvents(custom).filter((e) => e.country === code), [custom, code]);
  const sites = useMemo(() => mergedSites(custom).filter((s) => s.affiliation === code), [custom, code]);
  const equip = EQUIPMENT.filter((e) => e.operator === code);
  const color = COUNTRIES[code].color;

  return (
    <div>
      <PageHeader title={info.title} sub={info.subtitle} right={<span className="hidden h-1.5 w-24 rounded-full sm:block" style={{ background: color }} />} />

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-slate-100">法律与政策框架</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {info.framework.map((f) => (
                <Card key={f.title} className="!p-3.5">
                  <div className="text-sm font-semibold" style={{ color }}>{f.title}</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{f.body}</p>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-semibold text-slate-100">最新动向 · 2025–2026</h2>
            <ul className="space-y-2">
              {info.now.map((n, i) => (
                <li key={i} className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3 text-sm leading-relaxed text-slate-200">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </section>

          {code === "CN" && (
            <section>
              <h2 className="mb-3 text-lg font-semibold text-slate-100">环台大规模演习对照</h2>
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-900 text-xs text-slate-400">
                    <tr>
                      <th className="px-3 py-2">演习</th>
                      <th className="px-3 py-2">日期</th>
                      <th className="px-3 py-2">军机</th>
                      <th className="px-3 py-2">舰艇</th>
                      <th className="px-3 py-2">要点</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {DRILLS.map((d) => (
                      <tr key={d.name} className="align-top hover:bg-slate-900/50">
                        <td className="px-3 py-2 font-medium text-slate-100">{d.name}</td>
                        <td className="whitespace-nowrap px-3 py-2 text-slate-400">{d.date}</td>
                        <td className="px-3 py-2 text-slate-300">{d.aircraft}</td>
                        <td className="px-3 py-2 text-slate-300">{d.ships}</td>
                        <td className="px-3 py-2 text-[13px] text-slate-400">
                          {d.notes} <ConfBadge c={d.confidence} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-slate-500">各来源统计口径不同（台湾地区防务部门通报、ASPI、ISW、路透），数字仅供对照。</p>
            </section>
          )}

          <section>
            <SectionTitle>时间线（{events.length}）</SectionTitle>
            <EventList events={events.slice(0, 14)} showSite />
            <Link to={`/timeline?country=${code}`} className="mt-3 inline-block text-sm text-sky-400 underline">查看 {info.title} 全部事件 →</Link>
          </section>
        </div>

        <aside className="space-y-4">
          <Photo k={HERO[code]} alt={info.title + " · 图片"} />
          <Card>
            <h3 className="mb-3 text-sm font-semibold text-slate-200">关键事实</h3>
            <dl className="space-y-2">
              {info.facts.map((f) => (
                <div key={f.label} className="flex items-start justify-between gap-3 border-b border-slate-800/70 pb-2 last:border-0">
                  <dt className="text-xs text-slate-400">{f.label}</dt>
                  <dd className="text-right text-sm font-medium text-slate-100">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card>
            <h3 className="mb-2 text-sm font-semibold text-slate-200">后续观察点</h3>
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-slate-300">
              {info.watch.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </Card>
          {sites.length > 0 && code !== "TW" && (
            <Card>
              <h3 className="mb-2 text-sm font-semibold text-slate-200">相关点位 ({sites.length})</h3>
              <ul className="max-h-72 space-y-0.5 overflow-y-auto pr-1">
                {sites.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/sites/${s.slug}`} className="flex items-center justify-between gap-2 rounded px-2 py-1.5 text-sm hover:bg-slate-800">
                      <span className="truncate text-slate-200">{s.name}</span>
                      <span className="shrink-0 text-xs text-slate-500">{SITE_TYPES[s.type]?.icon}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to={`/sites?aff=${code}`} className="mt-2 inline-block text-xs text-sky-400 underline">在列表中筛选 →</Link>
            </Card>
          )}
          {equip.length > 0 && code !== "TW" && (
            <Card>
              <h3 className="mb-2 text-sm font-semibold text-slate-200">相关装备</h3>
              <ul className="space-y-1">
                {equip.map((e) => (
                  <li key={e.slug}>
                    <Link to={`/equipment/${e.slug}`} className="flex items-center justify-between gap-2 rounded px-2 py-1.5 text-sm hover:bg-slate-800">
                      <span className="truncate text-slate-200">{e.name}</span>
                      <StatusBadge s={e.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {code === "CN" && (
            <Card>
              <Chip color="#f59e0b">说明</Chip>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                本站不标注解放军具体营区位置，仅整理已公开的政策、演习与官方/媒体通报数据。解放军装备与兵力数量多为外部估算，请参阅各来源链接。
              </p>
              <div className="mt-2"><AffBadge a="TW" /></div>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
