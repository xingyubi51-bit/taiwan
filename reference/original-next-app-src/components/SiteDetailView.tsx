import Link from "next/link";
import type { SiteDetail } from "@/lib/types";
import { AffBadge, ConfBadge, CountryBadge, KindBadge, StatusBadge, TierBadge, TypeBadge } from "./Badges";
import { MediaGallery } from "./MediaGallery";

export function SiteDetailView({ detail, compact = false }: { detail: SiteDetail; compact?: boolean }) {
  const { site } = detail;
  const allMedia = [...detail.media, ...Object.values(detail.unitMedia ?? {}).flat()];
  return (
    <div className="space-y-5 text-sm">
      <div>
        <div className="mb-2 flex flex-wrap gap-1.5">
          <AffBadge value={site.affiliation} />
          <TypeBadge value={site.type} />
          <ConfBadge value={site.confidence} />
          {site.status && <span className="rounded-full border border-slate-700 px-2 py-0.5 text-[11px] text-slate-300">{site.status}</span>}
        </div>
        <h2 className="text-lg font-semibold text-white">{site.name}</h2>
        {site.nameEn && <p className="text-xs text-slate-500">{site.nameEn}</p>}
        <p className="mt-1 text-xs text-slate-500">
          {site.region} · {site.lat.toFixed(4)}, {site.lng.toFixed(4)}
        </p>
        {site.summary && <p className="mt-2 leading-6 text-slate-200">{site.summary}</p>}
        {site.details && <p className="mt-2 leading-6 text-slate-400">{site.details}</p>}
        {site.sourceUrl && (
          <a href={site.sourceUrl} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-sky-400 hover:underline">
            来源链接 ↗
          </a>
        )}
      </div>

      <MediaGallery items={compact ? allMedia.slice(0, 4) : allMedia} />

      <section>
        <h3 className="mb-2 text-sm font-semibold text-slate-300">驻军 / 部队 ({detail.units.length})</h3>
        {detail.units.length === 0 ? (
          <p className="text-xs text-slate-500">暂无记录，可在数据录入中添加。</p>
        ) : (
          <ul className="space-y-2">
            {detail.units.map((u) => (
              <li key={u.id} className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-slate-100">{u.name}</span>
                  {u.branch && <span className="text-[11px] text-slate-400">{u.branch}</span>}
                  {u.echelon && <span className="text-[11px] text-slate-500">· {u.echelon}</span>}
                  <ConfBadge value={u.confidence} />
                </div>
                {u.nameEn && <div className="text-[11px] text-slate-500">{u.nameEn}</div>}
                {u.strength && <div className="mt-1 text-xs text-slate-300">兵力：{u.strength}</div>}
                {u.equipmentSummary && <div className="mt-0.5 text-xs text-slate-300">装备：{u.equipmentSummary}</div>}
                {u.notes && <div className="mt-0.5 text-xs text-slate-500">{u.notes}</div>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold text-slate-300">装备布置 ({detail.deployments.length})</h3>
        {detail.deployments.length === 0 ? (
          <p className="text-xs text-slate-500">暂无记录。</p>
        ) : (
          <ul className="space-y-2">
            {detail.deployments.map((d) => (
              <li key={d.id} className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Link href={`/equipment/${d.equipment.slug}`} className="font-medium text-sky-300 hover:underline">
                    {d.equipment.name}
                  </Link>
                  <TierBadge value={d.equipment.tier} />
                  <StatusBadge value={d.equipment.status} />
                  <ConfBadge value={d.confidence} />
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {d.quantity != null && <>数量 {d.quantity} · </>}
                  {d.asOf && <>截至 {d.asOf}</>}
                </div>
                {d.note && <div className="mt-0.5 text-xs text-slate-500">{d.note}</div>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold text-slate-300">相关事件</h3>
        {detail.events.length === 0 ? (
          <p className="text-xs text-slate-500">暂无关联事件。</p>
        ) : (
          <ul className="space-y-2">
            {detail.events.map((e) => (
              <li key={e.id} className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-mono text-slate-400">{e.date}</span>
                  <CountryBadge value={e.country} />
                  <KindBadge value={e.kind} />
                </div>
                <div className="mt-1 text-slate-100">{e.title}</div>
                {e.summary && <div className="mt-0.5 text-xs text-slate-500">{e.summary}</div>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="mb-2 text-sm font-semibold text-slate-300">记录 / 变更日志 ({detail.records.length})</h3>
        {detail.records.length === 0 ? (
          <p className="text-xs text-slate-500">暂无记录。</p>
        ) : (
          <ol className="relative space-y-3 border-l border-slate-700 pl-4">
            {detail.records.map((r) => (
              <li key={r.id} className="relative">
                <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-sky-400" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-slate-400">{r.date}</span>
                  <ConfBadge value={r.confidence} />
                </div>
                <div className="text-slate-100">{r.title}</div>
                {r.body && <div className="text-xs text-slate-500">{r.body}</div>}
                {r.sourceUrl && (
                  <a href={r.sourceUrl} target="_blank" rel="noreferrer" className="text-xs text-sky-400 hover:underline">
                    来源 ↗
                  </a>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
