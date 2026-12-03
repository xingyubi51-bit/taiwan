// ============ 第九批：远程武器射程示意数据 ============
// 口径说明：
// 1. 射程均为公开资料中的「公开说法 / 厂商标称 / 智库估计」，各来源差异很大；km 取常见中位值，kmHigh 取公开资料中较高的说法。
//    中国政府不公布装备性能与部署（国防部 2020-10：「事关军事秘密」），解放军条目全部为外界估计，一律标「待核实」或「媒体报道」。
// 2. 起点只提供县市级「参考区域」（如平潭、厦门、台北），不是真实阵地；圆圈是地球表面等距圈，不考虑地形、雷达视距、拦截、
//    飞行剖面、载机/发射车机动、弹种差异，也不代表任何打击或防御效果评估。
// 3. 对防空导弹，圆圈表示「公开最大拦截斜距」；对航空平台，表示「公开作战半径」，仅作量级对照。
import type { Confidence } from "./core";

export type RangeSide = "PLA" | "TW" | "JP" | "US";
export type RangeCat = "弹道导弹" | "巡航导弹" | "反舰导弹" | "火箭炮" | "身管火炮" | "防空导弹" | "空射武器与航空" | "无人机与巡飞弹" | "单兵与班组";

export interface RangeWeapon {
  id: string;
  side: RangeSide;
  name: string;
  cat: RangeCat;
  /** 公开中位射程 km */
  km: number;
  /** 公开资料中较高的说法 km（可选） */
  kmHigh?: number;
  /** 射程口径说明 */
  basis: string;
  note?: string;
  conf: Confidence;
  src: string;
  url: string;
  /** 用于从其他页面的装备名称里匹配到本条（子串，忽略大小写） */
  match: string[];
}

export const RANGE_SIDES: Record<RangeSide, { label: string; color: string }> = {
  PLA: { label: "解放军", color: "#ef4444" },
  TW: { label: "台方", color: "#38bdf8" },
  JP: { label: "日方", color: "#f59e0b" },
  US: { label: "美方", color: "#a78bfa" },
};

export const RANGE_CATS: RangeCat[] = ["弹道导弹", "巡航导弹", "反舰导弹", "火箭炮", "身管火炮", "防空导弹", "空射武器与航空", "无人机与巡飞弹", "单兵与班组"];

export interface RangeOrigin {
  id: string;
  side: RangeSide | "ANY";
  label: string;
  lat: number;
  lng: number;
  note: string;
}

/** 县市级参考区域，非阵地 */
export const RANGE_ORIGINS: RangeOrigin[] = [
  { id: "pingtan", side: "PLA", label: "福建·平潭一带", lat: 25.5, lng: 119.79, note: "福建沿海最靠近台岛的区域之一（公开地理常识）" },
  { id: "xiamen", side: "PLA", label: "福建·厦门一带", lat: 24.48, lng: 118.09, note: "金门对岸" },
  { id: "shantou", side: "PLA", label: "广东·汕头一带", lat: 23.35, lng: 116.68, note: "东部战区空军场站名录所列区域" },
  { id: "yongan", side: "PLA", label: "福建·永安一带（内陆）", lat: 25.94, lng: 117.36, note: "外界分析的火箭军旅驻地区域（县市级，待核实）" },
  { id: "shangrao", side: "PLA", label: "江西·上饶一带（内陆）", lat: 28.45, lng: 117.97, note: "外界分析的火箭军旅驻地区域（县市级，待核实）" },
  { id: "wenzhou", side: "PLA", label: "浙江·温州一带", lat: 28.0, lng: 120.65, note: "浙南沿海" },
  { id: "zhoushan", side: "PLA", label: "浙江·舟山一带", lat: 30.0, lng: 122.2, note: "东海舰队舟山基地所在区域" },
  { id: "taipei", side: "TW", label: "台北一带", lat: 25.03, lng: 121.56, note: "台岛北部" },
  { id: "taichung", side: "TW", label: "台中一带", lat: 24.15, lng: 120.67, note: "台岛中部" },
  { id: "kaohsiung", side: "TW", label: "高雄一带", lat: 22.63, lng: 120.3, note: "台岛南部" },
  { id: "hualien", side: "TW", label: "花莲一带", lat: 23.99, lng: 121.6, note: "台岛东部" },
  { id: "penghu", side: "TW", label: "澎湖·马公一带", lat: 23.57, lng: 119.57, note: "海峡中的台方控制岛屿" },
  { id: "kinmen", side: "TW", label: "金门一带", lat: 24.45, lng: 118.38, note: "厦门对面，距大陆最近约 2 km 级" },
  { id: "matsu", side: "TW", label: "马祖·南竿一带", lat: 26.15, lng: 119.95, note: "福州对面" },
  { id: "yonaguni", side: "JP", label: "日本·与那国岛", lat: 24.45, lng: 123.0, note: "日本最西端，距台岛花莲约 110 km" },
  { id: "ishigaki", side: "JP", label: "日本·石垣岛", lat: 24.34, lng: 124.16, note: "八重山诸岛" },
  { id: "miyako", side: "JP", label: "日本·宫古岛", lat: 24.8, lng: 125.28, note: "宫古诸岛" },
  { id: "naha", side: "JP", label: "日本·冲绳本岛", lat: 26.2, lng: 127.68, note: "那霸一带" },
];

