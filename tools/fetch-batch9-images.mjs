#!/usr/bin/env node
/**
 * 第九批：无人系统 / 射程可视化 / 台军改革 图片抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域；缩放到 720px 宽 JPEG q60，写入 src/assets/img/，署名并入 credits.json
 * - 标题关键词过滤（MUST）避免误抓；抓不到的条目宁缺毋滥（页面会自动隐藏无图的卡片图区）
 * 用法：node tools/fetch-batch9-images.mjs [key ...]    依赖：ImageMagick (convert)
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "src/assets/img");
const CREDITS = path.join(ROOT, "src/data/credits.json");
const UA = "TaiwanStraitAtlas/1.2 (educational open-source project; contact via GitHub)";
const OK = /(CC BY|CC0|Public domain|PD|CC-BY|Attribution|USGov|Copyrighted free use)/i;
const strip = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const LIST = [
  { key: "b9-fpv", q: ["FPV drone soldier Ukraine", "FPV kamikaze drone", "first-person view drone military"], must: /FPV|drone|UAV/i },
  { key: "b9-vbat", q: ["V-BAT unmanned aircraft Shield AI", "Shield AI V-BAT", "V-BAT UAS"], must: /V-?BAT/i },
  { key: "b9-quadcopter", q: ["soldier launching quadcopter drone", "infantry reconnaissance drone squad", "soldiers operating small drone"], must: /drone|quadcopter|UAS|UAV/i },
  { key: "b9-counterdrone", q: ["counter-drone jammer rifle soldier", "anti-drone gun soldier", "counter-UAS system soldier"], must: /counter|anti-drone|jam|C-?UAS|UAS/i },
  { key: "b9-usv", q: ["unmanned surface vessel military", "Magura V5 naval drone", "Sea Baby naval drone", "uncrewed surface vessel"], must: /unmanned|uncrewed|naval drone|USV|Magura|Sea Baby/i },
  { key: "b9-pcl191", q: ["PCL-191", "PHL-16", "Chinese 370mm rocket launcher", "PLA Type 16 rocket launcher", "PHL-03 rocket launcher"], must: /191|PHL|rocket/i },
  { key: "b9-df26", q: ["DF-26", "Dongfeng-26", "DF-26 parade 2015", "DF-21D missile parade", "DF-17 parade"], must: /DF-?\\d\\d|Dongfeng/i },
  { key: "b9-s400", q: ["S-400 Triumf launcher", "S-400 missile system", "S-400 TEL"], must: /S-?400/i },
  { key: "b9-hq22", q: ["HQ-22 surface-to-air missile", "HQ-9B launcher parade", "HQ-9 launcher PLA"], must: /HQ-?\d/i },
  { key: "b9-yj18", q: ["YJ-18 missile", "YJ-12 anti-ship missile", "YJ-83 anti-ship missile"], must: /YJ-?\d/i },
  { key: "b9-gj11", q: ["GJ-11 Sharp Sword", "GJ-11 UCAV", "Gongji-11 drone"], must: /GJ-?11|Sharp Sword|Gongji/i },
  { key: "b9-wz7", q: ["WZ-7 Soaring Dragon", "WZ-7 UAV", "Xianglong UAV"], must: /WZ-?7|Soaring Dragon|Xianglong/i },
  { key: "b9-tb001", q: ["TB-001 drone", "Tengden TB-001", "Scorpion TB-001"], must: /TB-?001|Tengden|Scorpion/i },
  { key: "b9-ugv", q: ["unmanned ground vehicle military", "military robot dog", "Chinese unmanned ground vehicle"], must: /unmanned|robot|UGV|ground vehicle/i },
  { key: "b9-mp", q: ["ROC Military Police", "Taiwan Military Police Command", "Republic of China Military Police soldier"], must: /Taiwan|ROC|Republic of China|Military Police/i },
  { key: "b9-m142", q: ["M142 HIMARS firing", "HIMARS launch", "HIMARS rocket launcher"], must: /HIMARS|M142/i },
  { key: "b9-m109", q: ["M109A6 Paladin firing", "M109 Paladin howitzer", "M109 self-propelled howitzer"], must: /M109|Paladin/i },
  { key: "b9-javelin-team", q: ["Javelin missile team soldiers", "soldier firing Javelin", "FGM-148 Javelin crew"], must: /Javelin|FGM/i },
  { key: "b9-stinger-team", q: ["Stinger missile soldier launch", "FIM-92 Stinger team", "Stinger MANPADS gunner"], must: /Stinger|FIM-?92/i },
];

const credits = JSON.parse(fs.readFileSync(CREDITS, "utf8"));
const only = process.argv.slice(2);

async function api(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json&gsrsearch=" +
    encodeURIComponent(q);
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": UA } });
      if (r.status === 429) { await sleep(5000 * (i + 1)); continue; }
      if (!r.ok) return [];
      const j = await r.json();
      return Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index);
    } catch { await sleep(2000); }
  }
  return [];
}

for (const item of LIST) {
  if (only.length && !only.includes(item.key)) continue;
  if (credits[item.key] && fs.existsSync(path.join(IMG, item.key + ".jpg"))) continue;
  let done = false;
  for (const q of item.q) {
    const pages = await api(q);
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii || !/jpe?g/i.test(ii.mime) || ii.width < 700) continue;
      const m = ii.extmetadata || {};
      const lic = strip(m.LicenseShortName?.value);
      if (!OK.test(lic)) continue;
      if (item.must && !item.must.test(p.title)) continue;
      if (/(map|logo|flag|diagram|chart|svg|coat|model kit|toy|lego|stamp|poster|drawing|render|game|airsoft|figure)/i.test(p.title)) continue;
      const tmp = path.join(IMG, item.key + ".src.jpg");
      try {
        const r = await fetch(ii.thumburl, { headers: { "User-Agent": UA } });
        if (!r.ok) { await sleep(2500); continue; }
        fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
        execSync(`convert "${tmp}" -resize 720x -strip -interlace JPEG -quality 60 "${path.join(IMG, item.key + ".jpg")}"`, { stdio: "ignore" });
      } catch { try { fs.unlinkSync(tmp); } catch {} continue; }
      fs.unlinkSync(tmp);
      credits[item.key] = { title: p.title.replace(/^File:/, ""), author: strip(m.Artist?.value).slice(0, 120), license: lic, page: ii.descriptionurl };
      console.log("OK  ", item.key, "<-", p.title, "|", lic);
      done = true;
      break;
    }
    if (done) break;
    await sleep(900);
  }
  if (!done) console.log("MISS", item.key);
  fs.writeFileSync(CREDITS, JSON.stringify(credits, null, 2));
  await sleep(1200);
}
console.log("done");
