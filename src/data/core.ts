// ============ 核心类型与常量 ============
export type Country = "TW" | "US" | "JP" | "CN";
export type SiteAff = "TW" | "US" | "JP";
export type Confidence = "confirmed" | "reported" | "unverified";

export interface Site {
  slug: string;
  name: string;
  nameEn?: string;
  affiliation: SiteAff;
  type: string;
  region?: string;
  lat: number;
  lng: number;
  line?: [number, number][];
  summary: string;
  details?: string;
  status?: string;
  confidence: Confidence;
  sourceUrl?: string;
  img?: string; // 图片 key
  custom?: boolean;
}

export interface Unit {
  site: string;
  name: string;
  nameEn?: string;
  affiliation: SiteAff;
  branch: string;
  echelon: string;
  strength?: string;
  equipmentSummary?: string;
  notes?: string;
  confidence: Confidence;
  img?: string;
}

export interface Equip {
  slug: string;
  name: string;
  nameEn?: string;
  operator: SiteAff;
  tier: "conventional" | "special";
  category: string;
  origin?: string;
  manufacturer?: string;
  summary: string;
  impact?: string;
  latest?: string; // 截至最新的进展
  orderedQty?: number;
  deliveredQty?: number;
  unit?: string; // 数量单位
  status: string;
  contractDate?: string;
  deliveryWindow?: string;
  valueUsdM?: number;
  confidence: Confidence;
  sourceUrl?: string;
  img?: string;
  imgNote?: string;
}

export interface Deploy {
  equipment: string;
  site: string;
  quantity?: number;
  asOf?: string;
  note?: string;
  confidence: Confidence;
}

export interface Delivery {
  equipment: string;
  date: string;
  qty?: number;
  note?: string;
}

export interface EventItem {
  id?: string;
  date: string; // YYYY-MM-DD 或 YYYY-MM
  country: Country;
  kind: string;
  title: string;
  summary?: string;
  actor?: string;
  importance: 1 | 2 | 3;
  site?: string;
  confidence: Confidence;
  sourceUrl?: string;
  custom?: boolean;
}

export interface RecordItem {
  type: "site" | "equipment" | "unit";
  ref: string;
  date: string;
  title: string;
  body?: string;
  confidence: Confidence;
  sourceUrl?: string;
}

export const AFFILIATIONS: Record<string, { label: string; color: string; short: string }> = {
  TW: { label: "台湾", short: "台", color: "#22c55e" },
  US: { label: "美军", short: "美", color: "#3b82f6" },
  JP: { label: "日本自卫队", short: "日", color: "#f43f5e" },
};

export const COUNTRIES: Record<string, { label: string; color: string }> = {
  TW: { label: "台湾", color: "#22c55e" },
  US: { label: "美国", color: "#3b82f6" },
  JP: { label: "日本", color: "#f43f5e" },
  CN: { label: "大陆/解放军", color: "#f59e0b" },
};

export const SITE_TYPES: Record<string, { label: string; icon: string }> = {
  airbase: { label: "空军基地", icon: "✈" },
  naval: { label: "海军基地/港口", icon: "⚓" },
  army: { label: "陆军/防卫部", icon: "🛡" },
  missile: { label: "导弹/防空阵地", icon: "🚀" },
  radar: { label: "雷达/预警站", icon: "📡" },
  defense_line: { label: "防线(示意)", icon: "🧱" },
  island: { label: "外岛防卫", icon: "🏝" },
  hq: { label: "指挥机构", icon: "★" },
  garrison: { label: "驻屯地", icon: "⌂" },
};

export const EVENT_KINDS: Record<string, string> = {
  policy: "政策",
  statement: "发言",
  arms_sale: "军售/采购",
  military: "军事动向",
  exercise: "演习/军演",
  deployment: "部署/驻扎",
};

export const EQUIP_STATUS: Record<string, { label: string; color: string }> = {
  planned: { label: "规划中", color: "#94a3b8" },
  approved: { label: "已获批", color: "#a78bfa" },
  ordered: { label: "已签约/待交付", color: "#60a5fa" },
  partial: { label: "部分交付", color: "#fbbf24" },
  delivered: { label: "全部交付", color: "#34d399" },
  in_service: { label: "现役", color: "#22c55e" },
  delayed: { label: "延迟", color: "#f87171" },
};

export const CONFIDENCE: Record<string, { label: string; color: string }> = {
  confirmed: { label: "官方/多源确认", color: "#34d399" },
  reported: { label: "媒体报道", color: "#fbbf24" },
  unverified: { label: "待核实", color: "#f87171" },
};

export const TIMELINE_START_YEAR = 2016;
/** 数据最后核对日期 */
export const DATA_AS_OF = "2026-12-03";
export const APPROX = "（坐标为公开地图近似位置，非精确营区边界）";