/** 仅作地理参照的城市（不是目标清单） */
export const REF_CITIES: { id: string; label: string; lat: number; lng: number }[] = [
  { id: "taipei", label: "台北", lat: 25.03, lng: 121.56 },
  { id: "taichung", label: "台中", lat: 24.15, lng: 120.67 },
  { id: "kaohsiung", label: "高雄", lat: 22.63, lng: 120.3 },
  { id: "hualien", label: "花莲", lat: 23.99, lng: 121.6 },
  { id: "fuzhou", label: "福州", lat: 26.07, lng: 119.3 },
  { id: "xiamen", label: "厦门", lat: 24.48, lng: 118.09 },
  { id: "wenzhou", label: "温州", lat: 28.0, lng: 120.65 },
  { id: "shanghai", label: "上海", lat: 31.23, lng: 121.47 },
  { id: "guangzhou", label: "广州", lat: 23.13, lng: 113.27 },
  { id: "naha", label: "那霸", lat: 26.21, lng: 127.68 },
  { id: "manila", label: "马尼拉", lat: 14.6, lng: 120.98 },
];

const W = "https://en.wikipedia.org/wiki/";
const GTI = "https://globaltaiwan.org/2026/09/taiwan-shift-course-drone-production/";
const DIP = "https://thediplomat.com/2026/05/taiwans-special-defense-budget-cut-will-cost-its-drone-capabilities/";
const MND_LIST = "https://udn.com/news/story/10930/9454715";

