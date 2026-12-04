// 用法：node tools/export-citykit.mjs —— 导出第十四批（城战轻型装备保有量）到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: { contents: `export * from "./src/data/citykit";`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.b14-bundle.mjs", logLevel: "error",
});
const m = await import("./.b14-bundle.mjs");
fs.unlinkSync("tools/.b14-bundle.mjs");
const CONF = { confirmed: "官方/多源确认", reported: "媒体报道", unverified: "待核实" };
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
const srcs = (r) => r.src.map(([n, u]) => n + " " + u).join(" ; ");

fs.writeFileSync("data-export/citykit-items.csv", csv(m.KIT, [
  ["id", (r) => r.id], ["类别", (r) => r.group], ["子类", (r) => r.cat], ["装备", (r) => r.name], ["英文名", (r) => r.nameEn], ["产地", (r) => r.origin],
  ["状态", (r) => r.status], ["现役点估计", (r) => r.qty], ["保有量说明", (r) => r.qtyText], ["口径", (r) => r.basis], ["在途/订购/规划", (r) => r.pending],
  ["在途点估计", (r) => r.pendingQty], ["公开性能", (r) => r.spec], ["城镇作战中的位置", (r) => r.urban], ["口径冲突", (r) => r.conflict],
  ["可信度", (r) => CONF[r.conf]], ["时点", (r) => r.asOf], ["来源", srcs],
]));
const userRows = m.KIT.flatMap((k) => k.users.map((u) => ({ id: k.id, name: k.name, ...u })));
fs.writeFileSync("data-export/citykit-users.csv", csv(userRows, [["id", (r) => r.id], ["装备", (r) => r.name], ["使用单位", (r) => r.user], ["数量", (r) => r.qty], ["说明", (r) => r.note]]));
fs.writeFileSync("data-export/citykit-totals.csv", csv(m.KIT_TOTALS, [["类别", (r) => r.group], ["装备", (r) => r.label], ["现役/已知", (r) => r.inService], ["在途/订购/规划", (r) => r.pending], ["单位", (r) => r.unit], ["备注", (r) => r.note]]));
fs.writeFileSync("data-export/citykit-by-unit.csv", csv(m.KIT_USER_ROWS, [
  ["使用单位", (r) => r.user], ["说明", (r) => r.desc], ["防空", (r) => r.cells["防空"]], ["反坦克", (r) => r.cells["反坦克"]], ["班组便携火炮", (r) => r.cells["班组便携火炮"]], ["小型无人机", (r) => r.cells["小型无人机"]],
  ["可信度", (r) => CONF[r.conf]], ["来源", (r) => r.src + " " + r.url],
]));
fs.writeFileSync("data-export/citykit-timeline.csv", csv(m.KIT_TIMELINE, [["日期", (r) => r.date], ["类别", (r) => r.group], ["事件", (r) => r.text], ["可信度", (r) => CONF[r.conf]], ["来源", (r) => r.src + " " + r.url]]));
fs.writeFileSync("data-export/citykit-conflicts.csv", csv(m.KIT_CONFLICTS, [["项目", (r) => r.item], ["口径A", (r) => r.a], ["口径B", (r) => r.b], ["原因/处理", (r) => r.why]]));
fs.writeFileSync("data-export/citykit-sources.csv", csv(m.KIT_SOURCES, [["名称", (r) => r.name], ["链接", (r) => r.url], ["关联", (r) => r.note]]));
fs.writeFileSync("data-export/citykit-batch14.json", JSON.stringify({ asOf: m.KIT_AS_OF, notes: m.KIT_NOTES, items: m.KIT, totals: m.KIT_TOTALS, byUnit: m.KIT_USER_ROWS, timeline: m.KIT_TIMELINE, conflicts: m.KIT_CONFLICTS, sources: m.KIT_SOURCES }, null, 2));
console.log("导出完成：装备", m.KIT.length, "· 使用单位记录", userRows.length, "· 时间线", m.KIT_TIMELINE.length, "· 口径冲突", m.KIT_CONFLICTS.length, "· 来源", m.KIT_SOURCES.length);
