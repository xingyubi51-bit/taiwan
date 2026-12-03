import { useMemo, useState } from "react";
import { AFFILIATIONS, EQUIP_STATUS } from "../data/core";
import { EQUIPMENT } from "../data/equipment";
import { SITE_BY_SLUG } from "../data/sites";
import { getImg } from "../lib/images";
import { RangeMini } from "../components/RangeViz";
import { rangesFor } from "../data/ranges";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { deliveriesByEquip, deploysByEquip, recordsFor, useCustom } from "../lib/store";
import { AffBadge, Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, ProgressBar, SectionTitle, Source, StatusBadge } from "../components/ui";

export default function Equipment() {
  const route = useRoute();
  const [tier, setTier] = useState(route.query.get("tier") ?? "");
  const [op, setOp] = useState(route.query.get("op") ?? "TW");
  const [st, setSt] = useState(route.query.get("status") ?? "");
  const [q, setQ] = useState(route.query.get("q") ?? "");

  function upd(n: { tier?: string; op?: string; st?: string; q?: string }) {
    const t = n.tier ?? tier, o = n.op ?? op, s = n.st ?? st, k = n.q ?? q;
    setTier(t); setOp(o); setSt(s); setQ(k);
    replaceQuery("/equipment", { tier: t || undefined, op: o === "TW" ? undefined : o, status: s || undefined, q: k || undefined });
  }

  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return EQUIPMENT.filter((e) => (!tier || e.tier === tier) && (!op || e.operator === op) && (!st || e.status === st) && (!k || (e.name + (e.nameEn ?? "") + e.category + e.summary).toLowerCase().includes(k)));
  }, [tier, op, st, q]);

  const stats = useMemo(() => {
    const pool = EQUIPMENT.filter((e) => !op || e.operator === op);
    const m: Record<string, number> = {};
    pool.forEach((e) => (m[e.status] = (m[e.status] ?? 0) + 1));
    return m;
  }, [op]);

  return (
    <div>
      <PageHeader
        title="装备：订购 · 到货 · 布置"
        sub="常规装备（战机、坦克、直升机、舰艇）与特殊/战局关键装备（岸基反舰、远程火力、防空反导、潜舰、无人系统、预警雷达），包含最新交付进展与风险提示。"
      />
      <div className="sticky top-14 z-30 -mx-3 mb-4 space-y-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:-mx-5 sm:px-5">
        <input value={q} onChange={(e) => upd({ q: e.target.value })} placeholder="搜索装备：F-16V、HIMARS、潜舰…" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500" aria-label="搜索装备" />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <FilterPill active={tier === ""} onClick={() => upd({ tier: "" })}>全部</FilterPill>
          <FilterPill active={tier === "conventional"} onClick={() => upd({ tier: "conventional" })}>常规装备</FilterPill>
          <FilterPill active={tier === "special"} onClick={() => upd({ tier: "special" })}>特殊装备</FilterPill>
          <span className="mx-1 self-center text-slate-700">|</span>
          {Object.entries(AFFILIATIONS).map(([k, v]) => (
            <FilterPill key={k} active={op === k} color={v.color} onClick={() => upd({ op: op === k ? "" : k })}>{v.label}</FilterPill>
          ))}
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <FilterPill active={!st} onClick={() => upd({ st: "" })}>全部状态</FilterPill>
          {Object.entries(EQUIP_STATUS).map(([k, v]) => (
            <FilterPill key={k} active={st === k} color={v.color} onClick={() => upd({ st: st === k ? "" : k })}>
              {v.label} {stats[k] ?? 0}
            </FilterPill>
          ))}
        </div>
      </div>

      <p className="mb-3 text-xs text-slate-500">共 {list.length} 项</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((e) => {
          const im = getImg(e.img);
          const color = EQUIP_STATUS[e.status]?.color ?? "#64748b";
          return (
            <Link key={e.slug} to={`/equipment/${e.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 transition hover:-translate-y-0.5 hover:border-slate-600">
              {im && (
                <div className="aspect-[16/8] overflow-hidden">
                  <img src={im.url} alt={e.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <AffBadge a={e.operator} />
                  <Chip>{e.category}</Chip>
                  <StatusBadge s={e.status} />
                </div>
                <h3 className="font-semibold leading-snug text-slate-100 group-hover:text-sky-300">{e.name}</h3>
                <p className="line-clamp-3 text-[13px] leading-relaxed text-slate-400">{e.latest ?? e.summary}</p>
                {e.orderedQty != null && (
                  <div className="mt-auto pt-1">
                    <div className="mb-1 flex justify-between text-[11px] text-slate-400">
                      <span>交付 {e.deliveredQty ?? "—"} / {e.orderedQty} {e.unit ?? ""}</span>
                      {e.valueUsdM && <span>${(e.valueUsdM / 1000).toFixed(1)}B</span>}
                    </div>
                    <ProgressBar value={e.deliveredQty ?? 0} max={e.orderedQty} color={color} />
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && <p className="py-16 text-center text-slate-500">没有符合条件的装备。</p>}
    </div>
  );
}

export function EquipmentDetail({ slug }: { slug: string }) {
  const custom = useCustom();
  const e = EQUIPMENT.find((x) => x.slug === slug);
  if (!e) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-400">未找到该装备。</p>
        <Link to="/equipment" className="mt-3 inline-block text-sky-400 underline">返回列表</Link>
      </div>
    );
  }
  const deploys = deploysByEquip[e.slug] ?? [];
  const deliveries = [...(deliveriesByEquip[e.slug] ?? [])].sort((a, b) => (a.date < b.date ? 1 : -1));
  const records = recordsFor("equipment", e.slug);
  const note = custom.notes["equip:" + e.slug];
  const related = EQUIPMENT.filter((x) => x.slug !== e.slug && x.operator === e.operator && x.category === e.category).slice(0, 4);
  const color = EQUIP_STATUS[e.status]?.color ?? "#64748b";

  return (
    <div>
      <nav className="mb-3 text-xs text-slate-500" aria-label="面包屑">
        <Link to="/equipment" className="hover:text-slate-300">装备</Link> / <span className="text-slate-300">{e.name}</span>
      </nav>
      <PageHeader
        title={e.name}
        sub={
          <span className="flex flex-wrap items-center gap-2">
            {e.nameEn && <span>{e.nameEn}</span>}
            <AffBadge a={e.operator} />
            <Chip>{e.tier === "special" ? "特殊装备" : "常规装备"}</Chip>
            <Chip>{e.category}</Chip>
            <StatusBadge s={e.status} />
            <ConfBadge c={e.confidence} />
          </span>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          <Card>
            <p className="text-base leading-relaxed text-slate-100">{e.summary}</p>
            {e.impact && (
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                <span className="mr-2 rounded bg-amber-500/15 px-1.5 py-0.5 text-xs text-amber-300">战局影响</span>
                {e.impact}
              </p>
            )}
            {e.latest && (
              <div className="mt-3 rounded-lg border border-sky-800/60 bg-sky-950/30 p-3 text-sm leading-relaxed text-sky-100">
                <div className="mb-1 text-xs font-semibold text-sky-300">最新进展 · 截至 2026 年 12 月初</div>
                {e.latest}
              </div>
            )}
            {note && <p className="mt-3 rounded-lg border border-violet-700/50 bg-violet-950/30 p-2 text-sm text-violet-200">我的备注：{note}</p>}
          </Card>

          <RangeMini items={rangesFor(e.name, e.nameEn)} title="射程示意（公开说法）" />

          <Card>
            <h3 className="mb-3 text-sm font-semibold text-slate-200">订购与交付</h3>
            {e.orderedQty != null && (
              <div className="mb-4">
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-slate-300">已交付 <b className="text-white">{e.deliveredQty ?? "—"}</b> / {e.orderedQty} {e.unit ?? ""}</span>
                  <span className="text-slate-400">{e.deliveredQty != null ? Math.round((e.deliveredQty / e.orderedQty) * 100) : "?"}%</span>
                </div>
                <ProgressBar value={e.deliveredQty ?? 0} max={e.orderedQty} color={color} />
              </div>
            )}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
              {[
                ["产地", e.origin],
                ["制造商", e.manufacturer],
                ["合同/获批", e.contractDate],
                ["交付窗口", e.deliveryWindow],
                ["金额", e.valueUsdM ? `约 $${(e.valueUsdM / 1000).toFixed(2)}B` : undefined],
              ]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={String(k)}>
                    <dt className="text-xs text-slate-500">{k}</dt>
                    <dd className="text-slate-200">{v}</dd>
                  </div>
                ))}
            </dl>
            <div className="mt-3">
              <Source url={e.sourceUrl} />
            </div>
          </Card>

          <SectionTitle>到货记录</SectionTitle>
          {deliveries.length === 0 ? (
            <p className="text-sm text-slate-500">暂无到货记录。</p>
          ) : (
            <ul className="space-y-2">
              {deliveries.map((d, i) => (
                <li key={i} className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3 text-sm">
                  <time className="w-24 shrink-0 font-mono text-xs text-slate-400">{d.date}</time>
                  <div>
                    {d.qty != null && <b className="mr-2 text-emerald-300">+{d.qty}</b>}
                    <span className="text-slate-300">{d.note}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <SectionTitle>布置情况</SectionTitle>
          {deploys.length === 0 ? (
            <p className="text-sm text-slate-500">暂无公开的布置信息。</p>
          ) : (
            <div className="space-y-2">
              {deploys.map((d, i) => {
                const s = SITE_BY_SLUG[d.site];
                if (!s) return null;
                return (
                  <Link key={i} to={`/sites/${s.slug}`} className="block rounded-xl border border-slate-800 bg-slate-900/50 p-3 transition hover:border-slate-600">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-slate-100">{s.name}</span>
                      <ConfBadge c={d.confidence} />
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {d.quantity != null && `数量 ${d.quantity} · `}
                      {d.asOf && `截至 ${d.asOf} · `}
                      {d.note}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {records.length > 0 && (
            <>
              <SectionTitle>大事记</SectionTitle>
              <ol className="relative space-y-3 border-l border-slate-800 pl-4">
                {records.map((r, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-500" />
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <time className="font-mono">{r.date}</time>
                      <ConfBadge c={r.confidence} />
                    </div>
                    <div className="text-sm font-medium text-slate-100">{r.title}</div>
                    {r.body && <p className="text-[13px] leading-relaxed text-slate-400">{r.body}</p>}
                    <Source url={r.sourceUrl} />
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>

        <aside className="space-y-4">
          <Photo k={e.img} alt={e.name} note={e.imgNote} />
          {related.length > 0 && (
            <Card>
              <h3 className="mb-2 text-sm font-semibold text-slate-200">同类装备</h3>
              <ul className="space-y-1.5">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/equipment/${r.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-800">
                      <span className="truncate text-slate-200">{r.name}</span>
                      <StatusBadge s={r.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
