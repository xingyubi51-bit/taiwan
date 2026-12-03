"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useOrigin } from "./FullUrl";

function Inner() {
  const origin = useOrigin();
  const pathname = usePathname();
  const sp = useSearchParams();
  const qs = sp.toString();
  const href = `${origin}${pathname}${qs ? `?${qs}` : ""}`;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/90 px-4 py-1 text-xs text-slate-400">
      <span className="shrink-0 text-slate-500">当前完整网址</span>
      <span className="min-w-0 flex-1 truncate font-mono text-sky-300" title={href}>
        {href || "…"}
      </span>
      <button
        onClick={copy}
        className="shrink-0 rounded border border-slate-700 px-2 py-0.5 hover:bg-slate-800"
      >
        {copied ? "已复制" : "复制"}
      </button>
    </div>
  );
}

export function UrlBar() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
