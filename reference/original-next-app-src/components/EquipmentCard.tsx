import Link from "next/link";
import type { EquipmentRow } from "@/lib/types";
import { AffBadge, ConfBadge, StatusBadge, TierBadge } from "./Badges";

export function Progress({ ordered, delivered }: { ordered?: number | null; delivered?: number | null }) {
  if (!ordered) return <div className="text-xs text-slate-500">数量待补充</div>;
  const d = delivered ?? 0;
  const pct = Math.min(100, Math.round((d / ordered) * 100));
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-400">
        <span>
          已交付 <b className="text-slate-100">{d}</b> / 订购 <b className="text-slate-100">{ordered}</b>
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function EquipmentCard({ e }: { e: EquipmentRow }) {
  return (
    <Link
      href={`/equipment/${e.slug}`}
      className="block rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-sky-600 hover:bg-slate-900"
    >
      <div className="mb-2 flex flex-wrap gap-1.5">
        <TierBadge value={e.tier} />
        <AffBadge value={e.operator} />
        <StatusBadge value={e.status} />
        <ConfBadge value={e.confidence} />
      </div>
      <h3 className="font-semibold text-white">{e.name}</h3>
      <p className="text-xs text-slate-500">
        {e.nameEn} {e.category && <>· {e.category}</>}
      </p>
      {e.summary && <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-300">{e.summary}</p>}
      <div className="mt-3">
        <Progress ordered={e.orderedQty} delivered={e.deliveredQty} />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 text-xs text-slate-500">
        {e.contractDate && <span>签约/获批：{e.contractDate}</span>}
        {e.deliveryWindow && <span>交付期：{e.deliveryWindow}</span>}
        {e.valueUsdM != null && <span>金额：约 {e.valueUsdM} 百万美元</span>}
      </div>
    </Link>
  );
}
