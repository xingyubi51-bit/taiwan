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
import { PLA_STATEMENTS, PLA_OPS, PLA_CHANGES, PLA_TRENDS, PLA_VIDEOS } from "../src/data/pla";
import { PLA_UNITS } from "../src/data/plaUnits";
import { PLA_WEAPONS } from "../src/data/plaWeapons";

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

// 第五批：动员与战时生产
import { MOB_BODIES, MOB_NUMBERS, DEFENSE_WORKS, ODC_LAYERS, MOB_GAPS } from "../src/data/mobilize";
import { DRONE_TYPES, DRONE_TIMELINE, OUTPUT, ARSENALS, CLUSTERS, CIVIL_GEAR, INDUSTRY_RISKS } from "../src/data/industry";
fs.writeFileSync(`${out}/mobilize.json`, JSON.stringify({ bodies: MOB_BODIES, numbers: MOB_NUMBERS, layers: ODC_LAYERS, works: DEFENSE_WORKS, gaps: MOB_GAPS }, null, 2));
fs.writeFileSync(`${out}/industry.json`, JSON.stringify({ droneTypes: DRONE_TYPES, timeline: DRONE_TIMELINE, output: OUTPUT, arsenals: ARSENALS, clusters: CLUSTERS, civilGear: CIVIL_GEAR, risks: INDUSTRY_RISKS }, null, 2));
fs.writeFileSync(`${out}/drone-procurement.csv`, toCSV(DRONE_TYPES.map((d) => ({ ...d, total: d.y26 + d.y27 })) as never));
fs.writeFileSync(`${out}/arsenals.csv`, toCSV(ARSENALS.map((a) => ({ ...a, src: a.src.url })) as never));
fs.writeFileSync(`${out}/industry-clusters.csv`, toCSV(CLUSTERS.map((c) => ({ ...c, who: c.who.join("；"), src: c.src.url })) as never));
fs.writeFileSync(`${out}/defense-works.csv`, toCSV(DEFENSE_WORKS.map((w) => ({ ...w, src: w.src.map((x) => x.url).join(" ") })) as never));

// ---------- 第六批：解放军东部战区专题 ----------
const plaTables: Record<string, Record<string, unknown>[]> = {
  "pla-units": PLA_UNITS as never,
  "pla-weapons": PLA_WEAPONS.map((w) => ({ ...w, units: w.units.join("|") })) as never,
  "pla-statements": PLA_STATEMENTS as never,
  "pla-ops": PLA_OPS.map((o) => ({ ...o, firsts: o.firsts.join("；") })) as never,
  "pla-changes": PLA_CHANGES as never,
  "pla-trends": PLA_TRENDS.map((t) => ({ ...t, units: t.units.join("|") })) as never,
  "pla-videos": PLA_VIDEOS as never,
};
for (const [name, rows] of Object.entries(plaTables)) fs.writeFileSync(`${out}/${name}.csv`, toCSV(rows));
fs.writeFileSync(
  `${out}/pla-eastern-theater.json`,
  JSON.stringify({ exportedAt: new Date().toISOString(), note: "解放军东部战区专题数据集（公开来源整理；驻地到县市级；可信度见各条）。", units: PLA_UNITS, weapons: PLA_WEAPONS, statements: PLA_STATEMENTS, ops: PLA_OPS, changes: PLA_CHANGES, trends: PLA_TRENDS, videos: PLA_VIDEOS }, null, 2),
);
console.log("PLA export:", Object.entries(plaTables).map(([k, v]) => `${k}=${v.length}`).join(" "));

// ---------- 第七批：基地与武器部署 / 十年演变 / 视频与分析 ----------
import { PLA_BASES, weaponIndex } from "../src/data/plaBases";
import { EVO_ROWS, EVO_COMPARE, EVO_ADIZ, EVO_ADIZ_NOTE, EVO_OPS, EVO_ERAS } from "../src/data/plaEvolution";
import { PLA_MEDIA, MEDIA_REJECTED, MEDIA_METHOD, MEDIA_POSTERS } from "../src/data/plaMedia";
const p7Tables: Record<string, Record<string, unknown>[]> = {
  "pla-bases": PLA_BASES.map((b) => ({ ...b, units: b.units.join("；"), unitIds: (b.unitIds ?? []).join("|"), weapons: b.weapons.join("|") })) as never,
  "pla-evolution-matrix": EVO_ROWS.flatMap((r) => EVO_ERAS.map((e) => ({ branch: r.branch, era: e.label, eraNote: e.sub, text: r.cells[e.k], takeaway: r.takeaway }))) as never,
  "pla-evolution-compare": EVO_COMPARE as never,
  "pla-adiz-by-year": EVO_ADIZ.map((d) => ({ ...d })) as never,
  "pla-ops-focus": EVO_OPS as never,
  "pla-media": PLA_MEDIA.map((m) => ({ ...m, tags: m.tags.join("|") })) as never,
};
for (const [name, rows] of Object.entries(p7Tables)) fs.writeFileSync(`${out}/${name}.csv`, toCSV(rows));
fs.writeFileSync(
  `${out}/pla-batch7.json`,
  JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      note: "第七批：东部战区基地与武器部署、十年演变、视频与分析资料（公开来源整理；县市级；不含坐标与部队代号；可信度见各条）。",
      bases: PLA_BASES, weaponIndex: weaponIndex(), evolutionMatrix: EVO_ROWS, evolutionCompare: EVO_COMPARE,
      adizByYear: EVO_ADIZ, adizNote: EVO_ADIZ_NOTE, opsFocus: EVO_OPS, media: PLA_MEDIA, mediaMethod: MEDIA_METHOD, posters: MEDIA_POSTERS, rejectedSources: MEDIA_REJECTED,
    },
    null,
    2,
  ),
);
console.log("PLA batch7 export:", Object.entries(p7Tables).map(([k, v]) => `${k}=${v.length}`).join(" "));
