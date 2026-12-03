// 用法：node tools/export-arms.mjs —— 导出第八批「单兵与分队武器」数据到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: {
    contents: `export * from "./src/data/arms"; export { PLA_ARMS } from "./src/data/armsPla"; export * from "./src/data/armsMisc";`,
    resolveDir: process.cwd(), loader: "ts",
  },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.arms-bundle.mjs", logLevel: "error",
});
const m = await import("./.arms-bundle.mjs");
fs.unlinkSync("tools/.arms-bundle.mjs");
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
const armCols = [
  ["id", (a) => a.id], ["阵营", (a) => (a.side === "PLA" ? "解放军" : "台方")], ["名称", (a) => a.name], ["类别", (a) => a.cat], ["层级", (a) => a.level],
  ["原产", (a) => a.origin], ["性能数据", (a) => a.specs.map(([k, v]) => k + "：" + v).join("；")], ["目标类别", (a) => a.targets], ["配发/采购目标", (a) => a.goal],
  ["说明", (a) => a.note], ["可信度", (a) => a.conf], ["来源", (a) => a.src], ["链接", (a) => a.url],
];
fs.mkdirSync("data-export", { recursive: true });
fs.writeFileSync("data-export/arms-pla.csv", csv(m.PLA_ARMS, armCols));
fs.writeFileSync("data-export/arms-tw.csv", csv(m.TW_ARMS, armCols));
fs.writeFileSync("data-export/arms-toe.csv", csv(m.TOE, [["层级", (r) => r.level], ["规模", (r) => r.size], ["解放军", (r) => r.pla.join("；")], ["台方", (r) => r.tw.join("；")]]));
fs.writeFileSync("data-export/arms-compare.csv", csv(m.COMPARE, [["项目", (r) => r.item], ["解放军", (r) => r.pla], ["台方", (r) => r.tw]]));
fs.writeFileSync("data-export/arms-targets.csv", csv(m.TARGET_MATRIX, [["目标类别", (r) => r.target], ["解放军", (r) => r.pla], ["台方", (r) => r.tw]]));
fs.writeFileSync("data-export/arms-tw-goals.csv", csv(m.TW_GOALS, [["项目", (r) => r.item], ["目标", (r) => r.target], ["进度", (r) => r.status], ["可信度", (r) => r.conf], ["来源", (r) => r.src], ["链接", (r) => r.url]]));
fs.writeFileSync("data-export/arms-voices.csv", csv(m.ARMS_VOICES, [["日期", (r) => r.date], ["发言人", (r) => r.who], ["原文摘录", (r) => r.text], ["来源", (r) => r.src], ["链接", (r) => r.url]]));
fs.writeFileSync("data-export/arms-batch8.json", JSON.stringify({ asOf: m.ARMS_AS_OF, pla: m.PLA_ARMS, tw: m.TW_ARMS, toe: m.TOE, compare: m.COMPARE, targets: m.TARGET_MATRIX, twGoals: m.TW_GOALS, plaGoals: m.PLA_GOALS, voices: m.ARMS_VOICES, sources: m.ARMS_SOURCES }, null, 2));
console.log("导出完成：PLA", m.PLA_ARMS.length, "条，台方", m.TW_ARMS.length, "条");
