// 用法：node tools/export-inventory.mjs —— 导出第十二批（台军现役装备保有量与部署）到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: { contents: `export * from "./src/data/inventory";`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.b12-bundle.mjs", logLevel: "error", loader: { ".json": "json" },
});
const m = await import("./.b12-bundle.mjs");
fs.unlinkSync("tools/.b12-bundle.mjs");
const CONF = { confirmed: "官方/多源确认", reported: "媒体报道", unverified: "待核实" };
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
fs.writeFileSync("data-export/inventory.csv", csv(m.INVENTORY, [
  ["id", (r) => r.id], ["军种", (r) => r.branch], ["类别", (r) => r.cat], ["装备", (r) => r.name], ["英文名", (r) => r.nameEn], ["产地", (r) => r.origin],
  ["保有量(点估计)", (r) => r.qty ?? ""], ["保有量说明", (r) => r.qtyText], ["数字口径", (r) => r.basis], ["在途/订购", (r) => r.pending], ["可信度", (r) => CONF[r.conf]],
  ["数据时点", (r) => r.asOf], ["用途", (r) => r.role], ["备注", (r) => r.note], ["配图", (r) => r.img], ["来源", (r) => r.src.map((s) => s[0] + " " + s[1]).join(" | ")],
]));
const flat = m.INVENTORY.flatMap((i) => i.deploy.map((d) => ({ i, d })));
fs.writeFileSync("data-export/inventory-deploy.csv", csv(flat, [
  ["装备id", (r) => r.i.id], ["装备", (r) => r.i.name], ["军种", (r) => r.i.branch], ["区域", (r) => r.d.region], ["位置(县市/基地级)", (r) => r.d.place],
  ["所属部队", (r) => r.d.unit], ["上级", (r) => r.d.parent], ["该部队数量", (r) => r.d.count], ["说明", (r) => r.d.note], ["可信度", (r) => CONF[r.d.conf]],
]));
fs.writeFileSync("data-export/inventory.json", JSON.stringify({ asOf: m.INV_AS_OF, notes: m.INV_NOTES, headlines: m.HEADLINES, items: m.INVENTORY }, null, 2));
console.log("导出完成：装备", m.INVENTORY.length, "· 部署记录", flat.length);
