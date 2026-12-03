import { useMemo, useState } from "react";
import { AFFILIATIONS, SITE_TYPES } from "../data/core";
import { getImg } from "../lib/images";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { equipBySlug, deploysBySite, mergedSites, unitsBySite, useCustom } from "../lib/store";
import { AffBadge, Chip, ConfBadge, FilterPill, PageHeader, Source } from "../components/ui";

export default function Sites() {
  const route = useRoute();
  const custom = useCustom();
  const [aff, setAff] = useState(route.query.get("aff") ?? "");
  const [type, setType] = useState(route.query.get("type") ?? "");
  const [q, setQ] = useState(route.query.get("q") ?? "");
  const all = useMemo(() => mergedSites(custom), [custom]);

  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return all.filter((s) => (!aff || s.affiliation === aff) && (!type || s.type === type) && (!k || (s.name + (s.nameEn ?? "") + (s.region ?? "") + s.summary).toLowerCase().includes(k)));
  }, [all, aff, type, q]);

  function upd(next: { aff?: string; type?: string; q?: string }) {
    const a = next.aff ?? aff;
    const t = next.type ?? type;
    const s = next.q ?? q;
    setAff(a);
    setType(t);
    setQ(s);
    replaceQuery("/sites", { aff: a || undefined, type: t || undefined, q: s || undefined });
  }

  const counts = (key: "affiliation" | "type") => {
    const m: Record<string, number> = {};
    all.forEach((s) => (m[s[key]] = (m[s[key]] ?? 0) + 1));
    return m;
  };
  const ca = counts("affiliation");
  const ct = counts("type");

  return (
    <div>
      <PageHeader
        title="兵力部署与防线"
        sub="台军空军/海军基地、外岛、陆军、雷达、导弹阵地、滩岸防线，以及美军、日本自卫队在第一岛链上的相关基地。坐标均为公开地图近似位置。"
        right={
          <Link to={`/map`} className="shrink-0 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500">
            在 3D 地图查看 →
          </Link>
        }
      />
      <div className="sticky top-14 z-30 -mx-3 mb-4 space-y-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:-mx-5 sm:px-5">
        <input value={q} onChange={(e) => upd({ q: e.target.value })} placeholder="搜索名称、地区、描述…" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-500" aria-label="搜索点位" />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <FilterPill active={!aff} onClick={() => upd({ aff: "" })}>全部阵营 {all.length}</FilterPill>
          {Object.entries(AFFILIATIONS).map(([k, v]) => (
            <FilterPill key={k} active={aff === k} color={v.color} onClick={() => upd({ aff: aff === k ? "" : k })}>
              {v.label} {ca[k] ?? 0}
            </FilterPill>
          ))}
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <FilterPill active={!type} onClick={() => upd({ type: "" })}>全部类型</FilterPill>
          {Object.entries(SITE_TYPES).map(([k, v]) => (
            <FilterPill key={k} active={type === k} onClick={() => upd({ type: type === k ? "" : k })}>
              {v.icon} {v.label} {ct[k] ?? 0}
            </FilterPill>
          ))}
        </div>
      </div>

      <p className="mb-3 text-xs text-slate-500">共 {list.length} 个点位</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((s) => {
          const im = getImg(s.img);
          const dep = deploysBySite[s.slug] ?? [];
          const units = unitsBySite[s.slug] ?? [];
          return (
            <Link key={s.slug} to={`/sites/${s.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 transition hover:-translate-y-0.5 hover:border-slate-600">
              <div className="relative aspect-[16/8] overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                {im ? (
                  <img src={im.url} alt={s.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="grid h-full place-items-center text-5xl opacity-30">{SITE_TYPES[s.type]?.icon}</div>
                )}
                <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-xs text-white backdrop-blur">
                  {SITE_TYPES[s.type]?.icon} {SITE_TYPES[s.type]?.label}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <AffBadge a={s.affiliation} />
                  {s.region && <Chip>{s.region}</Chip>}
                  {s.status && <Chip color="#38bdf8">{s.status}</Chip>}
                  {s.custom && <Chip color="#a78bfa">自定义</Chip>}
                </div>
                <h3 className="font-semibold leading-snug text-slate-100 group-hover:text-sky-300">{s.name}</h3>
                <p className="line-clamp-3 text-[13px] leading-relaxed text-slate-400">{s.summary}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500">
                  <span>
                    {units.length > 0 && `${units.length} 支部队`}
                    {units.length > 0 && dep.length > 0 && " · "}
                    {dep.length > 0 && `${dep.length} 项装备布置`}
                  </span>
                  <ConfBadge c={s.confidence} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      {list.length === 0 && <p className="py-16 text-center text-slate-500">没有符合条件的点位。</p>}
    </div>
  );
}

export function SiteDetail({ slug }: { slug: string }) {
  const custom = useCustom();
  const all = useMemo(() => mergedSites(custom), [custom]);
  const site = all.find((s) => s.slug === slug);
  if (!site) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-400">未找到该点位。</p>
        <Link to="/sites" className="mt-3 inline-block text-sky-400 underline">返回列表</Link>
      </div>
    );
  }
  return <SiteDetailInner siteSlug={slug} />;
}

import { EVENTS } from "../data/events";
import { Card, EventList, Photo, SectionTitle } from "../components/ui";
import { recordsFor } from "../lib/store";
import { StatusBadge } from "../components/ui";

function SiteDetailInner({ siteSlug }: { siteSlug: string }) {
  const custom = useCustom();
  const site = mergedSites(custom).find((s) => s.slug === siteSlug)!;
  const units = unitsBySite[site.slug] ?? [];
  const deploys = deploysBySite[site.slug] ?? [];
  const records = recordsFor("site", site.slug);
  const events = [...EVENTS, ...custom.events].filter((e) => e.site === site.slug);
  const nearby = useMemo(() => {
    const all = mergedSites(custom).filter((s) => s.slug !== site.slug && s.type !== "defense_line");
    return all
      .map((s) => ({ s, d: Math.hypot((s.lat - site.lat) * 111, (s.lng - site.lng) * 111 * Math.cos((site.lat * Math.PI) / 180)) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 4);
  }, [site, custom]);
  const note = custom.notes["site:" + site.slug];

  return (
    <div>
      <nav className="mb-3 text-xs text-slate-500" aria-label="面包屑">
        <Link to="/sites" className="hover:text-slate-300">兵力与防线</Link> / <span className="text-slate-300">{site.name}</span>
      </nav>
      <PageHeader
        title={site.name}
        sub={
          <span className="flex flex-wrap items-center gap-2">
            {site.nameEn && <span>{site.nameEn}</span>}
            <AffBadge a={site.affiliation} />
            <Chip>{SITE_TYPES[site.type]?.label}</Chip>
            {site.region && <Chip>{site.region}</Chip>}
            {site.status && <Chip color="#38bdf8">{site.status}</Chip>}
            <ConfBadge c={site.confidence} />
          </span>
        }
        right={
          <Link to={`/map?site=${site.slug}`} className="shrink-0 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500">
            🗺 在 3D 地图中飞到此处
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4">
          <Card>
            <p className="text-base leading-relaxed text-slate-100">{site.summary}</p>
            {site.details && <p className="mt-3 text-sm leading-relaxed text-slate-400">{site.details}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span>
                坐标 {site.lat.toFixed(4)}°N, {site.lng.toFixed(4)}°E
              </span>
              <a className="text-sky-400 underline" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/?mlat=${site.lat}&mlon=${site.lng}#map=11/${site.lat}/${site.lng}`}>
                OpenStreetMap ↗
              </a>
              <Source url={site.sourceUrl} />
            </div>
            {note && <p className="mt-3 rounded-lg border border-violet-700/50 bg-violet-950/30 p-2 text-sm text-violet-200">我的备注：{note}</p>}
          </Card>

          <SectionTitle>驻军 / 部队</SectionTitle>
          {units.length === 0 ? (
            <p className="text-sm text-slate-500">暂无已登记部队。可在「数据中心」补录。</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {units.map((u) => (
                <Card key={u.name} className="!p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium text-slate-100">{u.name}</div>
                      {u.nameEn && <div className="text-xs text-slate-500">{u.nameEn}</div>}
                    </div>
                    <ConfBadge c={u.confidence} />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Chip>{u.branch}</Chip>
                    <Chip>{u.echelon}</Chip>
                  </div>
                  {u.equipmentSummary && <p className="mt-2 text-xs text-slate-300">装备：{u.equipmentSummary}</p>}
                  {u.notes && <p className="mt-1 text-xs leading-relaxed text-slate-400">{u.notes}</p>}
                </Card>
              ))}
            </div>
          )}

          <SectionTitle>装备布置</SectionTitle>
          {deploys.length === 0 ? (
            <p className="text-sm text-slate-500">暂无已登记装备布置。</p>
          ) : (
            <div className="space-y-2">
              {deploys.map((d, i) => {
                const e = equipBySlug[d.equipment];
                if (!e) return null;
                return (
                  <Link key={i} to={`/equipment/${e.slug}`} className="block rounded-xl border border-slate-800 bg-slate-900/50 p-3 transition hover:border-slate-600">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-slate-100">{e.name}</span>
                      <span className="flex items-center gap-1.5">
                        <StatusBadge s={e.status} />
                        <ConfBadge c={d.confidence} />
                      </span>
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
              <SectionTitle>记录</SectionTitle>
              <ul className="space-y-2">
                {records.map((r, i) => (
                  <li key={i} className="rounded-lg border border-slate-800 bg-slate-900/40 p-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <time className="font-mono">{r.date}</time>
                      <ConfBadge c={r.confidence} />
                    </div>
                    <div className="mt-1 font-medium text-slate-100">{r.title}</div>
                    {r.body && <p className="mt-1 text-[13px] text-slate-400">{r.body}</p>}
                    <Source url={r.sourceUrl} />
                  </li>
                ))}
              </ul>
            </>
          )}
          {events.length > 0 && (
            <>
              <SectionTitle>相关时间线</SectionTitle>
              <EventList events={events} compact />
            </>
          )}
        </div>

        <aside className="space-y-4">
          <Photo k={site.img} alt={site.name} />
          <Card>
            <h3 className="mb-2 text-sm font-semibold text-slate-200">附近点位</h3>
            <ul className="space-y-1.5">
              {nearby.map(({ s, d }) => (
                <li key={s.slug}>
                  <Link to={`/sites/${s.slug}`} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-slate-800">
                    <span className="truncate text-slate-200">{s.name}</span>
                    <span className="shrink-0 text-xs text-slate-500">{Math.round(d)} km</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
