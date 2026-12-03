import Link from "next/link";
import type { Metadata } from "next";
import { AffBadge, ConfBadge, TypeBadge } from "@/components/Badges";
import { AFFILIATIONS, SITE_TYPES } from "@/lib/constants";
import { listSites, listUnits } from "@/lib/data";

export const metadata: Metadata = { title: "点位 / 部署 · 台海态势" };
export const dynamic = "force-dynamic";

export default async function SitesPage({ searchParams }: { searchParams: Promise<{ aff?: string; type?: string }> }) {
  const { aff, type } = await searchParams;
  const [sites, units] = await Promise.all([listSites({ affiliation: aff, type }), listUnits(aff)]);
  const href = (a?: string, t?: string) => {
    const p = new URLSearchParams();
    if (a) p.set("aff", a);
    if (t) p.set("type", t);
    const s = p.toString();
    return `/sites${s ? `?${s}` : ""}`;
  };
  const unitCount = new Map<string, number>();
  for (const u of units) if (u.siteSlug) unitCount.set(u.siteSlug, (unitCount.get(u.siteSlug) ?? 0) + 1);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-white">点位 / 兵力部署 / 防线</h1>
        <p className="mt-1 text-sm text-slate-400">
          共 {sites.length} 个点位。点击进入独立页面查看驻军、装备布置、记录与照片/视频，也可在 <Link href="/map" className="text-sky-400 hover:underline">3D 地图</Link> 中查看。
        </p>
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        <Link href={href(undefined, type)} className={`rounded-full border px-3 py-1 ${!aff ? "border-sky-500 bg-sky-500/10 text-sky-300" : "border-slate-700 text-slate-400"}`}>全部阵营</Link>
        {Object.entries(AFFILIATIONS).map(([k, v]) => (
          <Link key={k} href={href(k, type)} className={`rounded-full border px-3 py-1 ${aff === k ? "border-sky-500 bg-sky-500/10 text-sky-300" : "border-slate-700 text-slate-400"}`}>
            {v.label}
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        <Link href={href(aff)} className={`rounded-full border px-3 py-1 ${!type ? "border-emerald-500 text-emerald-300" : "border-slate-700 text-slate-400"}`}>全部类型</Link>
        {Object.entries(SITE_TYPES).map(([k, v]) => (
          <Link key={k} href={href(aff, k)} className={`rounded-full border px-3 py-1 ${type === k ? "border-emerald-500 text-emerald-300" : "border-slate-700 text-slate-400"}`}>
            {v}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="p-3">名称</th>
              <th className="p-3">阵营</th>
              <th className="p-3">类型</th>
              <th className="p-3">地区</th>
              <th className="p-3">部队数</th>
              <th className="p-3">可信度</th>
              <th className="p-3">地图</th>
            </tr>
          </thead>
          <tbody>
            {sites.map((s) => (
              <tr key={s.id} className="border-t border-slate-800 hover:bg-slate-900/60">
                <td className="p-3">
                  <Link href={`/sites/${s.slug}`} className="font-medium text-sky-300 hover:underline">{s.name}</Link>
                  <div className="max-w-md truncate text-xs text-slate-500">{s.summary}</div>
                </td>
                <td className="p-3"><AffBadge value={s.affiliation} /></td>
                <td className="p-3"><TypeBadge value={s.type} /></td>
                <td className="p-3 text-slate-400">{s.region}</td>
                <td className="p-3 text-slate-400">{unitCount.get(s.slug) ?? 0}</td>
                <td className="p-3"><ConfBadge value={s.confidence} /></td>
                <td className="p-3"><Link href={`/map?site=${s.slug}`} className="text-emerald-400 hover:underline">定位 →</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
