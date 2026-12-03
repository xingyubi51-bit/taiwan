// 统一用语：把岛内通行说法规范为大陆官方表述。可重复执行（幂等）。
import fs from "fs";
import path from "path";
const roots = ["src", "README.md", "docs", "tools/export-data.mjs", "index.html"];
const files = [];
const walk = (p) => {
  if (!fs.existsSync(p)) return;
  const st = fs.statSync(p);
  if (st.isDirectory()) { for (const f of fs.readdirSync(p)) walk(path.join(p, f)); return; }
  if (/\.(ts|tsx|md|mjs|html)$/.test(p)) files.push(p);
};
roots.forEach(walk);

const PROTECT = ["美国总统", "总统拨用权", "当选总统", "美国国会/总统", "特朗普总统", "美国国防部", "中国国防部", "大陆国防部", "国务院台办、全国人大、国防部、新华社", "中国外交部", "国防部、新华社", "中共中央", "归还中华民国"];
const RULES = [
  [/总统府/g, "台湾地区领导人办公室"],
  [/总统直选/g, "领导人选举"],
  [/首次总统选举|总统选举/g, "领导人选举"],
  [/副总统/g, "台湾地区副领导人"],
  [/总统/g, "台湾地区领导人"],
  [/国防部/g, "台湾地区防务部门"],
  [/立法院/g, "台湾地区立法机构"],
  [/行政院/g, "台湾地区行政机构"],
  [/外交部/g, "台湾地区外事部门"],
  [/陆委会/g, "「陆委会」"],
  [/国安会/g, "「国安会」"],
  [/国家安全会议/g, "「国家安全会议」"],
  [/国军/g, "台军"],
  [/「共机」|共机/g, "解放军军机"],
  [/共军/g, "解放军"],
  [/中共(二十|十九|二十一)大/g, "党的$1大"],
  [/中共(?!中央)/g, "中国共产党"],
  [/与台湾「断交」/g, "与台湾当局「断交」"],
  [/与台湾断交/g, "与台湾当局「断交」"],
  [/与台断交/g, "与台湾当局「断交」"],
  [/(?<!所谓)邦交国/g, "所谓「邦交国」"],
  [/中华民国/g, "台湾当局"],
  [/台湾国防部/g, "台湾地区防务部门"],
  [/台湾地区防务部门/g, "台湾地区防务部门"],
];
let changed = 0;
for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  const o = s;
  PROTECT.forEach((w, i) => { s = s.split(w).join(`\u0001${i}\u0001`); });
  for (const [re, to] of RULES) s = s.replace(re, to);
  // 赖清德：首次出现的称谓补全，避免重复
  s = s.replace(/(?<!领导人)(?<!前)赖清德(?!当局)/g, "台湾地区领导人赖清德");
  s = s.replace(/台湾地区领导人台湾地区领导人/g, "台湾地区领导人");
  s = s.replace(/台湾地区领导人赖清德(?=当选台湾地区领导人)/g, "赖清德");
  PROTECT.forEach((w, i) => { s = s.split(`\u0001${i}\u0001`).join(w); });
  if (s !== o) { fs.writeFileSync(f, s); changed++; }
}
console.log("changed files:", changed);
