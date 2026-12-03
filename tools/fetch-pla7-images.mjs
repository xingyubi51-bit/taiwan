#!/usr/bin/env node
/**
 * 第七批：基地、机场、舰艇与地理对照图片抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域 等可再利用许可
 * - 缩放到 720px 宽、JPEG q60，写入 src/assets/img/，并把署名并入 src/data/credits.json
 * 用法：node tools/fetch-pla7-images.mjs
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
  { key: "pla7-j10c", q: ["Chengdu J-10C PLAAF", "J-10C fighter Zhuhai", "Chengdu J-10 China"] },
  { key: "pla7-su30", q: ["Su-30MKK PLAAF", "Sukhoi Su-30MKK China", "Su-30 Chinese air force"] },
  { key: "pla7-j11b", q: ["Shenyang J-11B", "J-11B PLAAF fighter", "J-11 fighter China"] },
  { key: "pla7-jh7", q: ["Xian JH-7A", "JH-7 fighter bomber China", "JH-7A PLAAF"] },
  { key: "pla7-kj2000", q: ["KJ-2000 AEW", "KJ-2000 airborne early warning", "KJ-2000 PLAAF"] },
  { key: "pla7-df26", q: ["DF-26 missile Beijing parade 2015", "DF-26 IRBM TEL", "Dongfeng-26 launcher"] },
  { key: "pla7-yj12", q: ["YJ-12 anti-ship missile", "YJ-18 missile", "YJ-62 anti-ship missile"] },
  { key: "pla7-t052c", q: ["Type 052C destroyer", "Luyang II class destroyer", "052C destroyer Lanzhou"] },
  { key: "pla7-t056", q: ["Type 056 corvette", "Jiangdao class corvette", "Type 056A corvette PLAN"] },
  { key: "pla7-t903", q: ["Type 903 replenishment ship", "Fuchi class replenishment oiler", "Type 903A Gaoyouhu"] },
  { key: "pla7-t072", q: ["Type 072A landing ship", "Yuting class LST", "Type 072III landing ship"] },
  { key: "pla7-lcac", q: ["Type 726 LCAC", "Yuyi class LCAC", "Type 726 air cushion"] },
  { key: "pla7-fujian", q: ["Fujian aircraft carrier", "Chinese aircraft carrier Fujian sea trial", "Type 003 aircraft carrier"] },
  { key: "pla7-liaoning", q: ["Liaoning aircraft carrier", "Chinese aircraft carrier Liaoning 16", "CV-16 Liaoning"] },
  { key: "pla7-t99a", q: ["Type 99A main battle tank", "ZTZ-99A PLA", "Type 99 tank China"] },
  { key: "pla7-pcl181", q: ["PCL-181 howitzer", "PCL-181 155mm", "PLC-181 truck-mounted howitzer"] },
  { key: "pla7-ztl11", q: ["ZTL-11 assault vehicle", "ZBL-09 wheeled", "ZBL-08 infantry fighting vehicle"] },
  { key: "pla7-pingtan", q: ["Pingtan Island Fujian", "Pingtan Strait bridge", "Haitan Island Pingtan"] },
  { key: "pla7-xiamen", q: ["Xiamen Kinmen strait view", "Xiamen coastline Gulangyu", "Xiamen Dadan Kinmen Xiamen skyline"] },
  { key: "pla7-dongshan", q: ["Dongshan Island Fujian", "Dongshan Island Zhangzhou beach", "Dongshan Fujian coast"] },
  { key: "pla7-zhoushan", q: ["Zhoushan port", "Zhoushan harbour ships", "Zhoushan Islands Dinghai"] },
  { key: "pla7-ningbo", q: ["Ningbo Beilun port", "Ningbo Zhoushan port", "Ningbo harbor container"] },
  { key: "pla7-parade", q: ["Beijing military parade September 2025", "China Victory Day parade 2025 missiles", "PLA parade 2025 Tiananmen"] },
  { key: "pla7-hq16", q: ["HQ-16 surface-to-air missile", "HQ-16 launcher PLA", "HQ-16A China"] },
];

const MUST = {
  "pla7-j10c": /J-?10/i, "pla7-su30": /su-?30/i, "pla7-j11b": /J-?11/i, "pla7-jh7": /JH-?7/i, "pla7-kj2000": /KJ-?2000/i,
  "pla7-df26": /DF-?26|dongfeng|东风/i, "pla7-yj12": /YJ-?(12|18|62|83|21)/i, "pla7-t052c": /052C|luyang|lanzhou|changchun/i,
  "pla7-t056": /056|jiangdao|corvette/i, "pla7-t903": /903|fuchi|replenish|gaoyou|chaohu|qiandao/i, "pla7-t072": /072|yuting|landing|LST/i,
  "pla7-lcac": /726|LCAC|yuyi|air.?cushion/i, "pla7-fujian": /fujian|type 003|CV-18/i, "pla7-liaoning": /liaoning|CV-16/i,
  "pla7-t99a": /99A|ZTZ-?99|type 99/i, "pla7-pcl181": /PCL-?181|PLC-?181|181/i, "pla7-ztl11": /ZTL-?11|ZBL-?0|wheeled/i,
  "pla7-pingtan": /pingtan|haitan|平潭/i, "pla7-xiamen": /xiamen|kinmen|厦门|金门/i, "pla7-dongshan": /dongshan|东山/i,
  "pla7-zhoushan": /zhoushan|舟山|dinghai/i, "pla7-ningbo": /ningbo|beilun|宁波/i, "pla7-parade": /parade|阅兵/i, "pla7-hq16": /HQ-?16/i,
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
