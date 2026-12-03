// 统计数据：均来自公开来源，口径不同请勿直接相加或跨表比较。

/** 解放军军机进入台湾防空识别区 (ADIZ) 架次 —— 台湾国防部每日通报汇总（globalmilitary.net 整理）。2020 仅含 9–12 月，2026 为截至 11 月中旬。 */
export const ADIZ_BY_YEAR: { year: string; value: number; partial?: boolean }[] = [
  { year: "2020", value: 170, partial: true },
  { year: "2021", value: 972 },
  { year: "2022", value: 1738 },
  { year: "2023", value: 1703 },
  { year: "2024", value: 3075 },
  { year: "2025", value: 3762 },
  { year: "2026", value: 1741, partial: true },
];

/** 台湾国防部通报的「台湾周边军机架次」(口径含未进入 ADIZ 者)，自 2022-11-16 起的统一统计 */
export const SORTIES_BY_YEAR: { year: string; value: number; partial?: boolean }[] = [
  { year: "2023", value: 4734 },
  { year: "2024", value: 5107 },
  { year: "2025", value: 5448 },
  { year: "2026", value: 2561, partial: true },
];

export const ADIZ_MONTHLY_2025 = [248, 362, 309, 364, 339, 356, 392, 317, 313, 222, 266, 274];
export const ADIZ_MONTHLY_2024 = [72, 86, 140, 157, 289, 325, 437, 399, 322, 370, 269, 209];

/** 对台军售积压（已通知国会、尚未交付），单位：百万美元；来源 Taiwan Security Monitor 2026 年月报，部分条目为推算 */
export const BACKLOG: { name: string; value: number; note?: string }[] = [
  { name: "F-16 Block 70 (66 架)", value: 8000, note: "已抵台 5 架" },
  { name: "HIMARS (2025-12，82 具)", value: 4050 },
  { name: "M109A7 (60 门，推算)", value: 4030, note: "2030 起交付" },
  { name: "鱼叉岸防系统 HCDS", value: 2370, note: "交付至 2028 年中" },
  { name: "NASAMS (3 套)", value: 1160 },
  { name: "战术任务网络", value: 1010 },
  { name: "MQ-9B (4 架)", value: 600, note: "已抵台 2 架" },
  { name: "HIMARS (2022 案，18 具)", value: 520, note: "预计 2026 年底前" },
  { name: "标枪导弹", value: 375 },
  { name: "空射鱼叉", value: 355, note: "2030 年前交付" },
  { name: "TOW-2B 导弹", value: 353 },
];

export const KEY_FIGURES: { label: string; value: string; sub: string }[] = [
  { label: "2027 台湾国防预算（提案）", value: "NT$1.1225 兆", sub: "约 353 亿美元 · 占 GDP 3.01% (NATO 口径)；2026 年为 NT$9,495 亿 / 3.32%" },
  { label: "对台军售积压", value: "$297.2 亿", sub: "截至 2026-09，TSM 统计；2026-01 为 320 亿" },
  { label: "史上最大单批对台军售", value: "$111 亿", sub: "2025-12-17，8 案；另有约 140 亿「第二包」被搁置" },
  { label: "特别条例（立法院通过）", value: "NT$7,800 亿", sub: "2026-05-08，上限；行政院原案 NT$1.25 兆" },
  { label: "日本 FY2026 防卫预算", value: "¥9.04 兆", sub: "约 580 亿美元 · 首次突破 9 兆日元" },
  { label: "F-16V Block 70 交付", value: "5 / 66", sub: "2026-10-02 起，截至 2026-11-08" },
  { label: "M1A2T 交付", value: "108 / 108", sub: "2026-04 全数抵台" },
  { label: "PLA 2026 年周边军机（至 12-01）", value: "2,561 架次", sub: "较 2025 同期 4,965 下降约 48%，但出现多次突发高峰" },
];

/** 重大环台演习对照 */
export const DRILLS: { name: string; date: string; aircraft: string; ships: string; notes: string; confidence: "confirmed" | "reported" }[] = [
  { name: "2022-08 佩洛西访台后演习", date: "2022-08-04 起", aircraft: "单日最高约 49 架进入 ADIZ", ships: "—", notes: "多枚弹道导弹飞越台湾，数枚落入日本专属经济区；首次大规模跨越中线。", confidence: "confirmed" },
  { name: "联合利剑 (2023-04)", date: "2023-04-08 — 10", aircraft: "单日最高 54 架 (4/10)", ships: "—", notes: "三天环台演练，回应蔡英文与麦卡锡会面。", confidence: "confirmed" },
  { name: "联合利剑-2024A", date: "2024-05-23 — 24", aircraft: "两日约 82 架进入 ADIZ", ships: "—", notes: "赖清德就职三天后；海警同步对外岛执法演练。", confidence: "confirmed" },
  { name: "联合利剑-2024B", date: "2024-10-14", aircraft: "单日 111 架次入 ADIZ", ships: "—", notes: "回应国庆讲话，当时单日纪录。", confidence: "confirmed" },
  { name: "海峡雷霆-2025A", date: "2025-04-01 — 02", aircraft: "约 135 架", ships: "海军 38 + 公务船 12", notes: "ASPI 统计；演练封锁、港口与能源设施打击。", confidence: "reported" },
  { name: "正义使命-2025", date: "2025-12-29 — 31", aircraft: "首日 89；24 小时峰值 130 架次", ships: "首日海军 14–15 + 海警 13–14；峰值海军 17", notes: "7 个封控实射区进入 24 海里毗连区；27 枚火箭弹；075 型两栖舰首次参演；857 个国际航班受影响。", confidence: "confirmed" },
  { name: "未命名大规模行动 (2026-10/11)", date: "2026-10 下旬 — 11 月", aircraft: "11-02 单日 49 架次", ships: "解放军 + 海警 100+ 艘", notes: "ISW/AEI 评估为演练孤立台湾；辽宁舰进入西太平洋、福建舰南海活动；北京未宣布、未命名。", confidence: "reported" },
];
