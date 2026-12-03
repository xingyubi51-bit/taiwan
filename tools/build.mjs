#!/usr/bin/env node
/**
 * 单文件构建包装器。
 *
 * 为什么需要它：
 * 1. 产物已到 13–15 MB（全部图片内联进一个 HTML），`vite-plugin-singlefile` 在处理这种体量时
 *    会让 Node 触发原生栈溢出 / 访问冲突，进程直接崩溃、没有任何错误输出（看起来像"构建随机失败"）。
 *    加 `--stack-size` 能显著降低概率，但不能完全消除。
 * 2. Windows 上崩溃码是 0xC0000005(3221225477) / 0xC00000FD(3221225725)，Linux 上是 SIGSEGV/SIGABRT。
 *
 * 所以这里包一层：崩溃就自动重试（默认 3 次）；真正的构建错误（如类型/语法问题，退出码 1）不重试，立即失败。
 *
 * 用法：npm run build（等价于 `node tools/build.mjs`，可追加 vite 参数，如 `npm run build -- --minify false`）
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VITE_BIN = path.join(ROOT, "node_modules/vite/bin/vite.js");

// 原生崩溃：Windows 的退出码 + POSIX 的信号
const CRASH_CODES = new Set([3221225477, 3221225725]);
const CRASH_SIGNALS = new Set(["SIGSEGV", "SIGABRT", "SIGBUS"]);
const ATTEMPTS = 3;

const extraArgs = process.argv.slice(2);

for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
  const { code, signal } = await new Promise((resolve) => {
    const child = spawn(process.execPath, ["--stack-size=60000", VITE_BIN, "build", ...extraArgs], {
      cwd: ROOT,
      stdio: "inherit",
    });
    child.on("exit", (c, s) => resolve({ code: c, signal: s }));
    child.on("error", (err) => {
      console.error("[build] 无法启动 vite:", err.message);
      resolve({ code: 1, signal: null });
    });
  });

  if (code === 0) process.exit(0);

  const crashed = CRASH_CODES.has(code ?? -1) || (signal ? CRASH_SIGNALS.has(signal) : false);
  if (!crashed) {
    console.error(`\n[build] 构建失败（退出码 ${code ?? signal}），这是代码/配置问题，不重试。`);
    process.exit(1);
  }
  if (attempt === ATTEMPTS) {
    console.error(
      `\n[build] 连续 ${ATTEMPTS} 次因单文件内联崩溃（${code ?? signal}）。\n` +
        "       处理办法：重跑一次；或把图片压成 WebP / 改为外置资源以减小单文件体积。",
    );
    process.exit(1);
  }
  console.warn(`\n[build] 第 ${attempt}/${ATTEMPTS} 次构建因原生崩溃退出（${code ?? signal}），自动重试…\n`);
}
