"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

export function useOrigin() {
  return useSyncExternalStore(
    noopSubscribe,
    () => window.location.origin,
    () => "",
  );
}

/** 显示某个路径的完整网址（含域名），可点击跳转 */
export function FullUrl({ path, className = "" }: { path: string; className?: string }) {
  const origin = useOrigin();
  return (
    <Link href={path} className={`font-mono break-all text-sky-300 hover:underline ${className}`}>
      {origin}
      {path}
    </Link>
  );
}
