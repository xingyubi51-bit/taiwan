import { useSyncExternalStore } from "react";
import { SITES } from "../data/sites";
import { EVENTS } from "../data/events";
import { UNITS, DEPLOYMENTS, DELIVERIES } from "../data/orgs";
import { EQUIPMENT } from "../data/equipment";
import { RECORDS } from "../data/records";
import type { EventItem, Site } from "../data/core";

// ---------- 用户自定义数据（保存在浏览器 localStorage，可导入导出） ----------
export interface CustomData {
  sites: Site[];
  events: EventItem[];
  notes: Record<string, string>; // key: site:slug / equip:slug
}
const KEY = "tsa:custom:v1";
const empty: CustomData = { sites: [], events: [], notes: {} };

let cache: CustomData = load();
const subs = new Set<() => void>();

function load(): CustomData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const j = JSON.parse(raw);
    return { sites: j.sites ?? [], events: j.events ?? [], notes: j.notes ?? {} };
  } catch {
    return empty;
  }
}

export function setCustom(next: CustomData) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* 存储不可用时仅内存生效 */
  }
  subs.forEach((f) => f());
}

export function useCustom(): CustomData {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => cache,
    () => cache,
  );
}

export function mergedSites(c: CustomData): Site[] {
  return [...SITES, ...c.sites];
}
export function mergedEvents(c: CustomData): EventItem[] {
  return [...EVENTS, ...c.events].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

// ---------- 索引 ----------
export const unitsBySite = group(UNITS, (u) => u.site);
export const deploysBySite = group(DEPLOYMENTS, (d) => d.site);
export const deploysByEquip = group(DEPLOYMENTS, (d) => d.equipment);
export const deliveriesByEquip = group(DELIVERIES, (d) => d.equipment);
export const equipBySlug = Object.fromEntries(EQUIPMENT.map((e) => [e.slug, e]));

export function recordsFor(type: string, ref: string) {
  return RECORDS.filter((r) => r.type === type && r.ref === ref).sort((a, b) => (a.date < b.date ? 1 : -1));
}

function group<T>(arr: T[], key: (t: T) => string): Record<string, T[]> {
  const m: Record<string, T[]> = {};
  arr.forEach((a) => (m[key(a)] ??= []).push(a));
  return m;
}

/** 站点关联装备 slug 列表（用于地图按装备筛选） */
export function equipSlugsBySite(): Record<string, string[]> {
  const m: Record<string, string[]> = {};
  DEPLOYMENTS.forEach((d) => (m[d.site] ??= []).push(d.equipment));
  return m;
}

export function fmtDate(d: string) {
  return d;
}

export function daysSince(date: string): number {
  const full = date.length === 7 ? date + "-28" : date.length === 4 ? date + "-12-31" : date;
  return Math.floor((Date.now() - new Date(full).getTime()) / 86400000);
}

// 导出
export function exportAll(c: CustomData) {
  return {
    exportedAt: new Date().toISOString(),
    note: "台海态势图谱公开信息数据集。所有条目均带可信度标签，请以权威来源核对。",
    sites: mergedSites(c),
    units: UNITS,
    equipment: EQUIPMENT,
    deployments: DEPLOYMENTS,
    deliveries: DELIVERIES,
    events: mergedEvents(c),
    records: RECORDS,
  };
}

export function toCSV(rows: Record<string, unknown>[]): string {
  if (!rows.length) return "";
  const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const esc = (v: unknown) => {
    if (v === undefined || v === null) return "";
    const s = typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return "\ufeff" + [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

export function download(name: string, text: string, mime = "application/json") {
  const url = URL.createObjectURL(new Blob([text], { type: mime + ";charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
