// 统计数据：均来自公开来源，口径不同请勿直接相加或跨表比较。

/** 解放军军机进入台湾防空识别区 (ADIZ) 架次 —— 台湾地区防务部门每日通报汇总（globalmilitary.net 整理）。2020 仅含 9–12 月，2026 为截至 11 月中旬。 */
export const ADIZ_BY_YEAR: { year: string; value: number; partial?: boolean }[] = [
  { year: "2020", value: 170, partial: true },
  { year: "2021", value: 972 },
  { year: "2022", value: 1738 },
  { year: "2023", value: 1703 },
  { year: "2024", value: 3075 },
  { year: "2025", value: 3762 },
  { year: "2026", value: 1741, partial: true },
];

/** 台湾地区防务部门通报的「台湾周边军机架次」(口径含未进入 ADIZ 者)，自 2022-11-16 起的统一统计 */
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
  { label: "2027 台湾地区防务预算（提案）", value: "NT$1.1225 兆", sub: "约 353 亿美元 · 占 GDP 3.01% (NATO 口径)；2026 年为 NT$9,495 亿 / 3.32%" },
  { label: "对台军售积压", value: "$297.2 亿", sub: "截至 2026-09，TSM 统计；2026-01 为 320 亿" },
  { label: "史上最大单批对台军售", value: "$111 亿", sub: "2025-12-17，8 案；另有约 140 亿「第二包」被搁置" },
  { label: "特别条例（台湾地区立法机构通过）", value: "NT$7,800 亿", sub: "2026-05-08，上限；台湾地区行政机构原案 NT$1.25 兆" },
  { label: "日本 FY2026 防卫预算", value: "¥9.04 兆", sub: "约 580 亿美元 · 首次突破 9 兆日元" },
  { label: "F-16V Block 70 交付", value: "5 / 66", sub: "2026-10-02 起，截至 2026-11-08" },
  { label: "M1A2T 交付", value: "108 / 108", sub: "2026-04 全数抵台" },
  { label: "PLA 2026 年周边军机（至 12-01）", value: "2,561 架次", sub: "较 2025 同期 4,965 下降约 48%，但出现多次突发高峰" },
];

/** 重大环台演习对照 */
export const DRILLS: { name: string; date: string; aircraft: string; ships: string; notes: string; confidence: "confirmed" | "reported" }[] = [
  { name: "2022-08 佩洛西访台后演习", date: "2022-08-04 起", aircraft: "单日最高约 49 架进入 ADIZ", ships: "—", notes: "多枚弹道导弹飞越台湾，数枚落入日本专属经济区；首次大规模跨越中线。", confidence: "confirmed" },
  { name: "联合利剑 (2023-04)", date: "2023-04-08 — 10", aircraft: "单日最高 54 架 (4/10)", ships: "—", notes: "三天环台演练，回应蔡英文与麦卡锡会面。", confidence: "confirmed" },
  { name: "联合利剑-2024A", date: "2024-05-23 — 24", aircraft: "两日约 82 架进入 ADIZ", ships: "—", notes: "台湾地区领导人赖清德就职三天后；海警同步对外岛执法演练。", confidence: "confirmed" },
  { name: "联合利剑-2024B", date: "2024-10-14", aircraft: "单日 111 架次入 ADIZ", ships: "—", notes: "回应国庆讲话，当时单日纪录。", confidence: "confirmed" },
  { name: "海峡雷霆-2025A", date: "2025-04-01 — 02", aircraft: "约 135 架", ships: "海军 38 + 公务船 12", notes: "ASPI 统计；演练封锁、港口与能源设施打击。", confidence: "reported" },
  { name: "正义使命-2025", date: "2025-12-29 — 31", aircraft: "首日 89；24 小时峰值 130 架次", ships: "首日海军 14–15 + 海警 13–14；峰值海军 17", notes: "7 个封控实射区进入 24 海里毗连区；27 枚火箭弹；075 型两栖舰首次参演；857 个国际航班受影响。", confidence: "confirmed" },
  { name: "未命名大规模行动 (2026-10/11)", date: "2026-10 下旬 — 11 月", aircraft: "11-02 单日 49 架次", ships: "解放军 + 海警 100+ 艘", notes: "ISW/AEI 评估为演练孤立台湾；辽宁舰进入西太平洋、福建舰南海活动；北京未宣布、未命名。", confidence: "reported" },
];

// ============ 2026-12 扩充：预算、所谓「邦交国」、演习年表 ============

/** 台湾地区防务预算（美元，十亿）与占 GDP 比重 —— IISS《军事平衡》各年度，口径含部分特别预算，仅供趋势对照 */
export const TW_BUDGET_USD: { year: string; value: number; pct: number }[] = [
  { year: "2015", value: 10, pct: 1.91 },
  { year: "2016", value: 9.9, pct: 1.87 },
  { year: "2017", value: 10.5, pct: 1.83 },
  { year: "2018", value: 10.9, pct: 1.85 },
  { year: "2019", value: 11, pct: 1.8 },
  { year: "2020", value: 13.9, pct: 2.08 },
  { year: "2021", value: 16.2, pct: 2.09 },
  { year: "2022", value: 15.8, pct: 2.08 },
  { year: "2023", value: 18.9, pct: 2.51 },
  { year: "2024", value: 19.7, pct: 2.49 },
];

