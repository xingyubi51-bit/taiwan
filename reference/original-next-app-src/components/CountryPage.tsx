import Link from "next/link";
import { AffBadge, ConfBadge, TypeBadge } from "@/components/Badges";
import { EquipmentCard } from "@/components/EquipmentCard";
import { EventItem } from "@/components/EventList";
import { FullUrl } from "@/components/FullUrl";
import { listEquipment, listEvents, listSites, listUnits } from "@/lib/data";

export type PolicyPoint = { title: string; body: string };

export async function CountryPage({
  code,
  path,
  title,
  intro,
  policyTitle,
  points,
  baseTitle,
}: {
  code: "US" | "JP";
  path: string;
  title: string;
  intro: string;
  policyTitle: string;
  points: PolicyPoint[];
  baseTitle: string;
}) {
  const [key, events, sites, units, equipment, allSites] = await Promise.all([
    Promise.resolve(code),
    listEvents({ country: code }),
    listSites({ affiliation: code }),
    listUnits(code),
    listEquipment({ operator: code }),
    listSites({}),
  ]);
  const siteMap = Object.fromEntries(allSites.map((s) => [s.id, { name: s.name, slug: s.slug }]));
  const important = events.filter((e) => e.importance >= 3).slice(0, 8);
  const byRegion = new Map<string, typeof sites>();
  for (const s of sites) byRegion.set(s.region ?? "其他", [...(byRegion.get(s.region ?? "其他") ?? []), s]);
  const unitsBySite = new Map<string, typeof units>();
  for (const u of units) if (u.siteSlug) unitsBySite.set(u.siteSlug, [...(unitsBySite.get(u.siteSlug) ?? []), u]);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-8">
      <header>
        <AffBadge value={key} />
        <h1 className="mt-2 text-3xl font-bold text-white">{title}</h1>
        <p className="mt-2 max-w-3xl leading-7 text-slate-300">{intro}</p>
        <div className="mt-2 text-xs text-slate-500">
          本页网址：<FullUrl path={path} />
        </div>
        <div className="mt-3 flex gap-3 text-sm">
          <Link href="/map" className="rounded bg-sky-500 px-3 py-1.5 font-medium text-slate-950 hover:bg-sky-400">在 3D 地图查看</Link>
          <Link href={`/timeline?country=${code}`} className="rounded border border-slate-600 px-3 py-1.5 hover:bg-slate-800">完整时间线</Link>
        </div>
      </header>

      <section>
        <h2 className="mb-3 text-xl font-semibold text-white">{policyTitle}</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {points.map((p) => (
            <div key={p.title} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <h3 className="font-medium text-sky-300">{p.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-300">{p.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">以上为概括性示例文字，请以官方文件与权威来源为准，并在「数据录入」中补充细化。</p>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold text-white">重要动向</h2>
        <ul className="space-y-2.5">
          {important.map((e) => (
            <EventItem key={e.id} e={e} siteName={e.siteId ? siteMap[e.siteId]?.name : undefined} siteSlug={e.siteId ? siteMap[e.siteId]?.slug : undefined} />
          ))}
        </ul>
        <Link href={`/timeline?country=${code}`} className="mt-3 inline-block text-sm text-sky-400 hover:underline">
          查看全部 {events.length} 条 →
        </Link>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold text-white">{baseTitle}</h2>
        <div className="space-y-6">
          {[...byRegion.entries()].map(([region, list]) => (
            <div key={region}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">{region}</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {list.map((s) => (
                  <div key={s.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Link href={`/sites/${s.slug}`} className="font-medium text-white hover:text-sky-300">{s.name}</Link>
                      <TypeBadge value={s.type} />
                      <ConfBadge value={s.confidence} />
                    </div>
                    {s.summary && <p className="mt-1 text-sm text-slate-400">{s.summary}</p>}
                    {(unitsBySite.get(s.slug) ?? []).length > 0 && (
                      <ul className="mt-2 space-y-0.5 text-xs text-slate-300">
                        {(unitsBySite.get(s.slug) ?? []).map((u) => (
                          <li key={u.unit.id}>
                            • {u.unit.name}
                            {u.unit.equipmentSummary && <span className="text-slate-500">（{u.unit.equipmentSummary}）</span>}
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href={`/map?site=${s.slug}`} className="mt-2 inline-block text-xs text-emerald-400 hover:underline">📍 地图定位</Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold text-white">重要装备与能力</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {equipment.map((e) => (
            <EquipmentCard key={e.id} e={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
