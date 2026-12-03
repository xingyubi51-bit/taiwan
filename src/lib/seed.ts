import { db } from "@/db";
import { eq, sql } from "drizzle-orm";
import {
  deliveries,
  deployments,
  equipment,
  events,
  media,
  records,
  seedState,
  sites,
  units,
} from "@/db/schema";
import {
  DELIVERIES,
  DEPLOYMENTS,
  EQUIPMENT,
  EVENTS,
  MEDIA,
  RECORDS,
  SITES,
  UNITS,
} from "./seed-data";

const SEED_KEY = "v1";

let seeding: Promise<void> | null = null;

/** 首次访问时写入示例数据（仅一次；之后数据由你/其他 AI/管理页补充） */
export function ensureSeeded(): Promise<void> {
  if (!seeding) {
    seeding = run().catch((e) => {
      seeding = null;
      throw e;
    });
  }
  return seeding;
}

async function run() {
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(7001)`);
    const done = await tx.select().from(seedState).where(eq(seedState.key, SEED_KEY));
    if (done.length) return;

    const siteIds: Record<string, number> = {};
    for (const s of SITES) {
      const [row] = await tx
        .insert(sites)
        .values({
          slug: s.slug,
          name: s.name,
          nameEn: s.nameEn,
          affiliation: s.affiliation,
          type: s.type,
          region: s.region,
          lat: s.lat,
          lng: s.lng,
          geometry: s.line ? { type: "LineString", coordinates: s.line } : null,
          summary: s.summary,
          details: s.details,
          status: s.status,
          confidence: s.confidence ?? "reported",
          sourceUrl: s.sourceUrl,
        })
        .returning({ id: sites.id });
      siteIds[s.slug] = row.id;
    }

    const equipIds: Record<string, number> = {};
    for (const e of EQUIPMENT) {
      const [row] = await tx
        .insert(equipment)
        .values({
          slug: e.slug,
          name: e.name,
          nameEn: e.nameEn,
          operator: e.operator,
          tier: e.tier,
          category: e.category,
          origin: e.origin,
          manufacturer: e.manufacturer,
          summary: e.summary,
          impact: e.impact,
          orderedQty: e.orderedQty,
          deliveredQty: e.deliveredQty,
          status: e.status,
          contractDate: e.contractDate,
          deliveryWindow: e.deliveryWindow,
          valueUsdM: e.valueUsdM,
          confidence: e.confidence ?? "reported",
          sourceUrl: e.sourceUrl,
        })
        .returning({ id: equipment.id });
      equipIds[e.slug] = row.id;
    }

    const unitIds: Record<string, number> = {};
    for (const u of UNITS) {
      const [row] = await tx
        .insert(units)
        .values({
          siteId: siteIds[u.site],
          name: u.name,
          nameEn: u.nameEn,
          affiliation: u.affiliation,
          branch: u.branch,
          echelon: u.echelon,
          strength: u.strength,
          equipmentSummary: u.equipmentSummary,
          notes: u.notes,
          confidence: u.confidence ?? "reported",
        })
        .returning({ id: units.id });
      unitIds[u.name] = row.id;
    }

    for (const d of DEPLOYMENTS) {
      await tx.insert(deployments).values({
        equipmentId: equipIds[d.equipment],
        siteId: siteIds[d.site],
        quantity: d.quantity,
        asOf: d.asOf,
        note: d.note,
        confidence: d.confidence ?? "reported",
      });
    }

    for (const d of DELIVERIES) {
      await tx.insert(deliveries).values({
        equipmentId: equipIds[d.equipment],
        date: d.date,
        qty: d.qty,
        note: d.note,
      });
    }

    const eventIds: Record<string, number> = {};
    for (const e of EVENTS) {
      const [row] = await tx
        .insert(events)
        .values({
          date: e.date,
          year: Number(e.date.slice(0, 4)),
          country: e.country,
          kind: e.kind,
          title: e.title,
          summary: e.summary,
          actor: e.actor,
          importance: e.importance ?? 2,
          siteId: e.site ? siteIds[e.site] : null,
          confidence: e.confidence ?? "reported",
          sourceUrl: e.sourceUrl,
        })
        .returning({ id: events.id });
      eventIds[`${e.date}|${e.title}`] = row.id;
    }

    const resolve = (type: string, ref: string): number | undefined => {
      if (type === "site") return siteIds[ref];
      if (type === "equipment") return equipIds[ref];
      if (type === "unit") return unitIds[ref];
      return eventIds[ref];
    };

    for (const m of MEDIA) {
      const id = resolve(m.type, m.ref);
      if (!id) continue;
      await tx.insert(media).values({
        entityType: m.type,
        entityId: id,
        kind: m.kind,
        url: m.url,
        thumbUrl: m.thumb,
        caption: m.caption,
        credit: m.credit,
      });
    }

    for (const r of RECORDS) {
      const id = resolve(r.type, r.ref);
      if (!id) continue;
      await tx.insert(records).values({
        entityType: r.type,
        entityId: id,
        date: r.date,
        title: r.title,
        body: r.body,
        confidence: r.confidence ?? "reported",
        sourceUrl: r.sourceUrl,
      });
    }

    await tx.insert(seedState).values({ key: SEED_KEY });
  });
}
