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

export const SITE_TYPES: Record<string, string> = {
  airbase: "空军基地",
  naval: "海军基地/港口",
  army: "陆军/防卫部",
  missile: "导弹/防空阵地",
  radar: "雷达/预警站",
  defense_line: "防线",
  island: "外岛防卫",
  hq: "指挥机构",
  garrison: "驻屯地",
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

export const ENTITY_TYPES = ["site", "unit", "equipment", "event"] as const;

export const TIMELINE_START_YEAR = 2016;
