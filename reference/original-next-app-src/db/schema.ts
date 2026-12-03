import {
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** 地图点位 / 防线 / 基地 (TW=台湾, US=美军, JP=日本自卫队) */
export const sites = pgTable("sites", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  nameEn: text("name_en"),
  affiliation: text("affiliation").notNull(), // TW | US | JP
  type: text("type").notNull(), // airbase | naval | army | missile | radar | defense_line | island | hq | garrison
  region: text("region"),
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  geometry: jsonb("geometry"), // 可选 GeoJSON (LineString / Polygon)，用于防线、区域
  summary: text("summary"),
  details: text("details"),
  status: text("status"),
  confidence: text("confidence").notNull().default("reported"), // confirmed | reported | unverified
  sourceUrl: text("source_url"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** 部队 / 单位 */
export const units = pgTable("units", {
  id: serial("id").primaryKey(),
  siteId: integer("site_id"),
  name: text("name").notNull(),
  nameEn: text("name_en"),
  affiliation: text("affiliation").notNull(),
  branch: text("branch"), // 陆军 / 海军 / 空军 / 海军陆战队 ...
  echelon: text("echelon"), // 联队 / 旅 / 司令部 ...
  strength: text("strength"),
  equipmentSummary: text("equipment_summary"),
  notes: text("notes"),
  confidence: text("confidence").notNull().default("reported"),
  sourceUrl: text("source_url"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** 装备目录：tier = conventional(常规) | special(特殊/战局关键) */
export const equipment = pgTable("equipment", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  nameEn: text("name_en"),
  operator: text("operator").notNull().default("TW"), // TW | JP | US
  tier: text("tier").notNull().default("conventional"),
  category: text("category"), // 战斗机 / 主战坦克 / 反舰导弹 ...
  origin: text("origin"),
  manufacturer: text("manufacturer"),
  summary: text("summary"),
  impact: text("impact"), // 对战局的潜在影响
  orderedQty: integer("ordered_qty"),
  deliveredQty: integer("delivered_qty"),
  status: text("status").notNull().default("ordered"), // planned | approved | ordered | partial | delivered | in_service | delayed
  contractDate: text("contract_date"),
  deliveryWindow: text("delivery_window"),
  valueUsdM: integer("value_usd_m"),
  confidence: text("confidence").notNull().default("reported"),
  sourceUrl: text("source_url"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** 装备布置：某装备部署于某点位 */
export const deployments = pgTable("deployments", {
  id: serial("id").primaryKey(),
  equipmentId: integer("equipment_id").notNull(),
  siteId: integer("site_id").notNull(),
  quantity: integer("quantity"),
  asOf: text("as_of"),
  note: text("note"),
  confidence: text("confidence").notNull().default("reported"),
  sourceUrl: text("source_url"),
});

/** 到货 / 交付记录 */
export const deliveries = pgTable("deliveries", {
  id: serial("id").primaryKey(),
  equipmentId: integer("equipment_id").notNull(),
  date: text("date").notNull(),
  qty: integer("qty"),
  note: text("note"),
  sourceUrl: text("source_url"),
});

/** 时间线：政策 / 发言 / 军售 / 军事动向 / 演习 (2016 起) */
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(), // YYYY-MM-DD
  year: integer("year").notNull(),
  country: text("country").notNull(), // TW | US | JP | CN
  kind: text("kind").notNull(), // policy | statement | arms_sale | military | exercise | deployment
  title: text("title").notNull(),
  summary: text("summary"),
  actor: text("actor"),
  importance: integer("importance").notNull().default(2), // 1-3
  siteId: integer("site_id"),
  confidence: text("confidence").notNull().default("reported"),
  sourceUrl: text("source_url"),
});

/** 图片 / 视频：entityType = site | unit | equipment | event */
export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  entityType: text("entity_type").notNull(),
  entityId: integer("entity_id").notNull(),
  kind: text("kind").notNull().default("image"), // image | video | youtube
  url: text("url").notNull(),
  thumbUrl: text("thumb_url"),
  caption: text("caption"),
  credit: text("credit"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/** 记录 / 变更日志：针对任意实体的时间序记录 */
export const records = pgTable("records", {
  id: serial("id").primaryKey(),
  entityType: text("entity_type").notNull(),
  entityId: integer("entity_id").notNull(),
  date: text("date").notNull(),
  title: text("title").notNull(),
  body: text("body"),
  confidence: text("confidence").notNull().default("reported"),
  sourceUrl: text("source_url"),
});

export const seedState = pgTable("seed_state", {
  key: text("key").primaryKey(),
  doneAt: timestamp("done_at").notNull().defaultNow(),
});
