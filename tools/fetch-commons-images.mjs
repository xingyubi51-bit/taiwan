import fs from "fs";
import { execSync } from "child_process";
const UA = "TaiwanStraitAtlas/1.0 (educational open-source project)";
const list = JSON.parse(fs.readFileSync("list.json", "utf8"));
const out = fs.existsSync("credits.json") ? JSON.parse(fs.readFileSync("credits.json", "utf8")) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const OK = /(CC BY|CC0|Public domain|PD|CC-BY|Attribution|GFDL|USGov|Copyrighted free use)/i;
const strip = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
async function api(q) {
  const url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=720&format=json&gsrsearch=" + encodeURIComponent(q);
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: { "User-Agent": UA } });
    if (r.status === 429) { await sleep(4000 * (i + 1)); continue; }
    if (!r.ok) return [];
    const j = await r.json();
    return Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index);
  }
  return [];
}
for (const item of list) {
  if (out[item.key] && fs.existsSync(`img/${item.key}.jpg`)) continue;
  let done = false;
  for (const q of item.q) {
    const pages = await api(q);
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii || !/jpe?g/i.test(ii.mime) || ii.width < 700) continue;
      const m = ii.extmetadata || {};
      const lic = strip(m.LicenseShortName?.value);
      if (!OK.test(lic)) continue;
      const title = p.title;
      if (/(map|logo|flag|diagram|chart|svg|coat)/i.test(title) && !item.allowMap) continue;
      const tmp = `img/${item.key}.src.jpg`;
      const r = await fetch(ii.thumburl, { headers: { "User-Agent": UA } });
      if (!r.ok) { await sleep(2000); continue; }
      fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
      try {
        execSync(`convert ${tmp} -resize 720x -strip -interlace JPEG -quality 60 img/${item.key}.jpg`, {stdio:"ignore"});
      } catch { continue; }
      fs.unlinkSync(tmp);
      out[item.key] = { title: title.replace(/^File:/, ""), author: strip(m.Artist?.value).slice(0, 120), license: lic, page: ii.descriptionurl, q };
      console.log("OK ", item.key, "<-", title, "|", lic);
      done = true; break;
    }
    if (done) break;
    await sleep(700);
  }
  if (!done) console.log("MISS", item.key);
  fs.writeFileSync("credits.json", JSON.stringify(out, null, 2));
  await sleep(800);
}
