import { db } from "@/db";
import { desc, eq } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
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
import { ADMIN_ENTITIES } from "@/lib/admin-fields";
import { ensureSeeded } from "@/lib/seed";

export const dynamic = "force-dynamic";

const TABLES = { sites, units, equipment, deployments, deliveries, events, media, records } as const;
type Key = keyof typeof TABLES;

function authorized(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return true; // 未设置 ADMIN_TOKEN 时开放（仅适合本地/内部使用）
  return req.headers.get("x-admin-token") === token;
}

const unauthorized = () => Response.json({ error: "需要管理令牌 (ADMIN_TOKEN)" }, { status: 401 });

export async function GET(req: Request, ctx: { params: Promise<{ entity: string }> }) {
  const { entity } = await ctx.params;
  await ensureSeeded();

  if (entity === "options") {
    const [s, u, e, ev] = await Promise.all([
      db.select({ id: sites.id, name: sites.name }).from(sites).orderBy(sites.name),
      db.select({ id: units.id, name: units.name }).from(units).orderBy(units.name),
      db.select({ id: equipment.id, name: equipment.name }).from(equipment).orderBy(equipment.name),
      db.select({ id: events.id, date: events.date, title: events.title }).from(events).orderBy(desc(events.date)),
    ]);
    return Response.json({
      site: s.map((x) => ({ id: x.id, label: x.name })),
      unit: u.map((x) => ({ id: x.id, label: x.name })),
      equipment: e.map((x) => ({ id: x.id, label: x.name })),
      event: ev.map((x) => ({ id: x.id, label: `${x.date} ${x.title}` })),
    });
  }

  if (!(entity in TABLES)) return Response.json({ error: "unknown entity" }, { status: 404 });
  const key = entity as Key;
  const rows = (await db.select().from(TABLES[key] as PgTable)) as Record<string, unknown>[];
  const label = (r: Record<string, unknown>) => {
    if (r.title) return r.date ? `${r.date} ${r.title}` : String(r.title);
    if (r.name) return String(r.name);
    if (r.date) return `${r.date} ${r.note ?? ""}`;
    if (r.url) return String(r.url);
    return `#${r.id}`;
  };
  const out = rows
    .map((r) => ({
      id: r.id as number,
      label:
        key === "deployments"
          ? `装备#${r.equipmentId} → 点位#${r.siteId} ${r.note ?? ""}`
          : key === "media" || key === "records"
            ? `[${r.entityType}#${r.entityId}] ${label(r)}`
            : label(r),
    }))
    .sort((a, b) => b.id - a.id);
  return Response.json({ rows: out });
}

export async function POST(req: Request, ctx: { params: Promise<{ entity: string }> }) {
  if (!authorized(req)) return unauthorized();
  const { entity } = await ctx.params;
  if (!(entity in TABLES)) return Response.json({ error: "unknown entity" }, { status: 404 });
  const key = entity as Key;
  await ensureSeeded();
  const body = (await req.json()) as Record<string, string>;
  const cfg = ADMIN_ENTITIES[key];

  const values: Record<string, unknown> = {};
  for (const f of cfg.fields) {
    if (f.type === "entity") {
      if (!body.entityType || !body.entityId) {
        return Response.json({ error: "请选择关联对象" }, { status: 400 });
      }
      values.entityType = body.entityType;
      values.entityId = Number(body.entityId);
      continue;
    }
    const raw = body[f.name];
    const empty = raw === undefined || raw === null || String(raw).trim() === "";
    if (empty) {
      if (f.required) return Response.json({ error: `缺少必填项：${f.label}` }, { status: 400 });
      continue;
    }
    if (f.type === "line") {
      const coords = String(raw)
        .split(/\n+/)
        .map((l) => l.split(/[,，\s]+/).map(Number))
        .filter((p) => p.length >= 2 && p.every((n) => Number.isFinite(n)))
        .map((p) => [p[0], p[1]]);
      if (coords.length >= 2) values.geometry = { type: "LineString", coordinates: coords };
      continue;
    }
    if (f.type === "number" || f.type === "site" || f.type === "equipment") {
      const n = Number(raw);
      if (!Number.isFinite(n)) return Response.json({ error: `${f.label} 不是有效数字` }, { status: 400 });
      values[f.name] = n;
    } else if (f.name === "importance") {
      values[f.name] = Number(raw);
    } else {
      values[f.name] = String(raw).trim();
    }
  }
  if (key === "events") {
    const d = String(values.date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) {
      return Response.json({ error: "日期格式需为 YYYY-MM-DD" }, { status: 400 });
    }
    values.year = Number(d.slice(0, 4));
  }
  try {
    const [row] = await db
      .insert(TABLES[key])
      .values(values as never)
      .returning();
    return Response.json({ ok: true, row });
  } catch (e) {
    const msg = String((e as Error).message || e);
    return Response.json(
      { error: msg.includes("unique") ? "slug 已存在，请换一个" : msg },
      { status: 400 },
    );
  }
}

export async function DELETE(req: Request, ctx: { params: Promise<{ entity: string }> }) {
  if (!authorized(req)) return unauthorized();
  const { entity } = await ctx.params;
  if (!(entity in TABLES)) return Response.json({ error: "unknown entity" }, { status: 404 });
  const key = entity as Key;
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!Number.isFinite(id)) return Response.json({ error: "bad id" }, { status: 400 });
  const table = TABLES[key] as unknown as { id: Parameters<typeof eq>[0] };
  await db.delete(TABLES[key]).where(eq(table.id, id));
  return Response.json({ ok: true });
}
