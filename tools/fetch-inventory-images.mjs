#!/usr/bin/env node
/**
 * 第十二批：台军现役装备保有量页面的配图抓取（Wikimedia Commons）
 * - 只收 CC BY / CC BY-SA / CC0 / 公有领域 等可再利用许可
 * - 缩放到 720px 宽、JPEG q60，写入 src/assets/img/，并把署名并入 src/data/credits.json
 * - 优先搜「ROC / Taiwan」字样，找不到才放宽；仍找不到则 MISS（页面不放图，宁缺毋滥）
 * 用法：node tools/fetch-inventory-images.mjs [key ...]
 * 依赖：ImageMagick (convert)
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
  { key: "inv-m60a3", q: ["ROCA M60A3 TTS", "M60A3 TTS Taiwan army tank", "M60A3 Patton Republic of China"], must: /M60|patton/i },
  { key: "inv-m113", q: ["ROCA CM-21 armored personnel carrier", "ROCA M113 armoured personnel carrier", "CM21 APC Taiwan"], must: /CM-?2\d|M113|APC|armou?red personnel/i },
  { key: "inv-v150", q: ["ROCA V-150 Commando", "V-150 Commando Taiwan", "V150 armored car Republic of China"], must: /V-?150|commando/i },
  { key: "inv-m88", q: ["ROCA M88 recovery vehicle", "M88A1 Taiwan armored recovery vehicle", "M88 Hercules ROC Army"], must: /M88/i },
  { key: "inv-m110", q: ["ROCA M110 self-propelled howitzer", "M110A2 Taiwan howitzer", "M110 203mm ROC Army"], must: /M110|203/i },
  { key: "inv-m109", q: ["ROCA M109A2 self-propelled howitzer", "M109A5 Taiwan howitzer", "M109 ROC Army Hukou"], must: /M109/i },
  { key: "inv-m114", q: ["ROCA T-65 155mm howitzer", "ROCA M114 155mm towed howitzer", "ROC Army 155mm howitzer display"], must: /155|howitzer|M114|T-?65/i },
  { key: "inv-t64", q: ["ROCA T-64 105mm howitzer", "ROC Army 105mm howitzer M101", "Taiwan 105mm howitzer"], must: /105|howitzer|M101/i },
  { key: "inv-mortar120", q: ["ROCA 120mm mortar carrier CM-22", "ROCA CM-22 mortar", "ROC Army 107mm mortar carrier M106"], must: /mortar|CM-?2\d|M106/i },
  { key: "inv-avenger", q: ["ROCA Avenger air defense Songshan", "Avenger Air Defense System Taiwan", "ROCA Avenger Stinger"], must: /avenger/i },
  { key: "inv-antelope", q: ["Antelope Air Defense System Songshan", "ROCA Antelope air defense", "Antelope TC-1 Taiwan"], must: /antelope|TC-?1/i },
  { key: "inv-tk2", q: ["Tien Kung II missile launcher", "Sky Bow II missile launcher Taiwan", "Tien Kung II Hukou"], must: /tien kung|sky ?bow|TK-?[23]|Ⅱ|II/i },
  { key: "inv-skyguard", q: ["Skyguard Sparrow Missile Launcher Ching Chuang Kang", "Skyguard Oerlikon 35mm Taiwan", "Oerlikon GDF-003 Taiwan"], must: /skyguard|oerlikon|GDF/i },
  { key: "inv-fps117", q: ["AN/FPS-117 radar Taiwan", "ROCAF radar station Chihhang", "ROCAF fixed radar site"], must: /radar/i },
  { key: "inv-ah1w", q: ["ROCA AH-1W SuperCobra", "AH-1W Taiwan army helicopter", "AH-1W Republic of China Army Aviation"], must: /AH-?1/i },
  { key: "inv-oh58d", q: ["ROCA OH-58D Kiowa Warrior", "OH-58D Taiwan Army", "OH-58D Republic of China"], must: /OH-?58|kiowa/i },
  { key: "inv-ch47", q: ["ROCA CH-47SD Chinook", "CH-47SD Taiwan", "CH-47 Chinook Republic of China Army"], must: /CH-?47|chinook/i },
  { key: "inv-c130h", q: ["ROCAF C-130H Hercules", "C-130H Songshan Air Force Base", "ROCAF C-130 Pingtung"], must: /C-?130|hercules/i },
  { key: "inv-t34c", q: ["ROCAF T-34C Mentor", "T-34C Taiwan Gangshan", "Beechcraft T-34 Republic of China Air Force"], must: /T-?34|mentor/i },
  { key: "inv-f5e", q: ["ROCAF F-5E Tiger II Taitung", "F-5E Taiwan fighter", "F-5E Republic of China Air Force"], must: /F-?5/i },
  { key: "inv-b1900", q: ["ROCAF Beech 1900 Songshan", "Beechcraft 1900 Republic of China Air Force", "ROCAF Fokker 50 Songshan"], must: /1900|fokker|beech/i },
  { key: "inv-haishih", q: ["ROCS Hai Shih SS-791", "ROCS Hai Pao submarine", "Hai Shih submarine Taiwan"], must: /hai (shih|pao)|SS-79|Tench|Guppy/i },
  { key: "inv-chiyang", q: ["ROCS Chi Yang Knox class frigate", "ROCS Fong Yang FFG-933", "ROCS Ning Yang Knox"], must: /yang|knox/i },
  { key: "inv-perry", q: ["ROCS Ming Chuan PFG-1112", "ROCS Feng Jia PFG-1115", "ROCS Cheng Kung Perry class Taiwan"], must: /ming chuan|feng jia|PFG-?11|perry|cheng kung/i },
  { key: "inv-jinchiang", q: ["ROCS Jin Chiang PGG-610", "Jinchiang class patrol boat Taiwan", "ROCS Jin Chiang"], must: /chiang|PGG|ching/i },
  { key: "inv-minjiang", q: ["ROCS Min Jiang minelayer", "ROCN Min Jiang class minelayer", "Mine laying ship Taiwan navy"], must: /min jiang|minelay/i },
  { key: "inv-yushan", q: ["ROCS Yushan LPD-1401", "Yushan class landing platform dock", "ROCS Yu Shan"], must: /yu ?shan|LPD/i },
  { key: "inv-lst", q: ["ROCS Chung Hai LST", "ROCS Chung Ho LST-232", "ROCS Hsu Hai LSD-193"], must: /chung|hsu hai|LST|LSD/i },
  { key: "inv-wuyi", q: ["ROCS Wu Yi AOE-530", "ROCS Pan Shi AOE-532", "Panshih class fast combat support ship"], must: /wu yi|pan ?shi|AOE/i },
  { key: "inv-albatross", q: ["NCSIST Albatross UAV", "Albatross II unmanned aerial vehicle Taiwan", "NCSIST UAV display TADTE"], must: /albatross|NCSIST|UAV|drone|unmanned/i },
  { key: "inv-hmmwv-tow", q: ["ROCA Humvee TOW", "ROCA M1167 HMMWV TOW", "Taiwan Humvee TOW launcher"], must: /humvee|HMMWV|TOW/i },
  { key: "inv-hiking", q: ["ROCMC Marine Corps 99th Brigade", "ROC Marine Corps Zuoying", "ROCMC amphibious exercise"], must: /marine|ROCMC/i },
  { key: "inv-tw-radar-tk3", q: ["Tien Kung III radar", "TK-3 AESA radar Taiwan", "Sky Bow III missile launcher"], must: /tien kung|sky ?bow|TK-?[34]|radar/i },
  { key: "inv-hf3-launch", q: ["Hsiung Feng III missile", "Hsiung Feng III launch Taiwan", "HF-3 missile truck"], must: /hsiung|HF-?[23]|雄風/i },
  { key: "inv-cm33", q: ["ROCA CM-32 Clouded Leopard", "CM-33 Clouded Leopard 105mm", "Clouded Leopard armoured vehicle Taiwan"], must: /CM-?3\d|clouded|leopard/i },
];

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
      if (item.must && !item.must.test(p.title)) continue;
      if (/(map|logo|flag|diagram|chart|svg|coat|model|toy|lego|stamp|poster|drawing|render|plastic|kit)/i.test(p.title)) continue;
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
