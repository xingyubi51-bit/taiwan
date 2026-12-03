#!/usr/bin/env node
/**
 * 资源完整性检查：data 里引用的图片 key 必须有对应的本地文件。
 *
 * 背景：有几批内容包只带单文件构建产物（public/atlas/index.html）、不带 src/assets/img，
 * 合并后页面不会报错，但大量卡片会静默地没有图。这个脚本把「静默缺图」变成 CI 失败。
 *
 * 用法：node tools/check-assets.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG_DIR = path.join(ROOT, "src/assets/img");
const CREDITS = path.join(ROOT, "src/data/credits.json");

const files = new Set(
  fs
    .readdirSync(IMG_DIR)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((f) => f.replace(/\.[^.]+$/, "")),
);

const credits = JSON.parse(fs.readFileSync(CREDITS, "utf8"));
const creditKeys = Object.keys(credits);

const missing = creditKeys.filter((k) => !files.has(k));
const orphan = [...files].filter((f) => !creditKeys.includes(f));

console.log(`图片文件 ${files.size} 张，credits 条目 ${creditKeys.length} 条`);

if (missing.length) {
  console.error(`\n✗ 缺少图片文件 ${missing.length} 张（credits.json 有署名，但没有对应文件）：`);
  for (const k of missing) console.error(`  - src/assets/img/${k}.jpg`);
  console.error("\n处理：从内容包的单文件产物（public/atlas/index.html）中还原，或让来源方补上素材。");
}

if (orphan.length) {
  console.warn(`\n! 没有署名信息的图片 ${orphan.length} 张（未在 credits.json 中登记）：`);
  for (const k of orphan) console.warn(`  - src/assets/img/${k}.jpg`);
}

if (missing.length) process.exit(1);
console.log("✓ 图片与署名数据一致");

// ---- 视频：manifest 声明的本地文件必须存在，否则页面只能回落到远端 URL（离线看不了） ----
const MANIFEST = path.join(ROOT, "src/data/avideo-manifest.json");
if (fs.existsSync(MANIFEST)) {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const entries = Object.entries(manifest);
  const missingVideos = [];
  for (const [key, v] of entries) {
    const local = v?.local;
    const file = local ? path.join(ROOT, "public", local) : null;
    if (!file || !fs.existsSync(file)) missingVideos.push(`${key} -> ${local ?? "(未声明 local)"}`);
  }
  console.log(`\n视频 ${entries.length} 条，本地文件 ${entries.length - missingVideos.length} 个`);
  if (missingVideos.length) {
    console.error(`\n✗ 缺少本地视频 ${missingVideos.length} 个（页面会回落到远端 Commons，离线不可用）：`);
    for (const m of missingVideos) console.error(`  - ${m}`);
    console.error("\n处理：从 manifest 的 remote 地址下载到 public/videos/ 对应文件名。");
    process.exit(1);
  }
  console.log("✓ 视频清单与本地文件一致");
}