export const RANGE_WEAPONS: RangeWeapon[] = [
  // ============ 解放军（外界估计，待核实） ============
  { id: "df11a", side: "PLA", name: "东风-11A（CSS-7）", cat: "弹道导弹", km: 700, kmHigh: 800, basis: "公开估计 600–800 km", conf: "unverified", src: "英文维基 DF-11", url: W + "DF-11", match: ["东风-11"] },
  { id: "df15b", side: "PLA", name: "东风-15B（CSS-6）", cat: "弹道导弹", km: 800, kmHigh: 900, basis: "公开估计约 800 km", conf: "unverified", src: "英文维基 DF-15", url: W + "DF-15", match: ["东风-15"] },
  { id: "df16", side: "PLA", name: "东风-16（CSS-11）", cat: "弹道导弹", km: 800, kmHigh: 1000, basis: "公开资料 800–1000 km，来源不一", conf: "unverified", src: "英文维基 DF-16", url: W + "DF-16", match: ["东风-16"] },
  { id: "df17", side: "PLA", name: "东风-17（高超声速滑翔弹头）", cat: "弹道导弹", km: 1600, kmHigh: 2500, basis: "公开估计 1,600–2,500 km", note: "外界认为是 2022 年起东部战区画面中的型号，未证实。", conf: "unverified", src: "英文维基 DF-17", url: W + "DF-17", match: ["东风-17"] },
  { id: "df21", side: "PLA", name: "东风-21A/C（CSS-5）", cat: "弹道导弹", km: 1500, kmHigh: 1770, basis: "公开估计 1,500–1,770 km", conf: "unverified", src: "英文维基 DF-21", url: W + "DF-21", match: ["东风-21"] },
  { id: "df26", side: "PLA", name: "东风-26（中远程）", cat: "弹道导弹", km: 3000, kmHigh: 4000, basis: "公开估计 3,000–4,000 km", note: "超出本站地图范围，仅在列表中对照。", conf: "unverified", src: "英文维基 DF-26", url: W + "DF-26", match: ["东风-26", "DF-26"] },
  { id: "cj10", side: "PLA", name: "长剑-10 / 东海-10 地射巡航导弹", cat: "巡航导弹", km: 1500, kmHigh: 2000, basis: "公开估计 1,500–2,000 km", conf: "unverified", src: "英文维基 CJ-10", url: W + "CJ-10", match: ["长剑-10", "东海-10", "CJ-10"] },
  { id: "pcl191-370", side: "PLA", name: "PCL-191 370 mm 制导火箭弹（「远箱火」）", cat: "火箭炮", km: 290, kmHigh: 400, basis: "公开说法 290–400 km", note: "2022-08、2025-04、2025-12 演训实弹发射（见 #/pla）。", conf: "reported", src: "上報 / 央视 2025-12", url: W + "PCL-191", match: ["PCL-191", "PHL-16", "远箱火"] },
  { id: "pcl191-750", side: "PLA", name: "PCL-191 750 mm 型火箭弹", cat: "火箭炮", km: 500, basis: "公开说法约 500 km", conf: "unverified", src: "英文维基 PCL-191", url: W + "PCL-191", match: ["PCL-191", "远箱火"] },
  { id: "phl03", side: "PLA", name: "PHL-03 300 mm 远程火箭炮", cat: "火箭炮", km: 150, kmHigh: 200, basis: "公开资料 70–150 km，增程弹至约 200 km", conf: "reported", src: "英文维基 PHL-03 / 上報", url: W + "PHL-03", match: ["PHL-03"] },
  { id: "plz05", side: "PLA", name: "PLZ-05 / PCL-181 155 mm 榴弹炮", cat: "身管火炮", km: 50, kmHigh: 70, basis: "常规 39 km、底排 50 km 级，增程弹约 70 km（估计）", conf: "unverified", src: "英文维基 PLZ-05", url: W + "PLZ-05", match: ["PLZ-05", "PCL-181", "05A 155", "155mm 车载"] },
  { id: "hq9b", side: "PLA", name: "红旗-9B 远程防空导弹", cat: "防空导弹", km: 200, kmHigh: 260, basis: "公开最大拦截斜距 200–260 km", conf: "unverified", src: "英文维基 HQ-9", url: W + "HQ-9", match: ["红旗-9", "HQ-9"] },
  { id: "hq22", side: "PLA", name: "红旗-22 防空导弹", cat: "防空导弹", km: 170, basis: "公开估计约 170 km", conf: "unverified", src: "英文维基 HQ-22", url: W + "HQ-22", match: ["红旗-22", "HQ-22"] },
  { id: "s400", side: "PLA", name: "S-400（俄制，解放军 2018 年起接装）", cat: "防空导弹", km: 400, basis: "40N6 弹最大 400 km；48N6 约 250 km", conf: "reported", src: "英文维基 S-400", url: W + "S-400_missile_system", match: ["S-400"] },
  { id: "hq16", side: "PLA", name: "红旗-16 中程防空导弹", cat: "防空导弹", km: 70, kmHigh: 100, basis: "公开估计 40–100 km（分型号）", conf: "unverified", src: "英文维基 HQ-16", url: W + "HQ-16", match: ["红旗-16", "HQ-16"] },
  { id: "hq17", side: "PLA", name: "红旗-17A 近程防空导弹", cat: "防空导弹", km: 15, basis: "公开估计约 15 km", conf: "unverified", src: "英文维基 HQ-17", url: W + "HQ-17", match: ["红旗-17", "HQ-17"] },
  { id: "yj12", side: "PLA", name: "鹰击-12 超音速反舰导弹", cat: "反舰导弹", km: 250, kmHigh: 400, basis: "公开估计 250–400 km", conf: "unverified", src: "英文维基 YJ-12", url: W + "YJ-12", match: ["鹰击-12", "YJ-12"] },
  { id: "yj18", side: "PLA", name: "鹰击-18 反舰/对陆导弹（垂发）", cat: "反舰导弹", km: 220, kmHigh: 540, basis: "公开估计亚音速段 220 km，改进型 540 km", conf: "unverified", src: "英文维基 YJ-18", url: W + "YJ-18", match: ["鹰击-18", "YJ-18"] },
  { id: "yj83", side: "PLA", name: "鹰击-83 反舰导弹", cat: "反舰导弹", km: 180, kmHigh: 250, basis: "公开估计 180–250 km", conf: "unverified", src: "英文维基 YJ-83", url: W + "YJ-83", match: ["鹰击-83", "YJ-83"] },
  { id: "yj62", side: "PLA", name: "鹰击-62 岸舰导弹", cat: "反舰导弹", km: 280, kmHigh: 400, basis: "公开估计 280–400 km", conf: "unverified", src: "英文维基 YJ-62", url: W + "YJ-62", match: ["鹰击-62", "YJ-62"] },
  { id: "yj21", side: "PLA", name: "鹰击-21 反舰弹道/高超声速", cat: "反舰导弹", km: 1500, basis: "公开估计约 1,500 km", conf: "unverified", src: "英文维基 YJ-21", url: W + "YJ-21", match: ["鹰击-21", "YJ-21"] },
  { id: "pl15", side: "PLA", name: "霹雳-15 远程空空导弹", cat: "空射武器与航空", km: 200, kmHigh: 300, basis: "公开估计 200–300 km", conf: "unverified", src: "英文维基 PL-15", url: W + "PL-15", match: ["霹雳-15", "PL-15", "歼-20", "歼-16"] },
  { id: "j20", side: "PLA", name: "歼-20 作战半径", cat: "空射武器与航空", km: 1000, kmHigh: 2000, basis: "公开估计 1,000–2,000 km", conf: "unverified", src: "英文维基 J-20", url: W + "Chengdu_J-20", match: ["歼-20"] },
  { id: "j16", side: "PLA", name: "歼-16 作战半径", cat: "空射武器与航空", km: 1500, basis: "公开估计约 1,500 km", conf: "unverified", src: "英文维基 J-16", url: W + "Shenyang_J-16", match: ["歼-16"] },
  { id: "h6k", side: "PLA", name: "轰-6K 作战半径（不含所挂导弹射程）", cat: "空射武器与航空", km: 3500, basis: "公开估计约 3,500 km", note: "超出本站地图范围。", conf: "unverified", src: "英文维基 Xian H-6", url: W + "Xian_H-6", match: ["轰-6"] },

  // ============ 台方 ============
  { id: "hf2", side: "TW", name: "雄风二型反舰导弹", cat: "反舰导弹", km: 150, basis: "公开资料约 150 km", conf: "reported", src: "英文维基 Hsiung Feng II", url: W + "Hsiung_Feng_II", match: ["雄风二", "雄二", "雄风-2", "沱江", "成功级", "光华六"] },
  { id: "hf3", side: "TW", name: "雄风三型超音速反舰导弹", cat: "反舰导弹", km: 150, kmHigh: 400, basis: "台方公开约 150 km；外界称最远可达 300–400 km", conf: "reported", src: "英文维基 Hsiung Feng III", url: W + "Hsiung_Feng_III", match: ["雄风三", "雄三", "沱江", "海锋"] },
  { id: "hf2e", side: "TW", name: "雄二E / 雄升 对地攻击巡航导弹", cat: "巡航导弹", km: 600, kmHigh: 1200, basis: "公开估计 600–1,200 km", conf: "unverified", src: "英文维基 Hsiung Feng IIE", url: W + "Hsiung_Feng_IIE", match: ["雄二E", "雄风二E", "雄升"] },
  { id: "hcds", side: "TW", name: "鱼叉岸基反舰导弹（RGM-84L-4）", cat: "反舰导弹", km: 124, basis: "公开资料约 124 km", conf: "confirmed", src: "英文维基 Harpoon", url: W + "Harpoon_(missile)", match: ["鱼叉", "HCDS"] },
  { id: "wanchien", side: "TW", name: "万剑空射集束弹", cat: "空射武器与航空", km: 200, basis: "公开估计约 200 km", conf: "unverified", src: "英文维基 Wan Chien", url: W + "Wan_Chien", match: ["万剑"] },
  { id: "slamer", side: "TW", name: "AGM-84H/K SLAM-ER 防区外对陆攻击导弹", cat: "空射武器与航空", km: 270, basis: "公开资料约 270 km", conf: "confirmed", src: "英文维基 AGM-84", url: W + "AGM-84_Harpoon", match: ["SLAM"] },
  { id: "jsow", side: "TW", name: "AGM-154C JSOW 滑翔炸弹", cat: "空射武器与航空", km: 130, basis: "公开资料滑翔段约 130 km", note: "台方交付预计 2027–2028 年起（见 #/equipment）。", conf: "reported", src: "英文维基 AGM-154", url: W + "AGM-154_Joint_Standoff_Weapon", match: ["JSOW", "AGM-154"] },
  { id: "atacms", side: "TW", name: "MGM-140 ATACMS 战术区域飞弹", cat: "弹道导弹", km: 300, basis: "台方防务部门 2026 公开：约 300 km；规划 420 枚", conf: "confirmed", src: "联合新闻网 2026-04-21（引台方防务部门）", url: MND_LIST, match: ["ATACMS", "战术区域飞弹", "HIMARS", "海马"] },
  { id: "gmlrs", side: "TW", name: "GMLRS 制导火箭弹（HIMARS）", cat: "火箭炮", km: 80, kmHigh: 150, basis: "标准弹约 70–84 km；增程型约 150 km（美方公开）", note: "台方计划 29 套 + 82 套 HIMARS，精准火箭 1,203 箱。", conf: "reported", src: "英文维基 GMLRS", url: W + "Guided_Multiple_Launch_Rocket_System", match: ["HIMARS", "海马"] },
  { id: "thunder2000", side: "TW", name: "雷霆二〇〇〇多管火箭", cat: "火箭炮", km: 45, basis: "公开估计约 45 km", conf: "unverified", src: "英文维基 Thunderbolt-2000", url: W + "Thunderbolt-2000", match: ["雷霆"] },
  { id: "m109", side: "TW", name: "M109A6 / A7 155 mm 自行榴弹炮", cat: "身管火炮", km: 30, kmHigh: 40, basis: "常规弹约 30 km，增程弹约 40 km", note: "台方计划采购 60 门 M109A7 与 4,080 发精准弹药。", conf: "reported", src: "英文维基 M109", url: W + "M109_howitzer", match: ["M109"] },
  { id: "pac2", side: "TW", name: "爱国者 PAC-2 GEM-T", cat: "防空导弹", km: 160, basis: "公开最大拦截斜距约 160 km", conf: "reported", src: "英文维基 Patriot", url: W + "MIM-104_Patriot", match: ["爱国者", "Patriot"] },
  { id: "pac3", side: "TW", name: "爱国者 PAC-3 / PAC-3 MSE", cat: "防空导弹", km: 70, kmHigh: 120, basis: "公开资料约 70–120 km（对不同目标差异大）", conf: "reported", src: "英文维基 Patriot", url: W + "MIM-104_Patriot", match: ["爱国者", "Patriot", "PAC-3"] },
  { id: "tk3", side: "TW", name: "天弓三型防空导弹", cat: "防空导弹", km: 150, kmHigh: 200, basis: "公开资料约 150 km", conf: "reported", src: "英文维基 Tien Kung III", url: W + "Tien_Kung_III", match: ["天弓"] },
  { id: "nasams", side: "TW", name: "NASAMS（AMRAAM / AMRAAM-ER）", cat: "防空导弹", km: 40, kmHigh: 50, basis: "公开资料 25–50 km", note: "台方 2024 年采购 3 套，另有规划随美方 140 亿美元军售案审批。", conf: "reported", src: "英文维基 NASAMS", url: W + "NASAMS", match: ["NASAMS"] },
  { id: "stinger", side: "TW", name: "刺针（FIM-92 Stinger）便携防空", cat: "单兵与班组", km: 4.8, basis: "最大射程约 4.8 km，射高约 3.5 km", note: "2026 年台方编列 NT$110.3 亿购刺针，2026–2030 年分期。", conf: "confirmed", src: "英文维基 FIM-92", url: W + "FIM-92_Stinger", match: ["刺针", "Stinger"] },
  { id: "javelin", side: "TW", name: "标枪（FGM-148 Javelin）", cat: "单兵与班组", km: 2.5, kmHigh: 4.75, basis: "早期型约 2.5 km，新型约 4.75 km", note: "新特别条例规划 70 套 / 1,050 枚。", conf: "confirmed", src: "英文维基 Javelin", url: W + "FGM-148_Javelin", match: ["标枪", "Javelin"] },
  { id: "tow2b", side: "TW", name: "拖式 2B（BGM-71 TOW-2B）", cat: "单兵与班组", km: 3.75, basis: "最大射程约 3.75 km（顶攻）", note: "规划 24 套 / 1,545 枚。", conf: "confirmed", src: "英文维基 TOW", url: W + "BGM-71_TOW", match: ["拖式", "TOW"] },
  { id: "switchblade300", side: "TW", name: "神风-300（Switchblade 300）人员杀伤型巡飞弹", cat: "无人机与巡飞弹", km: 10, kmHigh: 20, basis: "美军公开约 10 km；Block 20 约 15–20 km", note: "台方 2024 年决标 685 架。", conf: "reported", src: "英文维基 Switchblade / 壹蘋 2026-10-13", url: W + "AeroVironment_Switchblade", match: ["Switchblade", "神风"] },
  { id: "altius600m", side: "TW", name: "ALTIUS-600M 巡飞弹", cat: "无人机与巡飞弹", km: 440, basis: "厂商公开约 440 km、滞空约 4 小时（量级参考，待核实）", note: "ALTIUS-700M / 600ISR 同属 ALTIUS 平台系列，规划 1,554 / 478 架，2026 年第四季起交货至 2033 年 6 月。", conf: "unverified", src: "Anduril 公开资料 / 联合早报 2026-08-27", url: "https://www.zaobao.com.sg/news/china/story20260827-9582589", match: ["ALTIUS", "Altius"] },
  { id: "chien-hsiang", side: "TW", name: "剑翔反辐射巡飞弹（Chien Hsiang）", cat: "无人机与巡飞弹", km: 500, kmHigh: 1000, basis: "公开估计 500–1,000 km", conf: "unverified", src: "ZAKER 2026-07-02 综述 / Diplomat 2026-05", url: DIP, match: ["剑翔"] },
  { id: "albatross2", side: "TW", name: "锐鸢二型海搜战术型无人机", cat: "无人机与巡飞弹", km: 300, kmHigh: 2000, basis: "作战半径约 300 km（ZAKER）；GTI 称续航航程逾 2,000 km", note: "台湾地区立法机构 2026-05 删除国产采购，2026-08-31 海军签约 32 架（NT$167.8 亿）。", conf: "unverified", src: "GTI 2026-09 / Taiwan News 2026-09-23", url: GTI, match: ["锐鸢", "銳鳶", "Albatross"] },
  { id: "vbat", side: "TW", name: "V-BAT 垂直起降无人机", cat: "无人机与巡飞弹", km: 100, basis: "量级参考（厂商公开，待核实）", note: "海军 2026-08-31 签约 280 架（NT$360 亿），用于滨海作战指挥部。", conf: "unverified", src: "Taiwan News 2026-09-23", url: "https://www.taiwannews.com.tw/news/6445235", match: ["V-BAT"] },
  { id: "coastal-fpv", side: "TW", name: "国产「滨海攻击型无人机」（Group 1 级）", cat: "无人机与巡飞弹", km: 50, basis: "GTI / Diplomat：台方国产机型作战距离「远低于 50 km」", note: "原规划 208,200 架；台湾海峡最窄约 130 km、平均约 180 km。", conf: "reported", src: "GTI 2026-09 / Diplomat 2026-05", url: GTI, match: ["滨海攻击", "FPV", "无人机国家队", "tw-drones"] },
  { id: "fpv-front", side: "TW", name: "FPV 末端攻击（滩头 0–5 km 带）", cat: "单兵与班组", km: 5, basis: "CNAS「无人地狱」设想中的最内层 0–5 km", conf: "reported", src: "GTI 2026-09 引 CNAS", url: GTI, match: ["FPV"] },

  // ============ 日方 / 美方（与本站其他页面一致，仅作对照） ============
  { id: "jp-type12", side: "JP", name: "日本 12 式地对舰导弹改（25 式，计划部署）", cat: "反舰导弹", km: 1000, basis: "日方公开计划：增程至约 1,000 km", conf: "reported", src: "英文维基 Type 12", url: W + "Type_12_surface-to-ship_missile", match: ["12 式", "25 式地对舰", "Type 12"] },
  { id: "tomahawk", side: "JP", name: "战斧巡航导弹（日本采购，Block IV/V）", cat: "巡航导弹", km: 1600, basis: "公开资料约 1,600 km", conf: "reported", src: "英文维基 Tomahawk", url: W + "Tomahawk_(missile_family)", match: ["战斧", "Tomahawk"] },
  { id: "typhon-sm6", side: "US", name: "「堤丰」系统 · SM-6", cat: "防空导弹", km: 460, basis: "SM-6 公开射程约 240 海里（≈ 460 km）", conf: "reported", src: "英文维基 Typhon", url: W + "Typhon_Weapon_System", match: ["堤丰", "Typhon"] },
  { id: "nmesis-nsm", side: "US", name: "NMESIS · 海军打击导弹（NSM）", cat: "反舰导弹", km: 185, kmHigh: 250, basis: "NSM 公开约 185 km 以上", conf: "reported", src: "英文维基 NMESIS", url: W + "Navy_Marine_Expeditionary_Ship_Interdiction_System", match: ["NMESIS"] },
];

