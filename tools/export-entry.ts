// 由 tools/export-data.mjs 用 esbuild 打包后运行：导出 data-export/ 下的 JSON 与 CSV
import fs from "node:fs";
import { SITES } from "../src/data/sites";
import { EVENTS } from "../src/data/events";
import { UNITS, DEPLOYMENTS, DELIVERIES } from "../src/data/orgs";
import { EQUIPMENT } from "../src/data/equipment";
import { RECORDS } from "../src/data/records";
import { BRIEFS, GLOSSARY } from "../src/data/library";
import { OOB } from "../src/data/oob";
import { LANDINGS } from "../src/data/landing";
import { AID_DOCS, AID_ROUTES } from "../src/data/aid";
import { VIDEOS } from "../src/data/media";
import credits from "../src/data/credits.json";

function toCSV(rows: Record<string, unknown>[]): string {
  if (!rows.length) return "";
  const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const esc = (v: unknown) => {
    if (v === undefined || v === null) return "";
    const s = typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return "\ufeff" + [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

const out = "data-export";
fs.mkdirSync(out, { recursive: true });
const dataset = {
  exportedAt: new Date().toISOString(),
  note: "台海态势图谱公开信息数据集。所有条目均带可信度标签，请以权威来源核对。",
  sites: SITES, units: UNITS, equipment: EQUIPMENT, deployments: DEPLOYMENTS, deliveries: DELIVERIES, events: EVENTS, records: RECORDS, oob: OOB, landings: LANDINGS, aidDocs: AID_DOCS, aidRoutes: AID_ROUTES, videos: VIDEOS,
};
fs.writeFileSync(`${out}/taiwan-atlas-dataset.json`, JSON.stringify(dataset, null, 2));
const tables: Record<string, Record<string, unknown>[]> = {
  sites: SITES as never, units: UNITS as never, equipment: EQUIPMENT as never, deployments: DEPLOYMENTS as never,
  deliveries: DELIVERIES as never, events: EVENTS as never, records: RECORDS as never,
  glossary: GLOSSARY as never,
  oob: OOB as never, landings: LANDINGS.map((l) => ({ ...l, tags: l.tags.join("|"), pros: l.pros.join("；"), cons: l.cons.join("；"), defenses: l.defenses.join("；"), units: l.units.join("|"), src: l.src.map((x) => x.url).join(" ") })) as never,
  "aid-docs": AID_DOCS.map((d) => ({ ...d, points: d.points.join("；") })) as never, "aid-routes": AID_ROUTES.map((r) => ({ ...r, needs: r.needs.join("；"), risks: r.risks.join("；") })) as never, videos: VIDEOS.map((v) => ({ ...v, tags: v.tags.join("|") })) as never,
  "image-credits": Object.entries(credits).map(([key, v]) => ({ key, ...(v as object) })) as never,
};
for (const [name, rows] of Object.entries(tables)) fs.writeFileSync(`${out}/${name}.csv`, toCSV(rows));
fs.writeFileSync(`${out}/briefs.json`, JSON.stringify(BRIEFS, null, 2));
console.log(Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, v.length])), "briefs", BRIEFS.length);

// 第三批：两岸专题数据
import { HISTORY_TIMELINE, SCENERY, QUICK_FACTS } from "../src/data/mainland";
fs.writeFileSync(`${out}/mainland-history.json`, JSON.stringify({ history: HISTORY_TIMELINE, scenery: SCENERY, quickFacts: QUICK_FACTS }, null, 2));
