// 用法：node tools/export-batch10.mjs —— 导出第十批（抗登陆杀伤链）数据到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: { contents: `export * from "./src/data/antilanding"; export * from "./src/data/antilanding2";`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.b10-bundle.mjs", logLevel: "error",
});
const m = await import("./.b10-bundle.mjs");
fs.unlinkSync("tools/.b10-bundle.mjs");
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
const W = (f, rows, cols) => fs.writeFileSync("data-export/" + f, csv(rows, cols));
const conf = [["可信度", (r) => r.conf], ["来源", (r) => r.src], ["链接", (r) => r.url]];
const pn = m.PHASES.map((p) => p.name);
W("antilanding-systems.csv", m.AL_SYSTEMS, [["id", (r) => r.id], ["名称", (r) => r.name], ["类别", (r) => r.cat], ["状态", (r) => r.status], ["★重点", (r) => (m.isKey(r) ? "★" : "")], ["研发/试验", (r) => (r.rd ? "是" : "")], ...pn.map((n, i) => [n + "影响", (r) => m.LEVEL_LABEL[r.lv[i]]]), ["现有/订购", (r) => r.qty], ["扩编/增购/研发计划", (r) => r.plan], ["射程/规格", (r) => r.range], ["对登陆各阶段的作用", (r) => r.how], ["制约", (r) => r.limit], ["中国政府视角", (r) => r.pla], ...conf]);
W("antilanding-tactics.csv", m.AL_TACTICS, [["id", (r) => r.id], ["战术", (r) => r.name], ["阶段", (r) => r.phases.map((p) => m.PHASES.find((x) => x.id === p).name).join("/")], ["影响", (r) => m.LEVEL_LABEL[r.lv]], ["台方说法", (r) => r.tw], ["为何可能造成重大损失(外界研判)", (r) => r.why], ["中国政府视角", (r) => r.pla], ["制约", (r) => r.limit], ...conf]);
W("antilanding-plans.csv", m.AL_PLANS, [["项目", (r) => r.item], ["单位", (r) => r.unit], ["累计节点", (r) => r.series.map((s) => s.y + ":" + s.n).join(" ")], ["目标", (r) => r.target], ["节点", (r) => r.steps.join("；")], ["预算", (r) => r.budget], ["风险", (r) => r.risk], ...conf]);
W("antilanding-rd.csv", m.AL_RD, [["项目", (r) => r.name], ["成熟度", (r) => m.RD_STAGES[r.stage]], ["目标", (r) => r.target], ["进度", (r) => r.timeline], ["研制方", (r) => r.partner], ["可能影响", (r) => r.threat], ...conf]);
W("antilanding-voices.csv", m.AL_VOICES, [["日期", (r) => r.date], ["发言人", (r) => r.who], ["提问", (r) => r.q], ["原文摘录", (r) => r.text], ["来源", (r) => r.src], ["链接", (r) => r.url]]);
W("antilanding-constraints.csv", m.AL_CONSTRAINTS, [["因素", (r) => r.h], ["说明", (r) => r.body], ...conf]);
W("antilanding-phases.csv", m.PHASES, [["阶段", (r) => r.name], ["范围", (r) => r.scope], ["解放军/中国政府视角", (r) => r.pla], ["台方思路", (r) => r.tw], ["最脆弱环节", (r) => r.weak]]);
fs.writeFileSync("data-export/batch10.json", JSON.stringify({ asOf: m.AL_AS_OF, phases: m.PHASES, systems: m.AL_SYSTEMS, tactics: m.AL_TACTICS, plans: m.AL_PLANS, rd: m.AL_RD, voices: m.AL_VOICES, logic: m.AL_LOGIC, constraints: m.AL_CONSTRAINTS, plaLogistics: m.PLA_LOGISTICS, boundary: m.AL_BOUNDARY }, null, 2));
console.log("导出完成：武器", m.AL_SYSTEMS.length, "· 战术", m.AL_TACTICS.length, "· 计划", m.AL_PLANS.length, "· 在研", m.AL_RD.length);
