// 用法：node tools/export-data.mjs  —— 重新生成 data-export/（完整 JSON + 各表 CSV）
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
await build({ entryPoints: ["tools/export-entry.ts"], bundle: true, platform: "node", format: "esm", outfile: "tools/.export-bundle.mjs", loader: { ".json": "json" }, logLevel: "error" });
execFileSync("node", ["tools/.export-bundle.mjs"], { stdio: "inherit" });
import("node:fs").then((fs) => fs.unlinkSync("tools/.export-bundle.mjs"));
