import Link from "next/link";
import { UrlBar } from "./UrlBar";

const LINKS = [
  { href: "/", label: "总览" },
  { href: "/map", label: "3D 地图" },
  { href: "/sites?aff=TW", label: "台湾部署" },
  { href: "/equipment", label: "装备" },
  { href: "/timeline", label: "时间线 (2016—)" },
  { href: "/us", label: "美国" },
  { href: "/japan", label: "日本" },
  { href: "/admin", label: "数据录入" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 shrink-0">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-slate-800 bg-slate-950/95 px-4 py-2 backdrop-blur">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-wide text-slate-100">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          台海态势 · 公开信息图谱
        </Link>
        <nav className="flex flex-wrap gap-1 text-sm">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded px-2.5 py-1 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <UrlBar />
    </header>
  );
}
