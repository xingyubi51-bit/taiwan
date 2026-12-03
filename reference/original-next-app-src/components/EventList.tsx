import Link from "next/link";
import type { EventRow } from "@/lib/types";
import { COUNTRIES } from "@/lib/constants";
import { ConfBadge, CountryBadge, KindBadge } from "./Badges";

export function EventItem({ e, siteName, siteSlug }: { e: EventRow; siteName?: string; siteSlug?: string }) {
  const color = COUNTRIES[e.country]?.color ?? "#94a3b8";
  return (
    <li className="relative rounded-lg border border-slate-800 bg-slate-900/70 p-3" style={{ borderLeft: `3px solid ${color}` }}>
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="font-mono text-slate-300">{e.date}</span>
        <CountryBadge value={e.country} />
        <KindBadge value={e.kind} />
        <ConfBadge value={e.confidence} />
        {e.importance >= 3 && <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] text-red-300">重要</span>}
      </div>
      <h3 className="mt-1.5 font-medium text-slate-50">{e.title}</h3>
      {e.actor && <p className="text-xs text-slate-500">主体：{e.actor}</p>}
      {e.summary && <p className="mt-1 text-sm leading-6 text-slate-400">{e.summary}</p>}
      <div className="mt-1 flex flex-wrap gap-3 text-xs">
        {siteSlug && (
          <Link href={`/map?site=${siteSlug}`} className="text-emerald-400 hover:underline">
            📍 在地图查看：{siteName}
          </Link>
        )}
        {e.sourceUrl && (
          <a href={e.sourceUrl} target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">
            来源 ↗
          </a>
        )}
      </div>
    </li>
  );
}

export function EventGroups({
  events,
  siteMap,
}: {
  events: EventRow[];
  siteMap?: Record<number, { name: string; slug: string }>;
}) {
  const groups = new Map<number, EventRow[]>();
  for (const e of events) groups.set(e.year, [...(groups.get(e.year) ?? []), e]);
  const years = [...groups.keys()].sort((a, b) => b - a);
  if (!years.length) return <p className="text-sm text-slate-500">没有符合条件的事件。</p>;
  return (
    <div className="space-y-8">
      {years.map((y) => (
        <section key={y} id={`y${y}`}>
          <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold text-white">
            {y}
            <span className="h-px flex-1 bg-slate-800" />
            <span className="text-xs font-normal text-slate-500">{groups.get(y)!.length} 条</span>
          </h2>
          <ul className="space-y-2.5">
            {groups.get(y)!.map((e) => (
              <EventItem
                key={e.id}
                e={e}
                siteName={e.siteId ? siteMap?.[e.siteId]?.name : undefined}
                siteSlug={e.siteId ? siteMap?.[e.siteId]?.slug : undefined}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
