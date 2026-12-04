// 用法：node tools/export-urban.mjs —— 导出第十三批（滩头稳固后：城镇防御、巷战、平民影响与武器）到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: { contents: `export * from "./src/data/urban";`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.b13-bundle.mjs", logLevel: "error",
});
const m = await import("./.b13-bundle.mjs");
fs.unlinkSync("tools/.b13-bundle.mjs");
const CONF = { confirmed: "官方/多源确认", reported: "媒体报道", unverified: "待核实" };
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
const stageName = Object.fromEntries(m.UB_STAGES.map((s) => [s.id, s.name]));
fs.writeFileSync("data-export/urban-stages.csv", csv(m.UB_STAGES, [
  ["阶段", (r) => r.n], ["名称", (r) => r.name], ["台方公开说法", (r) => r.tw], ["公开做法", (r) => r.how.join(" / ")], ["对平民的影响", (r) => r.civ],
  ["武器", (r) => r.weapons.join(",")], ["局限", (r) => r.limit], ["可信度", (r) => CONF[r.conf]], ["来源", (r) => r.src + " " + r.url],
]));
fs.writeFileSync("data-export/urban-tactics.csv", csv(m.UB_TACTICS, [
  ["id", (r) => r.id], ["战术", (r) => r.name], ["阶段", (r) => r.stages.map((s) => stageName[s]).join(" / ")], ["做法", (r) => r.what], ["佐证", (r) => r.evidence],
  ["平民影响", (r) => r.civ], ["局限", (r) => r.limit], ["外界对解放军应对的研判", (r) => r.pla], ["可信度", (r) => CONF[r.conf]], ["来源", (r) => r.src + " " + r.url],
]));
fs.writeFileSync("data-export/urban-weapons.csv", csv(m.UB_WEAPONS, [
  ["id", (r) => r.id], ["武器", (r) => r.name], ["类别", (r) => r.cat], ["状态", (r) => r.status], ["阶段", (r) => r.stages.map((s) => stageName[s]).join(" / ")],
  ["用途", (r) => r.role], ["数量/口径", (r) => r.qty], ["备注", (r) => r.note], ["可信度", (r) => CONF[r.conf]], ["来源", (r) => r.src + " " + r.url],
]));
fs.writeFileSync("data-export/urban-civil.csv", csv(m.UB_CIVIL, [
  ["id", (r) => r.id], ["项目", (r) => r.name], ["台方公开措施", (r) => r.tw], ["缺口/风险", (r) => r.gap], ["关键数字", (r) => (r.nums || []).join(" | ")], ["可信度", (r) => CONF[r.conf]], ["来源", (r) => r.src + " " + r.url],
]));
fs.writeFileSync("data-export/urban-exercises.csv", csv(m.UB_EXERCISES, [["日期", (r) => r.date], ["名称", (r) => r.name], ["内容", (r) => r.what], ["对应", (r) => r.link], ["来源", (r) => r.url]]));
fs.writeFileSync("data-export/urban-sources.csv", csv(m.UB_SOURCES, [["类别", (r) => r.kind], ["标题", (r) => r.title], ["发布方", (r) => r.org], ["日期", (r) => r.date], ["链接", (r) => r.url]]));
fs.writeFileSync("data-export/urban-batch13.json", JSON.stringify({
  asOf: m.UB_AS_OF, boundary: m.UB_BOUNDARY, stages: m.UB_STAGES, tactics: m.UB_TACTICS, weapons: m.UB_WEAPONS, civil: m.UB_CIVIL, cases: m.UB_CASES,
  gaps: m.UB_GAPS, plaViews: m.UB_PLA, voices: m.UB_VOICES, exercises: m.UB_EXERCISES, sources: m.UB_SOURCES,
}, null, 2));
console.log("导出完成：阶段", m.UB_STAGES.length, "· 战术", m.UB_TACTICS.length, "· 武器", m.UB_WEAPONS.length, "· 平民项", m.UB_CIVIL.length, "· 来源", m.UB_SOURCES.length);