export function rangesFor(...names: (string | undefined)[]): RangeWeapon[] {
  const hay = names.filter(Boolean).join(" ").toLowerCase();
  if (!hay) return [];
  return RANGE_WEAPONS.filter((w) => w.match.some((m) => hay.includes(m.toLowerCase())));
}

export function byId(id: string): RangeWeapon | undefined {
  return RANGE_WEAPONS.find((w) => w.id === id);
}

export interface RangePreset {
  id: string;
  label: string;
  desc: string;
  origin: string;
  weapons: string[];
  view: "wide" | "taiwan" | "ryukyu";
}

export const RANGE_PRESETS: RangePreset[] = [
  { id: "pla-fires", label: "解放军 · 陆军远程火力", desc: "PHL-03、PCL-191（370/750 mm）、PLZ-05 从福建沿海参考区域的公开射程圈对照。", origin: "pingtan", weapons: ["plz05", "phl03", "pcl191-370", "pcl191-750"], view: "wide" },
  { id: "pla-ballistic", label: "解放军 · 火箭军常规导弹族", desc: "东风-11/15/16/17/21 自内陆参考区域的量级对照；东风-26 超出地图范围。", origin: "yongan", weapons: ["df11a", "df15b", "df16", "df17", "df21"], view: "wide" },
  { id: "pla-ads", label: "解放军 · 防空导弹圈", desc: "红旗-17/16/22/9B 与 S-400 的公开最大拦截斜距，来自厦门一带参考区域。", origin: "xiamen", weapons: ["hq17", "hq16", "hq22", "hq9b", "s400"], view: "wide" },
  { id: "pla-asm", label: "解放军 · 反舰导弹", desc: "鹰击-83/62/18/12/21 的公开射程对照。", origin: "wenzhou", weapons: ["yj83", "yj62", "yj18", "yj12", "yj21"], view: "wide" },
  { id: "tw-strike", label: "台方 · 远程打击与反舰", desc: "雄风二/三、鱼叉岸舰、HIMARS 的 GMLRS 与 ATACMS、雄二E，从台岛西部与外岛参考区域看量级。", origin: "taichung", weapons: ["hcds", "hf2", "hf3", "gmlrs", "atacms", "hf2e"], view: "wide" },
  { id: "tw-ads", label: "台方 · 防空反导圈", desc: "NASAMS、爱国者 PAC-3 / PAC-2、天弓三型的公开最大拦截斜距。", origin: "taipei", weapons: ["nasams", "pac3", "pac2", "tk3"], view: "wide" },
  { id: "tw-drones", label: "台方 · 无人机与巡飞弹", desc: "「滨海攻击型」国产机（50 km 级）、V-BAT、锐鸢二型、剑翔、ALTIUS-600M 的量级对照，凸显 130 km 海峡宽度的差距。", origin: "kinmen", weapons: ["coastal-fpv", "vbat", "albatross2", "chien-hsiang", "altius600m"], view: "wide" },
  { id: "tw-arty", label: "台方 · 炮兵与火箭炮（近岸）", desc: "M109、雷霆 2000、GMLRS 从台岛与外岛参考区域的覆盖量级。", origin: "kinmen", weapons: ["m109", "thunder2000", "gmlrs"], view: "taiwan" },
  { id: "squad", label: "单兵与班组 · 米到公里级", desc: "刺针、标枪、拖式 2B、Switchblade 300、FPV 末端带的射程尺度（切换为近距离示意图）。", origin: "kinmen", weapons: ["fpv-front", "stinger", "javelin", "tow2b", "switchblade300"], view: "taiwan" },
  { id: "jp-us", label: "日美 · 西南诸岛部署", desc: "12 式改、战斧、SM-6、NSM 自与那国岛、冲绳参考区域的量级。", origin: "yonaguni", weapons: ["nmesis-nsm", "typhon-sm6", "jp-type12", "tomahawk"], view: "ryukyu" },
];
