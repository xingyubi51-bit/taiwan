#!/usr/bin/env node
/**
 * 第十四批：城战轻型装备（防空 / 反坦克 / 班组便携火炮 / 小型无人机）图片抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域；缩放到 720px 宽 JPEG q60，写入 src/assets/img/，署名并入 credits.json
 * - 标题关键词过滤（MUST）避免误抓；抓不到的条目宁缺毋滥（页面会自动隐藏无图的卡片图区）
 * 用法：node tools/fetch-batch14-images.mjs [key ...]    依赖：ImageMagick (convert)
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
  { key: "b14-stinger-fire", q: ["FIM-92 Stinger firing soldier", "Stinger missile launch soldier shoulder", "Stinger MANPADS"], must: /Stinger/i },
  { key: "b14-m72-law", q: ["M72 LAW soldier firing", "M72 LAW rocket launcher", "M72 anti-tank weapon training"], must: /M72|LAW/i },
  { key: "b14-carl-gustaf", q: ["Carl Gustaf recoilless rifle soldier", "Carl Gustaf M3 MAAWS firing", "Carl Gustav 84mm"], must: /Carl|Gustaf|Gustav|MAAWS/i },
  { key: "b14-at4", q: ["AT4 anti-tank weapon soldier", "AT4 launcher firing", "M136 AT4"], must: /AT4|AT-4|M136/i },
  { key: "b14-tow-launch", q: ["TOW missile launch HMMWV", "BGM-71 TOW missile firing", "TOW-2B launcher"], must: /TOW/i },
  { key: "b14-mortar60", q: ["60mm mortar soldier firing", "M224 60mm mortar", "60 mm mortar crew"], must: /mortar/i },
  { key: "b14-grenade-launcher", q: ["M203 grenade launcher soldier", "40mm grenade launcher M79", "40mm grenade launcher soldier firing"], must: /grenade|M203|M79|40.?mm/i },
  { key: "b14-bofors40", q: ["Bofors 40 mm L/70 anti-aircraft gun", "Bofors 40mm anti-aircraft gun", "40 mm anti-aircraft gun"], must: /Bofors|40.?mm|anti-aircraft/i },
  { key: "b14-m230-chain", q: ["M230 chain gun 30mm", "30mm chain gun counter-UAS", "Apache M230 30 mm"], must: /M230|chain gun|30.?mm/i },
  { key: "b14-manpads-urban", q: ["MANPADS soldier rooftop urban", "man-portable air defense system soldier training", "Stinger missile soldier training exercise"], must: /MANPADS|Stinger|air defen[cs]e|missile/i },
  { key: "b14-recon-quad", q: ["Black Hornet nano drone", "military quadcopter reconnaissance soldier", "small unmanned aircraft system soldier launch"], must: /drone|UAS|quadcopter|Hornet|unmanned/i },
  { key: "b14-tadte-drone", q: ["TADTE 2023 drone", "Taipei Aerospace Defense Technology Exhibition drone", "台北國際航太暨國防工業展 無人機"], must: /TADTE|Taipei Aerospace|航太|drone|UAV/i },
  { key: "b14-counter-uas", q: ["counter-UAS drone jammer gun soldier", "anti-drone rifle jammer", "counter drone system military"], must: /counter|anti-drone|jammer|C-UAS|UAS/i },
  { key: "b14-urban-squad", q: ["soldiers urban combat training house clearing", "infantry squad urban training street", "military operations on urbanized terrain training"], must: /urban|MOUT|OUT|street|city|house/i },
  { key: "b14-rooftop-aa", q: ["Skyguard 35mm anti-aircraft Taiwan", "Oerlikon GDF 35 mm anti-aircraft gun", "Oerlikon twin 35mm gun"], must: /Oerlikon|Skyguard|35.?mm|GDF/i },
  { key: "b14-mortar81", q: ["81mm mortar soldiers firing training", "M252 81mm mortar", "mortar team 81 mm live fire"], must: /mortar/i, bad: /Swift|Vietnam|Nha Trang|River|boat|60/i },
  { key: "b14-recoilless-rifle", q: ["recoilless rifle soldiers firing", "M40 recoilless rifle firing", "90mm recoilless rifle M67"], must: /recoilless/i, bad: /model|toy|museum|jeep|pic1/i },
  { key: "b14-taiwan-army-aa", q: ["Republic of China Army air defense Stinger", "Taiwan Army Avenger air defense", "Taiwan military air defense exhibition"], must: /Taiwan|ROC|Republic of China|Avenger|Stinger/i, bad: /Desert Shield/i },
  { key: "b14-t112-troops", q: ["Taiwan Army soldiers urban training", "中華民國陸軍 城鎮 戰鬥 訓練", "ROC Army infantry training Taiwan"], must: /Taiwan|ROC|Republic of China|中華民國|陸軍/i },
  { key: "b14-fpv-strike", q: ["FPV drone soldier operator goggles", "military FPV drone pilot", "kamikaze drone quadcopter warhead"], must: /FPV|drone|quadcopter/i, bad: /racing|toy/i },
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
      if (item.bad && item.bad.test(p.title)) continue;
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
