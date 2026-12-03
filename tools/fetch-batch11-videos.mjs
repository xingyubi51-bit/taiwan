#!/usr/bin/env node
/**
 * 第十一批：抗登陆装备视频库 —— 把 Wikimedia Commons 上「可自由使用」的视频落到本地
 * - 只收 公有领域 / CC BY / CC BY-SA / CC0；署名与许可写入 src/data/credits.json（键 b11v-<id>）与 src/data/avideo-manifest.json
 * - 视频：优先下载 240p/360p 的 VP9 转码版（体积小），没有转码时才下原片（≤ 25 MB）→ public/videos/<id>.webm
 * - 海报：Commons 自动缩略图 640px → ImageMagick 转 JPEG q60 → src/assets/img/b11v-<id>.jpg
 * - 页面 <video> 先找本地 videos/<id>.webm，失败再回退到 Commons 原文件（需联网）
 * 用法：node tools/fetch-batch11-videos.mjs [id ...]      依赖：ImageMagick (convert)
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VID = path.join(ROOT, "public/videos");
const IMG = path.join(ROOT, "src/assets/img");
const CREDITS = path.join(ROOT, "src/data/credits.json");
const MANIFEST = path.join(ROOT, "src/data/avideo-manifest.json");
const UA = "TaiwanStraitAtlas/1.3 (educational open-source project; contact via GitHub)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const OK = /(CC BY|CC0|Public domain|PD|CC-BY|USGov)/i;

const LIST = [
  { id: "himars-live", title: "File:High Mobility Artillery Rocket Systems live fire oa77xxdYtZ0.webm" },
  { id: "himars-hirain", title: "File:Rapid infiltration live-fire exercise with NATO Allies demonstrates HIMARS capabilities in Baltics (906251).webm" },
  { id: "javelin", title: "File:FGM-148 Javelin firing.webm" },
  { id: "harpoon-sinkex", title: "File:USS Olympia fires Harpoon missile at the ex-USS Racine during the first RIMPAC SINKEX.ogv" },
  { id: "volcano", title: "File:831654-9BEB, 2ABCT, 3ID Volcano mine system B-Roll.webm" },
  { id: "p3c-torpedo", title: "File:春節巡弋 P 3C首展示魚雷裝掛.webm" },
  { id: "pla-etc-2023", title: "File:2023年4月8日 PLA Eastern Theater Command launches patrol, military exercises around Taiwan Island.webm" },
  { id: "pla-mnd-2020", title: "File:2020年9月17日 国防部：东部战区在台海附近组织实战化演练.webm" },
  { id: "cna-cm32", title: "File:雲豹八輪甲車 春巡首亮相.webm" },
  { id: "cna-port", title: "File:兩岸直航應變部隊 首度公開操演.webm" },
  { id: "nmesis-c130", title: "File:Pacific Update- C-130J Transports NMESIS from Basco (961305).webm" },
  { id: "stinger-laad", title: "File:2d LAAD Stinger Live-Fire.ogv" },
  { id: "m109-live", title: "File:3-29 FAR live fire B-Roll.webm" },
];

async function getJson(url) {
  for (let i = 0; i < 6; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": UA } });
      const tx = await r.text();
      return JSON.parse(tx);
    } catch {
      await sleep(6000);
    }
  }
  return null;
}
async function download(url, dest) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": UA } });
      if (r.status === 429) { await sleep(6000 * (i + 1)); continue; }
      if (!r.ok) return false;
      fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
      return true;
    } catch { await sleep(3000); }
  }
  return false;
}

fs.mkdirSync(VID, { recursive: true });
const credits = JSON.parse(fs.readFileSync(CREDITS, "utf8"));
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const only = process.argv.slice(2);

for (const item of LIST) {
  if (only.length && !only.includes(item.id)) continue;
  const j = await getJson(
    "https://commons.wikimedia.org/w/api.php?format=json&action=query&prop=imageinfo|videoinfo&iiprop=url|size|extmetadata&iiurlwidth=640&viprop=derivatives|url&titles=" +
      encodeURIComponent(item.title),
  );
  await sleep(1500);
  const p = j && Object.values(j.query.pages)[0];
  const info = p?.imageinfo?.[0];
  if (!info) { console.log("✗ 未找到", item.id); continue; }
  const m = info.extmetadata || {};
  const license = strip(m.LicenseShortName?.value);
  if (!OK.test(license)) { console.log("✗ 许可不符", item.id, license); continue; }
  const author = strip(m.Artist?.value).slice(0, 80) || "—";
  const original = info.url.split("?")[0];
  const ders = (p.videoinfo?.[0]?.derivatives || []).filter((d) => /webm/.test(d.type) && /vp9|vp8/.test(d.type));
  ders.sort((a, b) => a.width - b.width);
  const small = ders.find((d) => d.width >= 400 && d.width <= 900) || ders[0];
  const dest = path.join(VID, item.id + ".webm");
  let ok = false, from = "";
  if (small) {
    ok = await download(small.src.split("?")[0], dest);
    from = "transcode " + small.width + "p";
  }
  if (!ok && info.size < 25e6) {
    ok = await download(original, dest);
    from = "original";
  }
  const bytes = ok ? fs.statSync(dest).size : 0;
  let poster = false;
  if (info.thumburl) {
    const tmp = path.join(IMG, "_tmp.png");
    if (await download(info.thumburl, tmp)) {
      try {
        execSync(`convert "${tmp}" -resize 640x -strip -quality 60 "${path.join(IMG, "b11v-" + item.id + ".jpg")}"`);
        poster = true;
      } catch {}
      fs.rmSync(tmp, { force: true });
    }
  }
  credits["b11v-" + item.id] = { title: strip(item.title.replace(/^File:/, "")) + "（视频截图）", author, license, page: info.descriptionurl };
  manifest[item.id] = { remote: original, page: info.descriptionurl, license, author, localBytes: bytes, local: ok ? `videos/${item.id}.webm` : null, originalBytes: info.size, poster };
  console.log(ok ? "✓" : "△ 仅远程", item.id, from, (bytes / 1e6).toFixed(1) + "MB", license, poster ? "poster" : "no-poster");
  await sleep(1500);
}
fs.writeFileSync(CREDITS, JSON.stringify(credits, null, 1));
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