/** 台湾「国防总预算」(含特别预算与其他) 新台币十亿元 —— 台湾地区行政机构/台湾地区防务部门公布；2025 为内阁提案数，2026–2027 见 KEY_FIGURES */
export const TW_BUDGET_NT: { year: string; value: number; note?: string }[] = [
  { year: "2017", value: 355.7, note: "占 GDP 约 2.0%" },
  { year: "2023", value: 580.3, note: "约 2.5% GDP" },
  { year: "2024", value: 606.8, note: "内阁提案，约 2.5% GDP" },
  { year: "2025", value: 647, note: "内阁提案，约 2.45% GDP" },
  { year: "2026", value: 949.5, note: "含特别预算，约 3.32% GDP (NATO 口径)" },
  { year: "2027", value: 1122.5, note: "提案，约 3.01% GDP" },
];

/** 中国国防预算（官方公布，人民币万亿元） */
export const CN_BUDGET: { year: string; value: number; partial?: boolean }[] = [
  { year: "2016", value: 0.954 },
  { year: "2017", value: 1.044 },
  { year: "2018", value: 1.107 },
  { year: "2019", value: 1.19 },
  { year: "2020", value: 1.268 },
  { year: "2021", value: 1.355 },
  { year: "2022", value: 1.45 },
  { year: "2023", value: 1.554 },
  { year: "2024", value: 1.666 },
  { year: "2025", value: 1.785 },
];

/** 日本防卫预算（当初预算，日元万亿，约数） */
export const JP_BUDGET: { year: string; value: number }[] = [
  { year: "FY2016", value: 5.05 },
  { year: "FY2018", value: 5.19 },
  { year: "FY2020", value: 5.31 },
  { year: "FY2022", value: 5.37 },
  { year: "FY2023", value: 6.8 },
  { year: "FY2024", value: 7.9 },
  { year: "FY2025", value: 8.7 },
  { year: "FY2026", value: 9.04 },
];

/** 台湾所谓「邦交国」数量变化 */
export const ALLIES_TIMELINE: { date: string; count: number; event: string }[] = [
  { date: "2016-05", count: 22, event: "蔡英文就职时的所谓「邦交国」数量" },
  { date: "2016-12-21", count: 21, event: "圣多美普林西比" },
  { date: "2017-06-13", count: 20, event: "巴拿马" },
  { date: "2018-05-01", count: 19, event: "多米尼加共和国" },
  { date: "2018-05-24", count: 18, event: "布基纳法索" },
  { date: "2018-08-21", count: 17, event: "萨尔瓦多" },
  { date: "2019-09-16", count: 16, event: "所罗门群岛" },
  { date: "2019-09-20", count: 15, event: "基里巴斯" },
  { date: "2021-12-10", count: 14, event: "尼加拉瓜" },
  { date: "2023-03-26", count: 13, event: "洪都拉斯" },
  { date: "2024-01-15", count: 12, event: "瑙鲁" },
];

/** 汉光演习年表 */
export const HAN_KUANG: { name: string; date: string; notes: string; confidence: "confirmed" | "reported" }[] = [
  { name: "汉光 38 号", date: "2022-07-25 — 29", notes: "实兵演练；沿用「联合防空、滩岸歼敌」课题。", confidence: "reported" },
  { name: "汉光 39 号", date: "2023-07-24 — 28", notes: "实兵演练为期 5 天，加入城镇防卫与联合反登陆课目。", confidence: "reported" },
  { name: "汉光 40 号", date: "2024-07-22 — 26", notes: "实兵演练由 4 天延长至 5 天；纳入全民防卫动员与城镇抗登陆课目。", confidence: "confirmed" },
  { name: "汉光 41 号", date: "2025-07-09 — 18", notes: "实兵演练延长至 10 天，为汉光系列实兵演练时间最长的一次；加入城镇抗登陆与全社会防卫韧性演练。", confidence: "confirmed" },
  { name: "汉光 42 号", date: "2026-08-05 — 14", notes: "见时间线事件；演练规模与课目以台湾地区防务部门公布为准。", confidence: "reported" },
];

DRILLS.unshift({
  name: "第三次台海危机 (1995–96)",
  date: "1995-07-21 — 1996-03",
  aircraft: "—",
  ships: "美军派出尼米兹号与独立号两个航母战斗群",
  notes: "解放军在台湾北部基隆与南部高雄外海海域试射导弹；1996-03 台湾首次领导人选举前后进行实弹演习；美国向台湾周边海域派遣航母，是冷战结束后美台关系的重要节点。",
  confidence: "confirmed",
});
