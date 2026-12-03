import Link from "next/link";
import type { Metadata } from "next";
import { EquipmentCard } from "@/components/EquipmentCard";
import { AFFILIATIONS } from "@/lib/constants";
import { listEquipment } from "@/lib/data";

export const metadata: Metadata = { title: "装备 · 台海态势" };
export const dynamic = "force-dynamic";

export default async function EquipmentPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string; operator?: string }>;
}) {
  const sp = await searchParams;
  const operator = sp.operator && sp.operator !== "all" ? sp.operator : sp.operator === "all" ? undefined : "TW";
  const tier = sp.tier === "conventional" || sp.tier === "special" ? sp.tier : undefined;
  const list = await listEquipment({ operator, tier });
  const href = (t?: string, o?: string) => {
    const p = new URLSearchParams();
    if (t) p.set("tier", t);
    p.set("operator", o ?? "all");
    return `/equipment?${p.toString()}`;
  };
  const cur = operator ?? "all";

  const tabs: [string | undefined, string][] = [
    [undefined, "全部"],
    ["conventional", "常规装备"],
    ["special", "特殊 · 战局关键装备"],
  ];

  const totalOrdered = list.reduce((a, e) => a + (e.orderedQty ?? 0), 0);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-white">装备：采购 · 到货 · 布置</h1>
        <p className="mt-1 text-sm text-slate-400">
          常规装备与对战局可能有重要影响的特殊装备。每项装备页面包含采购进度、到货记录、已知布置地点（可在地图定位）、记录与照片/视频。
        </p>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {tabs.map(([t, label]) => (
          <Link key={label} href={href(t, cur)} className={`rounded-full border px-3 py-1 ${tier === t ? "border-sky-500 bg-sky-500/10 text-sky-300" : "border-slate-700 text-slate-400"}`}>
            {label}
          </Link>
        ))}
        <span className="mx-2 border-l border-slate-700" />
        <Link href={href(tier, "all")} className={`rounded-full border px-3 py-1 ${cur === "all" ? "border-emerald-500 text-emerald-300" : "border-slate-700 text-slate-400"}`}>全部使用方</Link>
        {Object.entries(AFFILIATIONS).map(([k, v]) => (
          <Link key={k} href={href(tier, k)} className={`rounded-full border px-3 py-1 ${cur === k ? "border-emerald-500 text-emerald-300" : "border-slate-700 text-slate-400"}`}>
            {v.label}
          </Link>
        ))}
      </div>
      <p className="text-xs text-slate-500">
        共 {list.length} 项 · 订购数量合计 {totalOrdered}（不同装备单位不同，仅供参考）
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((e) => (
          <EquipmentCard key={e.id} e={e} />
        ))}
      </div>
    </div>
  );
}
