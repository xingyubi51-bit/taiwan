import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from "react";

export interface Route {
  path: string[]; // 例如 ["sites","chiayi-ab"]
  query: URLSearchParams;
}

function parse(): Route {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [p, q = ""] = raw.split("?");
  return { path: p.split("/").filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(q) };
}

export function useRoute(): Route {
  const [r, setR] = useState<Route>(parse);
  useEffect(() => {
    const on = () => setR(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return r;
}

export function href(to: string): string {
  return "#" + (to.startsWith("/") ? to : "/" + to);
}

export function go(to: string) {
  window.location.hash = href(to);
}

/** 只更新查询参数，不滚动、不新增历史记录 */
export function replaceQuery(path: string, params: Record<string, string | undefined>) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && q.set(k, v));
  const s = q.toString();
  history.replaceState(null, "", "#" + path + (s ? "?" + s : ""));
}

export function Link({ to, children, ...rest }: { to: string; children: ReactNode } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a href={href(to)} {...rest}>
      {children}
    </a>
  );
}
