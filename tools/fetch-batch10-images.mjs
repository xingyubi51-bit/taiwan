#!/usr/bin/env node
/**
 * 第十批：抗登陆专题（水雷 / 登陆运输 / 滩头与后勤）图片抓取（Wikimedia Commons）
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
  { key: "b10-minelayer", q: ["Min Jiang class minelayer", "Taiwan Navy minelayer FMLB", "Republic of China Navy mine laying ship", "快速佈雷艦"], must: /mine|Min Jiang|佈雷|布雷|FMLB|Navy/i },
  { key: "b10-naval-mine", q: ["naval mine moored contact mine", "sea mine on display", "limpet mine naval mine museum", "bottom influence mine"], must: /mine/i },
  { key: "b10-roro", q: ["roll-on roll-off ferry China Bohai", "Ro-Ro passenger ferry Yantai", "Chinese ro-ro ferry ship", "roll-on/roll-off ship ramp"], must: /ro-?ro|roll-on|ferry/i },
  { key: "b10-hovercraft", q: ["Type 726 LCAC", "Yuyi class LCAC", "air cushion landing craft", "LCAC landing craft air cushion beach"], must: /LCAC|air cushion|hovercraft|Yuyi|726/i },
  { key: "b10-volcano", q: ["M136 Volcano mine system", "Volcano mine dispenser truck", "Volcano scatterable mine system"], must: /Volcano|mine/i },
  { key: "b10-mk48", q: ["Mk 48 torpedo", "MK-48 torpedo loading", "Mark 48 ADCAP torpedo"], must: /Mk|MK|Mark|torpedo/i },
  { key: "b10-minesweeper", q: ["Taiwan minesweeper", "Yung Feng class minehunter", "minehunter ship Republic of China Navy", "Aggressive class minesweeper"], must: /mine|Yung|sweeper|hunter/i },
  { key: "b10-cheetah", q: ["Cheetah armored vehicle Taiwan 105mm", "CM-32 Yunpao 105mm", "Taiwan armoured vehicle 105 mm gun"], must: /Cheetah|CM-?3|armou?red|Yunpao|105/i },
  { key: "b10-landing-ship", q: ["Type 071 amphibious transport dock", "Type 075 landing helicopter dock", "PLA Navy amphibious assault ship"], must: /071|075|amphibious|landing|dock/i },
  { key: "b10-amphib-exercise", q: ["PLA amphibious assault vehicle beach landing exercise", "ZBD-05 amphibious beach", "Chinese marines amphibious landing exercise"], must: /amphib|landing|marine|ZBD|beach/i },
  { key: "b10-anping", q: ["Anping class offshore patrol vessel Coast Guard Taiwan", "CGA Taiwan Anping patrol ship", "海巡署 安平艦"], must: /Anping|安平|Coast Guard|海巡|CGA/i },
  { key: "b10-patriot-pac3", q: ["PAC-3 MSE launch", "Patriot PAC-3 launcher firing"], must: /PAC|Patriot/i },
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
