// 用法：node tools/export-batch9.mjs —— 导出第九批（台军改革 / 无人系统 / 小班组 / 射程）数据到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: {
    contents: `export * from "./src/data/reform"; export * from "./src/data/drone"; export * from "./src/data/squad"; export * from "./src/data/ranges";`,
    resolveDir: process.cwd(), loader: "ts",
  },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.b9-bundle.mjs", logLevel: "error",
});
const m = await import("./.b9-bundle.mjs");
fs.unlinkSync("tools/.b9-bundle.mjs");
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
const W = (f, rows, cols) => fs.writeFileSync("data-export/" + f, csv(rows, cols));
const conf = [["可信度", (r) => r.conf], ["来源", (r) => r.src], ["链接", (r) => r.url]];
fs.mkdirSync("data-export", { recursive: true });
W("reform-timeline.csv", m.REFORM_TIMELINE, [["日期", (r) => r.date], ["类型", (r) => r.kind], ["标题", (r) => r.title], ["内容", (r) => r.body], ...conf]);
W("reform-structure.csv", m.STRUCT_CHANGES, [["单位", (r) => r.unit], ["调整前", (r) => r.before], ["调整后/规划", (r) => r.after], ["台方理由", (r) => r.why], ["对单兵与小班组的影响", (r) => r.small], ...conf]);
W("reform-focus.csv", m.FOCUS_SHIFTS, [["维度", (r) => r.dim], ["2022 年前", (r) => r.before], ["2022 年后", (r) => r.after], ["推动因素", (r) => r.driver], ["中国政府/解放军同期", (r) => r.pla]]);
W("reform-budget.csv", m.BUDGET_ROWS, [["项目", (r) => r.label], ["金额(NT$亿)", (r) => r.yi], ["说明", (r) => r.note], ...conf]);
W("reform-gaps.csv", m.REFORM_GAPS, [["议题", (r) => r.topic], ["发现", (r) => r.finding], ...conf]);
W("reform-voices.csv", m.REFORM_VOICES, [["日期", (r) => r.date], ["发言人", (r) => r.who], ["提问", (r) => r.q], ["原文摘录", (r) => r.text], ["来源", (r) => r.src], ["链接", (r) => r.url]]);
W("drone-systems.csv", m.DRONE_SYSTEMS, [["id", (r) => r.id], ["领域", (r) => r.domain], ["名称", (r) => r.name], ["使用单位", (r) => r.owner], ["任务", (r) => r.role], ["级别", (r) => r.cls], ["状态", (r) => r.status], ["数量与进度", (r) => r.qty], ["性能", (r) => r.perf], ["说明", (r) => r.note], ...conf]);
W("drone-units.csv", m.DRONE_UNITS, [["单位", (r) => r.unit], ["说明", (r) => r.detail], ["时间", (r) => r.when], ...conf]);
W("squad-weights.csv", m.WEIGHTS, [["类别", (r) => r.cat], ["2016–2021", (r) => r.p1], ["2022–2024", (r) => r.p2], ["2025–2026", (r) => r.p3], ["说明(编者判断)", (r) => r.why]]);
W("squad-levels.csv", m.LEVEL_ROWS, [["层级", (r) => r.level], ["此前", (r) => r.before], ["2022 后", (r) => r.after], ["规划", (r) => r.plan], ...conf]);
W("squad-buy.csv", m.BUY_ROWS, [["品项", (r) => r.item], ["数量/金额", (r) => r.qty], ["状态", (r) => r.status], ...conf]);
W("squad-teams.csv", m.TEAM_TYPES, [["小编队", (r) => r.name], ["规模(类型参考)", (r) => r.size], ["装备", (r) => r.gear], ["用途", (r) => r.role], ["台方", (r) => r.tw], ["解放军", (r) => r.pla]]);
W("range-weapons.csv", m.RANGE_WEAPONS, [["id", (r) => r.id], ["阵营", (r) => r.side], ["名称", (r) => r.name], ["类别", (r) => r.cat], ["射程km(中位)", (r) => r.km], ["射程km(较高说法)", (r) => r.kmHigh], ["口径", (r) => r.basis], ["说明", (r) => r.note], ...conf]);
W("range-origins.csv", m.RANGE_ORIGINS, [["id", (r) => r.id], ["阵营", (r) => r.side], ["参考区域", (r) => r.label], ["纬度", (r) => r.lat], ["经度", (r) => r.lng], ["说明", (r) => r.note]]);
fs.writeFileSync("data-export/batch9.json", JSON.stringify({ asOf: m.REFORM_AS_OF, reform: { timeline: m.REFORM_TIMELINE, structure: m.STRUCT_CHANGES, focus: m.FOCUS_SHIFTS, budget: m.BUDGET_ROWS, specialItems: m.SPECIAL_ITEMS, gaps: m.REFORM_GAPS, voices: m.REFORM_VOICES }, drone: { systems: m.DRONE_SYSTEMS, units: m.DRONE_UNITS, layers: m.LAYERS, pla: m.PLA_DRONES }, squad: { weights: m.WEIGHTS, levels: m.LEVEL_ROWS, buy: m.BUY_ROWS, teams: m.TEAM_TYPES, evidence: m.EVIDENCE, pla: m.PLA_SQUAD }, range: { weapons: m.RANGE_WEAPONS, origins: m.RANGE_ORIGINS, refCities: m.REF_CITIES, presets: m.RANGE_PRESETS } }, null, 2));
console.log("导出完成：时间线", m.REFORM_TIMELINE.length, "· 无人装备", m.DRONE_SYSTEMS.length, "· 射程武器", m.RANGE_WEAPONS.length);
