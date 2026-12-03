import { db } from "@/db";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import {
  deliveries,
  deployments,
  equipment,
  events,
  media,
  records,
  sites,
  units,
} from "@/db/schema";
import { ensureSeeded } from "./seed";
import type { EquipmentDetail, MapSite, SiteDetail } from "./types";

export async function getMapSites(): Promise<MapSite[]> {
  await ensureSeeded();
  const rows = await db.select().from(sites).orderBy(asc(sites.id));
  const deps = await db
    .select({ siteId: deployments.siteId, slug: equipment.slug })
    .from(deployments)
    .innerJoin(equipment, eq(equipment.id, deployments.equipmentId));
  const bySite = new Map<number, string[]>();
  for (const d of deps) {
    bySite.set(d.siteId, [...(bySite.get(d.siteId) ?? []), d.slug]);
  }
  return rows.map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
    affiliation: s.affiliation,
    type: s.type,
    region: s.region,
    lat: s.lat,
    lng: s.lng,
    geometry: (s.geometry as MapSite["geometry"]) ?? null,
    summary: s.summary,
    status: s.status,
    confidence: s.confidence,
    equipSlugs: bySite.get(s.id) ?? [],
  }));
}

export async function getSiteDetail(slug: string): Promise<SiteDetail | null> {
  await ensureSeeded();
  const [site] = await db.select().from(sites).where(eq(sites.slug, slug));
  if (!site) return null;
  const [siteUnits, deps, siteRecords, siteMedia, siteEvents] = await Promise.all([
    db.select().from(units).where(eq(units.siteId, site.id)).orderBy(asc(units.id)),
    db
      .select({
        id: deployments.id,
        quantity: deployments.quantity,
        asOf: deployments.asOf,
        note: deployments.note,
        confidence: deployments.confidence,
        equipment: {
          slug: equipment.slug,
          name: equipment.name,
          tier: equipment.tier,
          status: equipment.status,
          category: equipment.category,
        },
      })
      .from(deployments)
      .innerJoin(equipment, eq(equipment.id, deployments.equipmentId))
      .where(eq(deployments.siteId, site.id)),
    db
      .select()
      .from(records)
      .where(and(eq(records.entityType, "site"), eq(records.entityId, site.id)))
      .orderBy(desc(records.date)),
    db
      .select()
      .from(media)
      .where(and(eq(media.entityType, "site"), eq(media.entityId, site.id)))
      .orderBy(asc(media.id)),
    db.select().from(events).where(eq(events.siteId, site.id)).orderBy(desc(events.date)),
  ]);
  const unitIds = siteUnits.map((u) => u.id);
  const unitMediaRows = unitIds.length
    ? await db
        .select()
        .from(media)
        .where(and(eq(media.entityType, "unit"), inArray(media.entityId, unitIds)))
    : [];
  const unitMedia: Record<number, typeof unitMediaRows> = {};
  for (const m of unitMediaRows) (unitMedia[m.entityId] ??= []).push(m);
  return {
    site,
    unitMedia,
    units: siteUnits,
    deployments: deps,
    records: siteRecords,
    media: siteMedia,
    events: siteEvents,
  };
}

export async function getEquipmentDetail(slug: string): Promise<EquipmentDetail | null> {
  await ensureSeeded();
  const [eq1] = await db.select().from(equipment).where(eq(equipment.slug, slug));
  if (!eq1) return null;
  const [deps, dels, recs, med] = await Promise.all([
    db
      .select({
        id: deployments.id,
        quantity: deployments.quantity,
        asOf: deployments.asOf,
        note: deployments.note,
        confidence: deployments.confidence,
        site: {
          slug: sites.slug,
          name: sites.name,
          affiliation: sites.affiliation,
          type: sites.type,
        },
      })
      .from(deployments)
      .innerJoin(sites, eq(sites.id, deployments.siteId))
      .where(eq(deployments.equipmentId, eq1.id)),
    db
      .select()
      .from(deliveries)
      .where(eq(deliveries.equipmentId, eq1.id))
      .orderBy(asc(deliveries.date)),
    db
      .select()
      .from(records)
      .where(and(eq(records.entityType, "equipment"), eq(records.entityId, eq1.id)))
      .orderBy(desc(records.date)),
    db
      .select()
      .from(media)
      .where(and(eq(media.entityType, "equipment"), eq(media.entityId, eq1.id)))
      .orderBy(asc(media.id)),
  ]);
  return { equipment: eq1, deployments: deps, deliveries: dels, records: recs, media: med };
}

export async function listEquipment(opts: { operator?: string; tier?: string }) {
  await ensureSeeded();
  const conds = [];
  if (opts.operator) conds.push(eq(equipment.operator, opts.operator));
  if (opts.tier) conds.push(eq(equipment.tier, opts.tier));
  return db
    .select()
    .from(equipment)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(asc(equipment.id));
}

export async function listEvents(opts: {
  country?: string;
  kind?: string;
  year?: number;
  limit?: number;
}) {
  await ensureSeeded();
  const conds = [];
  if (opts.country) conds.push(eq(events.country, opts.country));
  if (opts.kind) conds.push(eq(events.kind, opts.kind));
  if (opts.year) conds.push(eq(events.year, opts.year));
  const q = db
    .select()
    .from(events)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(desc(events.date), desc(events.importance));
  return opts.limit ? q.limit(opts.limit) : q;
}

export async function listSites(opts: { affiliation?: string; type?: string }) {
  await ensureSeeded();
  const conds = [];
  if (opts.affiliation) conds.push(eq(sites.affiliation, opts.affiliation));
  if (opts.type) conds.push(eq(sites.type, opts.type));
  return db
    .select()
    .from(sites)
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(asc(sites.id));
}

export async function listUnits(affiliation?: string) {
  await ensureSeeded();
  const rows = await db
    .select({ unit: units, siteSlug: sites.slug, siteName: sites.name })
    .from(units)
    .leftJoin(sites, eq(sites.id, units.siteId))
    .where(affiliation ? eq(units.affiliation, affiliation) : undefined)
    .orderBy(asc(units.id));
  return rows;
}

export async function getStats() {
  await ensureSeeded();
  const [s] = await db.execute<{
    sites: number;
    tw_sites: number;
    units: number;
    equipment: number;
    events: number;
    media: number;
  }>(sql`select
    (select count(*)::int from sites) as sites,
    (select count(*)::int from sites where affiliation='TW') as tw_sites,
    (select count(*)::int from units) as units,
    (select count(*)::int from equipment) as equipment,
    (select count(*)::int from events) as events,
    (select count(*)::int from media) as media`).then((r) => r.rows);
  return s;
}

export async function getEventsByIds(ids: number[]) {
  if (!ids.length) return [];
  return db.select().from(events).where(inArray(events.id, ids));
}
