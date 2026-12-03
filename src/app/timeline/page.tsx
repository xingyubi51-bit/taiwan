import Link from "next/link";
import type { Metadata } from "next";
import { EventGroups } from "@/components/EventList";
import { COUNTRIES, EVENT_KINDS, TIMELINE_START_YEAR } from "@/lib/constants";
import { listEvents, listSites } from "@/lib/data";

export const metadata: Metadata = { title: "时间线 (2016 起) · 台海态势" };
export const dynamic = "force-dynamic";

export default async function TimelinePage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string; kind?: string; year?: string }>;
}) {
  const sp = await searchParams;
  const year = sp.year ? Number(sp.year) : undefined;
  const [events, sites] = await Promise.all([
    listEvents({ country: sp.country, kind: sp.kind, year }),
    listSites({}),
  ]);
  const siteMap = Object.fromEntries(sites.map((s) => [s.id, { name: s.name, slug: s.slug }]));
  const href = (o: { country?: string; kind?: string; year?: number }) => {
    const c = "country" in o ? o.country : sp.country;
    const k = "kind" in o ? o.kind : sp.kind;
    const y = "year" in o ? o.year : year;
    const p = new URLSearchParams();
    if (c) p.set("country", c);
    if (k) p.set("kind", k);
    if (y) p.set("year", String(y));
    const s = p.toString();
    return `/timeline${s ? `?${s}` : ""}`;
  };
  const nowYear = new Date().getFullYear();
  const years = Array.from({ length: nowYear - TIMELINE_START_YEAR + 1 }, (_, i) => TIMELINE_START_YEAR + i);
  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 ${active ? "border-sky-500 bg-sky-500/10 text-sky-300" : "border-slate-700 text-slate-400 hover:text-white"}`;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-white">政策 · 发言 · 军售 · 军事动向 时间线</h1>
        <p className="mt-1 text-sm text-slate-400">自 {TIMELINE_START_YEAR} 年起。共 {events.length} 条（当前筛选）。</p>
      </div>
      <div className="space-y-2 text-xs">
        <div className="flex flex-wrap gap-2">
          <Link href={href({ country: undefined })} className={chip(!sp.country)}>全部主体</Link>
          {Object.entries(COUNTRIES).map(([k, v]) => (
            <Link key={k} href={href({ country: k })} className={chip(sp.country === k)}>{v.label}</Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={href({ kind: undefined })} className={chip(!sp.kind)}>全部类型</Link>
          {Object.entries(EVENT_KINDS).map(([k, v]) => (
            <Link key={k} href={href({ kind: k })} className={chip(sp.kind === k)}>{v}</Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={href({ year: undefined })} className={chip(!year)}>全部年份</Link>
          {years.map((y) => (
            <Link key={y} href={href({ year: y })} className={chip(year === y)}>{y}</Link>
          ))}
        </div>
      </div>
      <EventGroups events={events} siteMap={siteMap} />
    </div>
  );
}
