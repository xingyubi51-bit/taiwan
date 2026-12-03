import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AffBadge, ConfBadge, StatusBadge, TierBadge, TypeBadge } from "@/components/Badges";
import { Progress } from "@/components/EquipmentCard";
import { FullUrl } from "@/components/FullUrl";
import { MediaGallery } from "@/components/MediaGallery";
import { getEquipmentDetail } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = await getEquipmentDetail(slug);
  return { title: d ? `${d.equipment.name} · 台海态势` : "装备未找到" };
}

export default async function EquipmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = await getEquipmentDetail(slug);
  if (!d) notFound();
  const e = d.equipment;
  const rows: [string, string | number | null | undefined][] = [
    ["类型", e.category],
    ["来源国", e.origin],
    ["制造商", e.manufacturer],
    ["签约/获批", e.contractDate],
    ["交付期", e.deliveryWindow],
    ["金额(百万美元)", e.valueUsdM],
  ];
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8">
      <Link href={`/equipment?tier=${e.tier}&operator=${e.operator}`} className="text-sm text-slate-400 hover:text-white">
        ← 返回装备列表
      </Link>
      <div className="text-xs text-slate-500">
        本页网址：<FullUrl path={`/equipment/${slug}`} />
      </div>

      <header>
        <div className="mb-2 flex flex-wrap gap-1.5">
          <TierBadge value={e.tier} />
          <AffBadge value={e.operator} />
          <StatusBadge value={e.status} />
          <ConfBadge value={e.confidence} />
        </div>
        <h1 className="text-3xl font-bold text-white">{e.name}</h1>
        {e.nameEn && <p className="text-slate-500">{e.nameEn}</p>}
        {e.summary && <p className="mt-3 leading-7 text-slate-200">{e.summary}</p>}
        {e.impact && (
          <div className="mt-3 rounded-lg border border-orange-500/30 bg-orange-500/5 p-3 text-sm leading-6 text-orange-200">
            <b>对战局的潜在影响：</b>
            {e.impact}
          </div>
        )}
        {e.sourceUrl && (
          <a href={e.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-sky-400 hover:underline">
            来源链接 ↗
          </a>
        )}
      </header>

      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="mb-3 font-semibold text-white">采购与交付</h2>
        <Progress ordered={e.orderedQty} delivered={e.deliveredQty} />
        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-slate-500">{k}</dt>
              <dd className="text-slate-200">{v ?? "—"}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mb-2 mt-5 text-sm font-semibold text-slate-300">到货记录</h3>
        {d.deliveries.length === 0 ? (
          <p className="text-xs text-slate-500">暂无到货记录。</p>
        ) : (
          <ul className="space-y-1.5 text-sm">
            {d.deliveries.map((x) => (
              <li key={x.id} className="flex flex-wrap gap-3 rounded border border-slate-800 bg-slate-950/60 px-3 py-2">
                <span className="font-mono text-slate-300">{x.date}</span>
                <span className="text-emerald-300">{x.qty != null ? `+${x.qty}` : ""}</span>
                <span className="text-slate-400">{x.note}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="mb-3 font-semibold text-white">布置情况 ({d.deployments.length})</h2>
        {d.deployments.length === 0 ? (
          <p className="text-sm text-slate-500">暂无已知布置地点。</p>
        ) : (
          <ul className="space-y-2">
            {d.deployments.map((x) => (
              <li key={x.id} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/sites/${x.site.slug}`} className="font-medium text-sky-300 hover:underline">
                    {x.site.name}
                  </Link>
                  <AffBadge value={x.site.affiliation} />
                  <TypeBadge value={x.site.type} />
                  <ConfBadge value={x.confidence} />
                  <Link href={`/map?site=${x.site.slug}`} className="ml-auto text-xs text-emerald-400 hover:underline">
                    📍 地图定位
                  </Link>
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {x.quantity != null && <>数量 {x.quantity} · </>}
                  {x.asOf && <>截至 {x.asOf}</>}
                </div>
                {x.note && <div className="mt-0.5 text-xs text-slate-500">{x.note}</div>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <MediaGallery items={d.media} />

      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="mb-3 font-semibold text-white">记录 / 变更日志 ({d.records.length})</h2>
        {d.records.length === 0 ? (
          <p className="text-sm text-slate-500">暂无记录。</p>
        ) : (
          <ol className="relative space-y-4 border-l border-slate-700 pl-5">
            {d.records.map((r) => (
              <li key={r.id} className="relative">
                <span className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-400" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-slate-300">{r.date}</span>
                  <ConfBadge value={r.confidence} />
                </div>
                <div className="font-medium text-slate-100">{r.title}</div>
                {r.body && <div className="text-sm text-slate-400">{r.body}</div>}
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
