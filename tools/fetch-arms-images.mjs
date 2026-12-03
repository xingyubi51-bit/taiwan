#!/usr/bin/env node
/**
 * 第八批：单兵与分队武器图片抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域；缩放到 720px 宽 JPEG q60，写入 src/assets/img/，署名并入 credits.json
 * - 标题关键词过滤（MUST）避免误抓；抓不到的条目宁缺毋滥（页面会自动隐藏无图的卡片图区）
 * 用法：node tools/fetch-arms-images.mjs [key ...]    依赖：ImageMagick (convert)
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
  { key: "arms-tow", q: ["BGM-71 TOW missile launcher", "TOW anti-tank missile firing", "TOW missile Humvee"], must: /TOW/i },
  { key: "arms-m72", q: ["M72 LAW rocket launcher", "M72 LAW soldier", "M72A7 LAW"], must: /M72|LAW/i },
  { key: "arms-at4", q: ["AT4 anti-tank weapon soldier", "M136 AT4", "AT4 launcher"], must: /AT-?4|M136/i },
  { key: "arms-mk19", q: ["Mk 19 grenade launcher", "Mk19 automatic grenade launcher", "MK-19 40mm"], must: /Mk.?19/i },
  { key: "arms-m2", q: ["M2 Browning machine gun soldier", "M2HB heavy machine gun", "Browning M2 .50 cal"], must: /M2|Browning/i },
  { key: "arms-mortar", q: ["120mm mortar crew firing", "M224 mortar 60mm", "81mm mortar firing"], must: /mortar/i },
  { key: "arms-switchblade", q: ["Switchblade 300 loitering munition", "Switchblade drone launch", "AeroVironment Switchblade"], must: /switchblade/i },
  { key: "arms-m249", q: ["M249 SAW soldier", "M249 light machine gun", "FN Minimi"], must: /M249|SAW|Minimi/i },
  { key: "arms-qbz191", q: ["QBZ-191 rifle", "Type 191 assault rifle PLA", "QBZ-191 PLA soldier"], must: /191/i },
  { key: "arms-qbz95", q: ["QBZ-95 rifle", "Type 95 assault rifle PLA", "QBZ-95 soldier"], must: /QBZ|Type 95|95/i },
  { key: "arms-qjy201", q: ["QJY-201 machine gun", "QJB-201 machine gun", "Type 201 machine gun PLA"], must: /201/i },
  { key: "arms-qbu88", q: ["QBU-88 sniper rifle", "Type 88 sniper rifle", "QBU-88"], must: /88|QBU/i },
  { key: "arms-qlz87", q: ["QLZ-87 grenade launcher", "QLZ-04 grenade launcher", "35mm automatic grenade launcher China"], must: /QLZ|QLB|grenade/i },
  { key: "arms-pf97", q: ["PF-97 rocket launcher", "PF-89 rocket launcher", "Chinese disposable rocket launcher PF-97", "PF-98 recoilless 120mm", "PF-89 80mm China", "Type 89 rocket launcher Chinese PLA", "PLA rocket launcher soldier"], must: /PF-?(89|97|98|11)|rocket|Type 89|Type 98/i },
  { key: "arms-hj12", q: ["HJ-12 anti-tank missile", "HJ-12 Red Arrow", "HJ-8 anti-tank missile"], must: /HJ-?(12|8)/i },
  { key: "arms-fn6", q: ["FN-6 MANPADS", "QW-2 MANPADS", "HN-5 MANPADS China", "FN-16 MANPADS"], must: /FN-?\d|QW-?\d|HN-?\d|MANPADS/i },
  { key: "arms-plz05", q: ["PLZ-05 self-propelled howitzer", "PLZ-05 155mm", "PLZ-05 PLA"], must: /PLZ|PLC|howitzer/i },
  { key: "arms-zbl08", q: ["ZBL-08 infantry fighting vehicle", "Type 08 wheeled armored vehicle", "VN1 armored vehicle"], must: /ZBL|Type 08|VN1|ZSL/i },
  { key: "arms-zbd04a", q: ["ZBD-04A infantry fighting vehicle", "ZBD-04 IFV", "Type 04 IFV"], must: /ZBD-?04|Type 04/i },
  { key: "arms-mengshi", q: ["Dongfeng Mengshi", "Mengshi CTL-181", "Dongfeng EQ2050 Mengshi PLA"], must: /Mengshi|EQ2050|CTL|CSK/i },
  { key: "arms-pgz09", q: ["PGZ-09 anti-aircraft", "PGZ-95 anti-aircraft", "Type 95 self-propelled anti-aircraft gun"], must: /PGZ|Type 95|Type 09/i },
  { key: "arms-ztq15", q: ["Type 15 light tank", "ZTQ-15 light tank", "ZTQ-15 Type 15 PLA"], must: /Type 15|ZTQ/i },
  { key: "arms-pla-soldier", q: ["PLA soldier Type 07 uniform rifle", "People's Liberation Army soldier QBZ-95", "Chinese soldier Type 07 camouflage"], must: /PLA|Chinese|China|People/i },
  { key: "arms-tw-soldier", q: ["ROC Army soldier T91 rifle", "Republic of China Army soldier DCCU", "ROCA infantry T91 helmet", "ROC Army soldiers Han Kuang", "Taiwanese soldiers exercise rifle", "ROCA Soldier T91", "Taiwan army soldier combat uniform"], must: /ROC|Taiwan|T91|DCCU|Republic of China|Han Kuang/i },
  { key: "arms-tw-t75", q: ["T75 light machine gun Taiwan", "ROC Army T74 machine gun", "ROCA machine gun gunner"], must: /T7[45]|ROC|Taiwan/i },
  { key: "arms-tw-hmmwv", q: ["ROCA Humvee TOW", "ROC Army HMMWV TOW launcher", "ROCA CM-25 TOW"], must: /ROC|Taiwan|CM-?25|Humvee|HMMWV/i },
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
