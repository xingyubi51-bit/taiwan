#!/usr/bin/env node
/**
 * 第六批：解放军东部战区专题图片抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域 等可再利用许可
 * - 缩放到 720px 宽、JPEG q60，写入 src/assets/img/，并把署名并入 src/data/credits.json
 * 用法：node tools/fetch-pla-images.mjs
 * 依赖：ImageMagick (convert)
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "src/assets/img");
const CREDITS = path.join(ROOT, "src/data/credits.json");
const UA = "TaiwanStraitAtlas/1.1 (educational open-source project; contact via GitHub)";
const OK = /(CC BY|CC0|Public domain|PD|CC-BY|Attribution|USGov|Copyrighted free use)/i;
const strip = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const LIST = [
  { key: "pla-t075", q: ["Type 075 amphibious assault ship Hainan", "Type 075 landing helicopter dock", "Hainan LHD 31 PLAN"] },
  { key: "pla-t071", q: ["Type 071 amphibious transport dock", "Yuzhao class LPD Jinggangshan", "Kunlunshan LPD 998"] },
  { key: "pla-t055", q: ["Type 055 destroyer Nanchang", "Type 055 destroyer Renhai", "Renhai class cruiser PLAN"] },
  { key: "pla-t052d", q: ["Type 052D destroyer", "Luyang III class destroyer", "052D destroyer PLAN Kunming"] },
  { key: "pla-t054a", q: ["Type 054A frigate", "Jiangkai II frigate", "054A frigate PLAN"] },
  { key: "pla-t039a", q: ["Type 039A submarine Yuan class", "Yuan class submarine PLAN", "Type 039 submarine PLA Navy"] },
  { key: "pla-fujian", q: ["Fujian aircraft carrier Type 003", "Chinese aircraft carrier Fujian", "Type 003 carrier Jiangnan"] },
  { key: "pla-shandong", q: ["Shandong aircraft carrier 17", "Chinese aircraft carrier Shandong", "Type 002 aircraft carrier"] },
  { key: "pla-t076", q: ["Type 076 amphibious assault ship Sichuan", "Type 076 LHD", "Sichuan Type 076 Hudong"] },
  { key: "pla-j20", q: ["Chengdu J-20 PLAAF", "J-20 fighter Zhuhai", "Chengdu J-20 stealth fighter"] },
  { key: "pla-j16", q: ["Shenyang J-16 PLAAF", "J-16 fighter China", "Shenyang J-16 Zhuhai"] },
  { key: "pla-h6k", q: ["Xian H-6K bomber", "H-6K PLAAF bomber", "Xian H-6 bomber PLAAF"] },
  { key: "pla-kj500", q: ["KJ-500 AEW&C", "KJ-500 airborne early warning", "KJ-500 PLAAF"] },
  { key: "pla-zbd05", q: ["ZBD-05 amphibious infantry fighting vehicle", "ZBD-05 PLA", "Type 05 amphibious IFV"] },
  { key: "pla-ztd05", q: ["ZTD-05 amphibious assault vehicle", "ZTD-05 PLA Marine Corps", "Type 05 amphibious assault gun"] },
  { key: "pla-plz07b", q: ["PLZ-07B self-propelled howitzer", "PLZ-07 122mm self-propelled howitzer", "Type 07 howitzer PLA"] },
  { key: "pla-phl16", q: ["PHL-16 rocket launcher", "PCL-191 rocket launcher", "PHL-16 300mm MLRS Zhuhai"] },
  { key: "pla-phl03", q: ["PHL-03 rocket launcher", "PHL-03 300mm multiple rocket launcher", "Type 03 MLRS PLA"] },
  { key: "pla-hq17", q: ["HQ-17 air defense missile", "HQ-17A PLA", "HQ-17 Tor PLA Ground Force"] },
  { key: "pla-hq9", q: ["HQ-9 surface-to-air missile", "HQ-9B launcher", "HQ-9 SAM China"] },
  { key: "pla-df17", q: ["DF-17 missile parade", "DF-17 hypersonic missile", "Dongfeng-17 2019 parade"] },
  { key: "pla-df26", q: ["DF-26 missile parade", "DF-26 IRBM", "Dongfeng-26 parade 2015"] },
  { key: "pla-df16", q: ["DF-16 missile", "DF-15 missile", "DF-11 missile PLA Rocket Force"] },
  { key: "pla-df21", q: ["DF-21D missile", "DF-21 missile parade", "Dongfeng-21 PLARF"] },
  { key: "pla-z10", q: ["Z-10 attack helicopter", "WZ-10 PLA", "Changhe Z-10 helicopter"] },
  { key: "pla-z20", q: ["Z-20 helicopter", "Harbin Z-20 PLA", "Z-20 utility helicopter"] },
  { key: "pla-marines", q: ["PLA Navy Marine Corps", "Chinese marines amphibious", "PLANMC Marine Corps"] },
  { key: "pla-lcac", q: ["Type 726 LCAC", "Type 726 air cushion landing craft", "Yuyi class LCAC"] },
  { key: "pla-ca", q: ["China Coast Guard cutter Taiwan Strait", "China Coast Guard 5901", "China Coast Guard ship"] },
];


// 标题必须命中的关键词（防止搜索引擎把无关图片排在前面）
const MUST = {
  "pla-t075": /075|hainan|海南|LHD|amphib/i,
  "pla-t071": /071|yuzhao|LPD|amphib|mountain|山/i,
  "pla-t055": /055|renhai|nanchang|lhasa|DDG-10/i,
  "pla-t052d": /052|luyang|destroyer/i,
  "pla-t054a": /054|jiangkai|frigate/i,
  "pla-t039a": /039|yuan|submarine/i,
  "pla-fujian": /fujian|福建|type 003|CV-18/i,
  "pla-shandong": /shandong|山东|CV-17/i,
  "pla-t076": /076|sichuan|四川|yulan/i,
  "pla-j20": /J-?20|歼-?20|mighty dragon|weilong/i,
  "pla-j16": /J-?16/i,
  "pla-h6k": /H-?6/i,
  "pla-kj500": /KJ-?500/i,
  "pla-zbd05": /ZBD-?05|type 05|amphibious/i,
  "pla-ztd05": /ZTD-?05|ZBD-?05|type 05|PLA|China|Chinese/i,
  "pla-plz07b": /PLZ|type 07|howitzer.*(PLA|China|Chinese)|(PLA|China|Chinese).*howitzer/i,
  "pla-phl16": /PHL-?16|PCL-?191|PHL-?03|rocket launcher|MLRS/i,
  "pla-phl03": /PHL-?03|PHL-?16|PCL-?191|rocket/i,
  "pla-hq17": /HQ-?17|Tor/i,
  "pla-hq9": /HQ-?9/i,
  "pla-df17": /DF-?17|dongfeng|东风/i,
  "pla-df26": /DF-?26|dongfeng|东风/i,
  "pla-df16": /DF-?1[156]|dongfeng|东风/i,
  "pla-df21": /DF-?21|dongfeng|东风/i,
  "pla-z10": /Z-?10|WZ-?10/i,
  "pla-z20": /Z-?20/i,
  "pla-marines": /marine|陆战|PLANMC|PLAN/i,
  "pla-lcac": /726|LCAC|hovercraft|air.?cushion|yuyi/i,
  "pla-ca": /coast guard|海警|CCG/i,
};

const credits = JSON.parse(fs.readFileSync(CREDITS, "utf8"));
const only = process.argv.slice(2);

async function api(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=15&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800&format=json&gsrsearch=" +
    encodeURIComponent(q);
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url, { headers: { "User-Agent": UA } });
    if (r.status === 429) { await sleep(5000 * (i + 1)); continue; }
    if (!r.ok) return [];
    const j = await r.json();
    return Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index);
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
      if (!ii || !/jpe?g/i.test(ii.mime) || ii.width < 800) continue;
      const m = ii.extmetadata || {};
      const lic = strip(m.LicenseShortName?.value);
      if (!OK.test(lic)) continue;
      if (MUST[item.key] && !MUST[item.key].test(p.title)) continue;
      if (/(map|logo|flag|diagram|chart|svg|coat|model|toy|lego|stamp|poster|drawing|render)/i.test(p.title)) continue;
      const tmp = path.join(IMG, item.key + ".src.jpg");
      const r = await fetch(ii.thumburl, { headers: { "User-Agent": UA } });
      if (!r.ok) { await sleep(2500); continue; }
      fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
      try {
        execSync(`convert "${tmp}" -resize 720x -strip -interlace JPEG -quality 60 "${path.join(IMG, item.key + ".jpg")}"`, { stdio: "ignore" });
      } catch { fs.unlinkSync(tmp); continue; }
      fs.unlinkSync(tmp);
      credits[item.key] = {
        title: p.title.replace(/^File:/, ""),
        author: strip(m.Artist?.value).slice(0, 120),
        license: lic,
        page: ii.descriptionurl,
      };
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
