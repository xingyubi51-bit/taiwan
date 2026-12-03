import credits from "../data/credits.json";

const mods = import.meta.glob("../assets/img/*.jpg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const URLS: Record<string, string> = {};
for (const [p, u] of Object.entries(mods)) {
  const k = p.split("/").pop()!.replace(/\.jpg$/, "");
  URLS[k] = u;
}

export interface Img {
  key: string;
  url: string;
  title: string;
  author: string;
  license: string;
  page: string;
}

const CR = credits as Record<string, { title: string; author: string; license: string; page: string }>;

export function getImg(key?: string): Img | undefined {
  if (!key || !URLS[key]) return undefined;
  const c = CR[key] ?? { title: key, author: "", license: "", page: "" };
  return { key, url: URLS[key], ...c };
}

export const ALL_IMAGE_KEYS = Object.keys(URLS).sort();
export function allCredits(): Img[] {
  return ALL_IMAGE_KEYS.map((k) => getImg(k)!);
}
