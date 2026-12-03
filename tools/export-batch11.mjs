// 用法：node tools/export-batch11.mjs —— 导出第十一批（抗登陆视频库）数据到 data-export/（JSON + CSV）
import { build } from "esbuild";
import fs from "node:fs";
await build({
  stdin: { contents: `export * from "./src/data/avideo"; export { AL_SYS_BY_ID } from "./src/data/antilanding";`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: "tools/.b11-bundle.mjs", logLevel: "error", loader: { ".json": "json" },
});
const m = await import("./.b11-bundle.mjs");
fs.unlinkSync("tools/.b11-bundle.mjs");
const q = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
const csv = (rows, cols) => "\uFEFF" + [cols.map((c) => c[0]).join(","), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(","))].join("\n");
const W = (f, rows, cols) => fs.writeFileSync("data-export/" + f, csv(rows, cols));
const nm = (id) => m.AL_SYS_BY_ID[id]?.name ?? id;
const lk = (id) => m.VIDEO_LINKS.find((l) => l.id === id)?.url ?? id;

W("batch11-local-videos.csv", m.LOCAL_VIDEOS, [
  ["id", (r) => r.id], ["标题", (r) => r.title], ["来源", (r) => m.SIDE_LABEL[r.side]], ["同型示意", (r) => (r.analog ? "是" : "")],
  ["对应武器", (r) => r.systems.map(nm).join("；")], ["阶段", (r) => r.phases.join("/")], ["说明", (r) => r.desc], ["看什么", (r) => r.watch.join("；")], ["注意", (r) => r.caution],
  ["本地文件", (r) => m.MANIFEST[r.id]?.local], ["本地大小(B)", (r) => m.MANIFEST[r.id]?.localBytes], ["许可", (r) => m.MANIFEST[r.id]?.license], ["作者", (r) => m.MANIFEST[r.id]?.author], ["Commons 页面", (r) => m.MANIFEST[r.id]?.page],
]);
W("batch11-video-links.csv", m.VIDEO_LINKS, [
  ["id", (r) => r.id], ["类别", (r) => r.kind], ["标题", (r) => r.title], ["来源", (r) => r.outlet], ["日期", (r) => r.date], ["对应武器", (r) => r.systems.map(nm).join("；")],
  ["在研/试验", (r) => (r.rd ? "是" : "")], ["概述", (r) => r.summary], ["看点", (r) => r.watch], ["可信度", (r) => r.conf], ["链接", (r) => r.url],
]);
W("batch11-guides.csv", m.GUIDES, [
  ["武器", (r) => nm(r.sys)], ["为什么看", (r) => r.why], ["规模与进度", (r) => r.scale], ["在研/试验", (r) => r.rd], ["看什么", (r) => r.watch.join("；")],
  ["本地视频", (r) => r.videos.join("；")], ["链接", (r) => r.links.map(lk).join("；")], ["中国政府视角", (r) => r.pla],
]);
W("batch11-new-rd.csv", m.NEW_RD, [
  ["项目", (r) => r.name], ["类型", (r) => r.kind], ["阶段", (r) => m.RD11_STAGES[r.stage]], ["事实", (r) => r.facts], ["对登陆各阶段的意义", (r) => r.relevance],
  ["可信度", (r) => r.conf], ["来源", (r) => r.src], ["链接", (r) => r.links.map(lk).join("；")],
]);
W("batch11-timeline.csv", m.TIMELINE11, [["日期", (r) => r.date], ["事件", (r) => r.title], ["说明", (r) => r.text], ["武器", (r) => r.systems.map(nm).join("；")], ["链接", (r) => r.links.map(lk).join("；")]]);
fs.writeFileSync("data-export/batch11.json", JSON.stringify({ asOf: m.AV_AS_OF, localVideos: m.LOCAL_VIDEOS, manifest: m.MANIFEST, links: m.VIDEO_LINKS, guides: m.GUIDES, newRd: m.NEW_RD, timeline: m.TIMELINE11, mainlandBrief: m.MAINLAND_BRIEF, cnVoice: m.CN_VOICE_NEW, boundary: m.AV_BOUNDARY }, null, 2));
console.log("导出完成：本地视频", m.LOCAL_VIDEOS.length, "· 链接", m.VIDEO_LINKS.length, "· 指引", m.GUIDES.length, "· 新增在研", m.NEW_RD.length, "· 时间线", m.TIMELINE11.length);
