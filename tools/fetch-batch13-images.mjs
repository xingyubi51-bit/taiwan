#!/usr/bin/env node
/**
 * 第十三批：滩头稳固后的城镇防御（巷战 / 平民 / 武器）图片抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域；缩放到 720px 宽 JPEG q60，写入 src/assets/img/，署名并入 credits.json
 * - 标题关键词过滤（MUST）避免误抓；抓不到的条目宁缺毋滥（页面会自动隐藏无图的卡片图区）
 * 用法：node tools/fetch-batch13-images.mjs [key ...]    依赖：ImageMagick (convert)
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
  { key: "b13-taipei-skyline", q: ["Taipei skyline Xinyi district", "Taipei city dense buildings aerial", "Taipei 101 skyline cityscape"], must: /Taipei|台北|臺北/i },
  { key: "b13-taipei-streets", q: ["Taipei street alley scooters", "Taipei dense street apartment buildings", "Taipei Wanhua street"], must: /Taipei|台北|臺北|Wanhua|萬華/i },
  { key: "b13-mrt-station", q: ["Taipei Metro station platform", "Taipei MRT Ximen station", "Taipei Main Station underground concourse"], must: /Taipei|MRT|Metro|台北|臺北|Ximen|西門/i },
  { key: "b13-airraid-drill", q: ["Wan An exercise Taiwan", "萬安演習", "防空演習 民眾 疏散", "Taiwan air defense drill civilians shelter"], must: /萬安|Wan-?An|防空|air defen[cs]e|air raid/i },
  { key: "b13-shelter-sign", q: ["Taiwan air raid shelter", "防空避難 標示", "防空避難室 標誌 台灣", "Taiwan basement parking shelter sign"], must: /shelter|避難|防空|air raid|air-raid/i },
  { key: "b13-han-kuang-urban", q: ["Han Kuang", "漢光演習", "Han Kuang exercise Taiwan army"], must: /Han Kuang|漢光/i },
  { key: "b13-reservists", q: ["Taiwan army reservist", "後備 教召", "ROC Army reserve training"], must: /reserv|後備|教召|Taiwan|ROC/i },
  { key: "b13-military-police", q: ["Republic of China Military Police", "憲兵 憲兵指揮部 演練", "Taiwan military police Presidential Office guard"], must: /military police|憲兵|Taiwan|ROC|Republic of China/i },
  { key: "b13-cm34", q: ["CM-34 Clouded Leopard", "CM-32 Clouded Leopard", "雲豹甲車 CM-32", "Clouded Leopard armored vehicle Taiwan"], must: /Clouded Leopard|雲豹|CM-?3/i },
  { key: "b13-m1a2t", q: ["M1A2T Abrams Taiwan", "M1A2T 戰車", "Taiwan M1 Abrams tank"], must: /M1A2T|Abrams|M1|戰車/i },
  { key: "b13-t91", q: ["Taiwan Army soldiers rifle drill", "中華民國陸軍 步槍 射擊", "ROC Army soldier rifle"], must: /Taiwan|ROC|Republic of China|中華民國|陸軍/i },
  { key: "b13-m4a1", q: ["M4A1 carbine soldier urban training", "M4 carbine urban combat training house", "soldier M4 carbine room clearing"], must: /M4|carbine|urban|training/i },
  { key: "b13-120mortar", q: ["120mm mortar crew firing", "120 mm mortar Taiwan army", "M2 120mm mortar training"], must: /mortar|迫擊砲/i },
  { key: "b13-hesco", q: ["Hesco bastion barrier", "concrete barrier urban checkpoint", "steel hedgehog anti-tank obstacle", "Czech hedgehog anti-tank obstacle"], must: /Hesco|barrier|hedgehog|obstacle|anti-tank|tank trap/i },
  { key: "b13-tamsui-river", q: ["Tamsui River Taipei", "Danshui River", "Guandu Bridge"], must: /Tamsui|Danshui|Guandu|淡水|關渡/i },
  { key: "b13-danjiang-bridge", q: ["Danjiang Bridge Tamsui", "淡江大橋", "Danjiang Bridge construction"], must: /Danjiang|淡江/i },
  { key: "b13-fpv-drone", q: ["FPV drone quadcopter military", "first-person view racing drone", "FPV drone Ukraine soldier"], must: /FPV|drone|quadcopter/i },
  { key: "b13-switchblade", q: ["Switchblade 300 loitering munition", "AeroVironment Switchblade", "loitering munition launch"], must: /Switchblade|loitering|AeroVironment/i },
  { key: "b13-kestrel", q: ["Taiwan Army soldier anti-tank rocket", "Javelin missile soldier training", "FGM-148 Javelin soldier firing", "Javelin anti-tank missile launcher"], must: /Javelin|anti-?tank|rocket|Taiwan/i },
  { key: "b13-himars-city", q: ["HIMARS Taiwan", "M142 HIMARS Taiwan Army", "海馬士 火箭"], must: /HIMARS|海馬|M142/i },
  { key: "b13-mosul", q: ["Mosul old city destruction 2017", "Mosul ruins after battle", "Mosul destroyed buildings"], must: /Mosul|destroy|ruin/i },
  { key: "b13-mariupol", q: ["Mariupol destroyed building", "Mariupol 2022 destruction apartment", "Kharkiv destroyed residential building", "Borodianka destroyed apartment building"], must: /Mariupol|Kharkiv|Borodi|destroy|Ukraine/i },
  { key: "b13-marawi", q: ["Marawi City ruins", "Marawi destroyed mosque", "Marawi main battle area"], must: /Marawi/i },
  { key: "b13-relief-station", q: ["Taiwan disaster relief drill", "民安演習", "Taiwan emergency rescue drill firefighters"], must: /民安|drill|演習|rescue|disaster|relief/i },
  { key: "b13-taichung-city", q: ["Taichung skyline Xitun", "Taichung city aerial", "Kaohsiung skyline city aerial"], must: /Taichung|Kaohsiung|台中|臺中|高雄/i },
  { key: "b13-kaohsiung-port", q: ["Kaohsiung Port container terminal", "Keelung port harbor", "Port of Taichung"], must: /Kaohsiung|Keelung|Taichung|port|高雄|基隆|台中/i },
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
