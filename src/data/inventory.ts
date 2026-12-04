// ============ 第十二批：台军现役装备保有量与部署（陆军 / 陆战队 / 海军 / 空军 / 导弹与无人系统） ============
// 资料基线（全部为公开来源）：
//  · 英文维基「List of equipment of the ROC Army / Air Force / Navy」「List of ROC Navy ships」「ROC Army / ROCAF / ROCN / ROCMC」条目
//    （其中数量多转引自 IISS《军事平衡》2024–2026 年版与台方公布）
//  · 台方与台媒 2025–2026 年报道：M1A2T 最终批交付与配属（中央社 / 自由时报 / TVBS / 风传媒 / 苹果新闻网）、
//    第一个 M1A2T 营成军（《台北时报》2025-10-24）、TADTE 2025（Asian Military Review）
//  · 美国国防安全合作署（DSCA）历年对台军售通报
// 写作约定：
//  1. 「保有量」= 公开口径下的现役/已交付数量；订购未到货的写在 pending，不并入保有量。
//  2. 台方对多数装备的数量与阵地不公布，凡来自外界估算、旧版组织表的，conf 标「media/unverified」，不抹平口径差异。
//  3. 部署位置只写到基地 / 县市 / 作战区级；不收录坐标、阵地、连营级位置与任何作战安排。
//  4. 中国政府立场：台湾是中国领土不可分割的一部分，台湾问题纯属中国内政；本页只做公开信息整理，
//     美对台军售违反一个中国原则和中美三个联合公报，中方一贯坚决反对。
import type { Confidence } from "./core";

export type InvBranch = "陆军" | "海军陆战队" | "海军" | "空军" | "导弹与无人系统";
export const INV_BRANCHES: InvBranch[] = ["陆军", "海军陆战队", "海军", "空军", "导弹与无人系统"];
export const BRANCH_COLOR: Record<InvBranch, string> = {
  陆军: "#84cc16",
  海军陆战队: "#f97316",
  海军: "#38bdf8",
  空军: "#a78bfa",
  导弹与无人系统: "#f43f5e",
};

export type InvRegion = "北部" | "中部" | "南部" | "东部" | "澎湖" | "金马" | "全军/未公布";
export const INV_REGIONS: InvRegion[] = ["北部", "中部", "南部", "东部", "澎湖", "金马", "全军/未公布"];

export interface InvDeploy {
  region: InvRegion;
  /** 县市 / 基地级位置 */
  place: string;
  /** 所属部队（公开口径） */
  unit: string;
  /** 上级 */
  parent?: string;
  /** 该部队公开可见的数量 */
  count?: string;
  note?: string;
  conf: Confidence;
  /** 部队番号库检索词 */
  q?: string;
}

export interface InvItem {
  id: string;
  branch: InvBranch;
  cat: string;
  name: string;
  nameEn?: string;
  origin: string;
  /** 现役保有量点估计（用于汇总；无公开数字则为 null） */
  qty: number | null;
  qtyText: string;
  /** 数字口径 */
  basis: string;
  /** 订购 / 在途 / 计划 */
  pending?: string;
  conf: Confidence;
  asOf: string;
  role?: string;
  deploy: InvDeploy[];
  note?: string;
  img?: string;
  imgNote?: string;
  src: [string, string][];
}

export const INV_AS_OF = "2026-12";

// ---------- 来源 ----------
const WP_ARMY_EQ = "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Army";
const WP_AF_EQ = "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Air_Force";
const WP_NAVY_EQ = "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Navy";
const WP_SHIPS = "https://en.wikipedia.org/wiki/List_of_Republic_of_China_Navy_ships";
const WP_ARMY = "https://en.wikipedia.org/wiki/Republic_of_China_Army";
const WP_MC = "https://en.wikipedia.org/wiki/Republic_of_China_Marine_Corps";
const WP_MC_EQ = "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Marine_Corps";
const TVBS = "https://t.media/3189170";
const VT = "https://www.visiontimes.com/2026/05/04/taiwan-receives-final-batch-of-28-m1a2t-purchased-from-us.html";
const TT_M1 = "https://www.taipeitimes.com/News/taiwan/archives/2025/10/24/2003846016";
const AMR = "https://www.asianmilitaryreview.com/2025/09/taiwan-displays-new-land-combat-equipment-at-tadte-2025-foc/";
const ARMYREC = "https://www.armyrecognition.com/news/army-news/2025/taiwan-activates-first-u-s-made-m1a2t-abrams-battalion-amid-growing-pressure-from-china";
const IISS = "https://www.iiss.org/publications/the-military-balance/";
const DSCA = "https://www.dsca.mil/Press-Media/Major-Arms-Sales";

type S = [string, string];
const S_ARMY: S = ["Wikipedia · ROC Army 装备表（转引 IISS）", WP_ARMY_EQ];
const S_AF: S = ["Wikipedia · ROCAF 装备表", WP_AF_EQ];
const S_NAVY: S = ["Wikipedia · ROCN 装备表", WP_NAVY_EQ];
const S_SHIPS: S = ["Wikipedia · ROCN 舰艇表", WP_SHIPS];
const S_IISS: S = ["IISS《军事平衡》", IISS];
const S_DSCA: S = ["美国 DSCA 军售通报", DSCA];

const dp = (
  region: InvRegion,
  place: string,
  unit: string,
  parent: string | undefined,
  conf: Confidence,
  count?: string,
  note?: string,
  q?: string,
): InvDeploy => ({ region, place, unit, parent, conf, count, note, q });

export const INVENTORY_ARMY: InvItem[] = [
  // ================= 陆军：装甲与车辆 =================
  {
    id: "m1a2t", branch: "陆军", cat: "主战坦克", name: "M1A2T 艾布拉姆斯", nameEn: "M1A2T Abrams", origin: "美国",
    qty: 108, qtyText: "108 辆（已全部交付）", basis: "2019 年军售案 108 辆，分三批：2024-12 抵台 38 辆、2025-07 抵台 42 辆、2026-04-26/27 最后 28 辆。配套 14 辆 M88A2、16 辆 M1070A1、16 辆 M1000 拖车。",
    pending: "无；最后一批 28 辆预计 2026 年底前后完成换装与成军，台方称视训练成效而定。",
    conf: "confirmed", asOf: "2026-04", role: "北部装甲反击与机动打击；台方称主要用于内陆纵深反击而非滩头前沿。",
    deploy: [
      dp("北部", "新竹县湖口", "装甲第584旅（联兵584旅）", "第六军团", "confirmed", "约 84 辆（第 1、2、3 营共 6 个连）", "第 3 营于 2025-10-31 成为首个 M1A2T 营，最后一批 28 辆配属第 2 营，完成全旅换装。", "584"),
      dp("北部", "新北市林口", "机械化步兵第269旅（联兵269旅）", "第六军团", "confirmed", "14 辆（1 个战车连）", "用于台北方向的反空降/反机降与机动预备队。", "269"),
      dp("北部", "新竹县湖口", "陆军装甲兵训练指挥部", "陆军司令部", "confirmed", "10 辆", "教学训练与战法研发；首批 38 辆中的 10 辆留训。"),
    ],
    note: "M1A2T 为 M1A2 SEPv2 的台湾特供型（不含贫铀装甲）。《台北时报》称首批 38 辆 2025-07 在新竹坑子口实弹验证（4 辆共 19 发）。",
    img: "m1a2t", src: [["中央社转 TVBS 2026-04-27", TVBS], ["Vision Times 2026-05-04", VT], ["《台北时报》2025-10-24", TT_M1], ["Army Recognition 2025-10-31", ARMYREC]],
  },
  {
    id: "m60a3", branch: "陆军", cat: "主战坦克", name: "M60A3 TTS", nameEn: "M60A3 TTS", origin: "美国",
    qty: 460, qtyText: "约 460 辆（口径：约 200–480）", basis: "Wikipedia 转引 IISS 约 460；Army Recognition 2025-11 称近 200；Wikipedia 另述 2019 年 480 辆。口径差异大，以台方公布为准。",
    pending: "换装新发动机与火控升级（军备局/中科院），2022–2026 年分批；部分移交陆战队。",
    conf: "reported", asOf: "2025", role: "装甲旅与外岛战车营的主力之一，被 M1A2T 取代的主要对象。",
    deploy: [
      dp("北部", "新竹一带（责任区近似）", "装甲第542旅", "第六军团", "unverified", undefined, "旅级驻地以台方最新公布为准。", "542"),
      dp("中部", "中部（责任区近似）", "装甲第586旅", "第十军团", "unverified", undefined, undefined, "586"),
      dp("南部", "南部（责任区近似）", "装甲第564旅", "第八军团", "unverified", undefined, undefined, "564"),
      dp("金马", "金门", "金门防卫指挥部战车营", "金门防卫指挥部", "reported", undefined, "Wikipedia 组织表称金门战车营装备 M60A3。", "金门"),
      dp("澎湖", "马公（澎湖）", "澎湖防卫指挥部装甲营", "澎湖防卫指挥部", "unverified", undefined, undefined, "澎防部"),
      dp("北部", "新竹县湖口", "陆军装甲兵训练指挥部", "陆军司令部", "reported", undefined, "训练用车。"),
    ],
    img: "inv-m60a3", src: [S_ARMY, S_IISS, ["Army Recognition 2025-11", "https://www.armyrecognition.com/archives/archives-land-defense/defense-news-army-2025/taiwan-plans-40-billion-defense-budget-with-missiles-and-drones-for-coastal-strike-missions"]],
  },
  {
    id: "cm11", branch: "陆军", cat: "主战坦克", name: "CM-11 勇虎", nameEn: "CM-11 Brave Tiger", origin: "美国/台湾",
    qty: 450, qtyText: "约 450 辆", basis: "Wikipedia 转引 IISS，1988–1994 年以 M60 底盘配 M48 炮塔组装；2025 年起随 M1A2T 换装逐步转入储备（外媒称）。",
    pending: "不再升级（Army Recognition）。",
    conf: "reported", asOf: "2025", role: "装甲旅 105 毫米战车，换装 M1A2T 的单位将其退出一线。",
    deploy: [
      dp("北部", "新竹一带", "装甲第584旅（换装前）", "第六军团", "reported", undefined, "原装备 CM-11 的第 3 营已换装 M1A2T，CM-11 去向未公布。", "584"),
      dp("北部", "责任区近似", "装甲第542旅", "第六军团", "unverified", undefined, undefined, "542"),
      dp("中部", "责任区近似", "装甲第586旅", "第十军团", "unverified", undefined, undefined, "586"),
      dp("南部", "责任区近似", "装甲第564旅", "第八军团", "unverified", undefined, undefined, "564"),
      dp("澎湖", "马公", "澎湖防卫指挥部装甲营", "澎湖防卫指挥部", "unverified"),
    ],
    img: "cm11", src: [S_ARMY, S_IISS],
  },
  {
    id: "cm32", branch: "陆军", cat: "步战车/轮甲车", name: "CM-32 / CM-33 / CM-34 云豹", nameEn: "CM-32/33/34 Clouded Leopard", origin: "台湾",
    qty: 683, qtyText: "约 683 辆（CM-32/33 共 378 + CM-34 共 305）", basis: "Wikipedia：2018 年首批 378 辆 CM-32/33；CM-34（30 毫米炮型）第二批 284 辆 + 宪兵 21 辆。Army Recognition 2025-11 称 CM-34「超过 300 辆」。",
    pending: "CM-34 后续订购与 105 毫米机动炮、自走炮、NBC 侦检车等衍生型研发中。",
    conf: "reported", asOf: "2025", role: "机械化步兵旅主力；滩岸后方机动反应。",
    deploy: [
      dp("北部", "新北林口一带", "机械化步兵第269旅（联兵269旅）", "第六军团", "reported", undefined, "台方 2025–2026 年多次公布该旅操演。", "269"),
      dp("中部", "责任区近似", "机械化步兵第234旅", "第十军团", "reported", undefined, undefined, "234"),
      dp("南部", "责任区近似", "机械化步兵第333旅", "第八军团", "reported", undefined, "Wikipedia 另称 333 旅使用 V-150，新旧装备并用。", "333"),
      dp("全军/未公布", "全岛", "宪兵部队", "宪兵指挥部", "reported", "21 辆 CM-34", "2020-08 订购。"),
    ],
    img: "inv-cm33", imgNote: "图为 CM-32 云豹轮甲车", src: [S_ARMY, ["Army Recognition 2025-11", "https://www.armyrecognition.com/archives/archives-land-defense/defense-news-army-2025/taiwan-plans-40-billion-defense-budget-with-missiles-and-drones-for-coastal-strike-missions"]],
  },
  {
    id: "cm21", branch: "陆军", cat: "装甲运兵车", name: "CM-21 系列（含 CM-22/23 迫炮车、CM-25 拖式、CM-26 指挥车）", nameEn: "CM-21 APC family", origin: "美国/台湾",
    qty: 1025, qtyText: "1,025+ 辆", basis: "Wikipedia 转引 IISS，1982–2009 年各型累计，现役数以实际为准。",
    conf: "reported", asOf: "2025", role: "常备与后备步兵旅、炮兵与指挥单位的轻型履带车辆。",
    deploy: [dp("全军/未公布", "三个军团与防卫指挥部", "步兵旅、炮兵营、指挥单位", "陆军司令部", "unverified", undefined, "按车型分散编配，台方不公布各单位数量。")],
    img: "inv-m113", imgNote: "图为 CM-21A 装甲运兵车", src: [S_ARMY],
  },
  {
    id: "m113", branch: "陆军", cat: "装甲运兵车", name: "M113A1 / A2", nameEn: "M113A1/A2", origin: "美国",
    qty: 650, qtyText: "约 650 辆", basis: "Wikipedia 转引 IISS；逐步被云豹取代。",
    conf: "reported", asOf: "2025", deploy: [dp("全军/未公布", "三个军团", "常备/后备步兵旅与支援单位", "陆军司令部", "unverified")],
    img: "inv-m113", src: [S_ARMY],
  },
  {
    id: "v150", branch: "陆军", cat: "轮式装甲车", name: "V-150 突击者", nameEn: "V-150 Commando", origin: "美国",
    qty: 300, qtyText: "约 300 辆", basis: "Wikipedia 转引 IISS；将被 CM-32 取代。",
    conf: "reported", asOf: "2025", role: "老式四轮装甲车，担任巡逻与警戒。",
    deploy: [dp("南部", "南部（责任区近似）", "机械化步兵第333旅", "第八军团", "reported", undefined, "Wikipedia 称南部军团与 333 旅使用。", "333")],
    img: "inv-v150", src: [S_ARMY],
  },
  {
    id: "m88", branch: "陆军", cat: "工程/救济车", name: "M88A1 / M88A2 装甲救济车", nameEn: "M88 Hercules ARV", origin: "美国",
    qty: 51, qtyText: "51 辆（37 辆 M88A1 + 14 辆 M88A2）", basis: "Wikipedia 转引；M88A2 为 M1A2T 配套的 14 辆。",
    conf: "reported", asOf: "2026", deploy: [
      dp("北部", "新竹县湖口", "装甲兵训练指挥部 / 装甲旅保修", "陆军司令部", "reported", undefined, "M88A2 随 M1A2T 配属。"),
    ],
    img: "inv-m88", src: [S_ARMY, ["Vision Times 2026-05-04", VT]],
  },
  {
    id: "engineer", branch: "陆军", cat: "工程/救济车", name: "架桥与战斗工程车（M48A5 AVLB / M3 两栖架桥车 / M9 ACE）", nameEn: "AVLB / M3 Rig / M9 ACE", origin: "美国/德国",
    qty: 53, qtyText: "M48A5 架桥车 12 + M3 两栖架桥车 22 + M9 ACE 19 = 53 辆", basis: "Wikipedia 转引。",
    conf: "reported", asOf: "2025", role: "架桥、开辟通路、设障与排障。",
    deploy: [
      dp("北部", "责任区近似", "第53工兵群（含 M3 架桥）", "第六军团", "reported", undefined, "Wikipedia 称 M3 在北部军团第 53 工兵单位。", "53"),
      dp("中部", "责任区近似", "第52工兵群", "第十军团", "reported", undefined, "AVLB 编配 52/53/54 工兵单位。", "52"),
      dp("南部", "责任区近似", "第54工兵群", "第八军团", "reported", undefined, undefined, "54"),
    ],
    src: [S_ARMY],
  },

  // ================= 陆军：火炮与火箭 =================
  {
    id: "m109", branch: "陆军", cat: "自走榴弹炮", name: "M109A2 / M109A5 155 毫米自走炮", nameEn: "M109A2/A5", origin: "美国",
    qty: 225, qtyText: "约 225 门", basis: "Wikipedia 转引 IISS。",
    pending: "M109A6 40 门订单已取消；2025-12 通报 M109A7 60 门（见下条）。",
    conf: "reported", asOf: "2025", role: "军团级火力支援与滩岸火力。",
    deploy: [
      dp("北部", "责任区近似", "第21炮兵指挥部", "第六军团", "reported", undefined, undefined, "21炮"),
      dp("中部", "责任区近似", "第58炮兵指挥部", "第十军团", "reported", undefined, undefined, "58炮"),
      dp("南部", "责任区近似", "第43炮兵指挥部", "第八军团", "reported", undefined, "2026 年在喜树海滩与炮兵训练指挥部举行大规模火炮演习。", "43炮"),
      dp("全军/未公布", "防卫指挥部", "金/澎/花东混合炮兵营", "各防卫指挥部", "unverified"),
    ],
    img: "b9-m109", imgNote: "M109 自走炮（类型照片，非台军实物）", src: [S_ARMY],
  },
  {
    id: "m109a7", branch: "陆军", cat: "自走榴弹炮", name: "M109A7 帕拉丁（订购）", nameEn: "M109A7 Paladin", origin: "美国",
    qty: 0, qtyText: "0（尚未交付）", basis: "2025-12 美国通知国会：60 门 M109A7 及配套车辆，约 40 亿美元。",
    pending: "60 门，交付时间未公布；需同步扩大 155 毫米弹药产能。",
    conf: "confirmed", asOf: "2025-12", role: "将成为陆军唯一使用现代 155 毫米弹药体系的榴炮。",
    deploy: [dp("全军/未公布", "待定", "交付后配属炮兵指挥部（台方未公布）", undefined, "unverified")],
    img: "m109a7", src: [S_DSCA],
  },
  {
    id: "m110", branch: "陆军", cat: "自走榴弹炮", name: "M110A2 203 毫米自走炮", nameEn: "M110A2", origin: "美国",
    qty: 70, qtyText: "约 70 门", basis: "Wikipedia 转引 IISS（含较早版本口径）。",
    conf: "unverified", asOf: "2024", deploy: [dp("全军/未公布", "炮兵指挥部", "炮兵指挥部（旧资料）", "三个军团", "unverified")],
    img: "inv-m110", src: [S_ARMY],
  },
  {
    id: "how155", branch: "陆军", cat: "牵引火炮", name: "155 毫米牵引榴弹炮（M114A1 / T-65 / M59A2）", nameEn: "155mm towed howitzers", origin: "美国/台湾",
    qty: 483, qtyText: "约 483 门（M114A1 250 + T-65 203 + M59A2 30）", basis: "Wikipedia 转引 IISS 2024。M114 已服役 70 年以上。",
    conf: "reported", asOf: "2024", role: "滩岸火力与离岛炮兵。",
    deploy: [
      dp("全军/未公布", "三个军团", "第21 / 43 / 58炮兵指挥部", "三个军团", "reported"),
      dp("金马", "金门、马祖", "防卫指挥部野战混合炮营", "金门/马祖防卫指挥部", "reported"),
      dp("澎湖", "马公", "澎湖防卫指挥部混合炮营", "澎湖防卫指挥部", "reported", undefined, undefined, "澎防部"),
      dp("东部", "花莲、台东", "花东防卫指挥部混合炮营", "花东防卫指挥部", "reported", undefined, undefined, "花东"),
    ],
    img: "inv-m114", src: [S_ARMY],
  },
  {
    id: "how105", branch: "陆军", cat: "牵引火炮", name: "105 毫米榴弹炮（M101A1 / T-63）与 203 毫米 M115", nameEn: "105mm M101/T-63; M115", origin: "美国/台湾",
    qty: 650, qtyText: "105 毫米约 650 门；另 M115 203 毫米约 70 门（旧口径）", basis: "Wikipedia 转引 IISS 2026（105 毫米）；M115 口径引自 2016 年版，待核实。",
    conf: "reported", asOf: "2026", deploy: [dp("全军/未公布", "全岛各炮兵营", "炮兵营与防卫指挥部", "陆军司令部", "unverified")],
    img: "inv-t64", imgNote: "图为 M52 105 毫米自走榴弹炮（台军旧装备展示），仅作类型参考", src: [S_ARMY],
  },
  {
    id: "himars", branch: "陆军", cat: "远程火箭", name: "M142 海马斯（HIMARS）", nameEn: "M142 HIMARS", origin: "美国",
    qty: 11, qtyText: "11 具已交付（2020 案共 29 具）", basis: "首批 11 具 2024-11 交付；2022 年追加 18 具预计 2026 年底前到货；2025-12 通报再购 82 具。",
    pending: "18 具（2026 年底前）+ 82 具（2025-12 案，另含 1,203 枚精准火箭与 420 枚战术导弹）。",
    conf: "confirmed", asOf: "2026-12", role: "具备纵深精确打击能力。",
    deploy: [
      dp("中部", "责任区近似", "陆军第58炮兵指挥部", "第十军团", "confirmed", "首批 11 具", "Asian Military Review：首批 11 具装备 58 炮指部；具体阵地台方未公布。", "58炮"),
      dp("南部", "屏东九鹏（射击场）", "汉光演习实弹射击", undefined, "reported", undefined, "训练射击，非常驻阵地。"),
    ],
    img: "himars", src: [["Asian Military Review 2025-09", AMR], S_DSCA, S_ARMY],
  },
  {
    id: "atacms", branch: "陆军", cat: "远程火箭", name: "MGM-140 ATACMS 战术导弹", nameEn: "MGM-140 ATACMS", origin: "美国",
    qty: 64, qtyText: "64 枚（2020 案，随首批海马斯）", basis: "Army Recognition 2025-10 称台湾已收到 64 枚。",
    pending: "2025-12 案另含 420 枚战术导弹（含 ATACMS）。",
    conf: "reported", asOf: "2025", deploy: [dp("中部", "责任区近似", "陆军第58炮兵指挥部", "第十军团", "reported", undefined, "与海马斯同属一个指挥部。", "58炮")],
    img: "himars", src: [["Army Recognition 2025-10-31", ARMYREC], S_DSCA],
  },
  {
    id: "t2000", branch: "陆军", cat: "多管火箭", name: "雷霆2000（RT/LT-2000）多管火箭炮", nameEn: "Thunderbolt-2000", origin: "台湾",
    qty: 100, qtyText: "约 100–111 具（117/180/227 毫米）", basis: "Wikipedia 转引 IISS：多管火箭 111 具，其中雷霆 2000 约 100 具；117 毫米「光风六型」逐步淘汰。",
    conf: "reported", asOf: "2025", role: "滩岸区域火力，射程约 7–45 公里。",
    deploy: [
      dp("北部", "桃园", "第三作战区雷霆2000部队", "陆军", "reported", undefined, "汉光 42 号（2026-08-07）桃园方向滩岸火力演练。", "雷霆"),
      dp("全军/未公布", "三个军团", "第21 / 43 / 58炮兵指挥部", "三个军团", "reported"),
      dp("金马", "金门、马祖", "防卫指挥部", "金门/马祖防卫指挥部", "unverified"),
    ],
    img: "tw-thunder2000", src: [S_ARMY, S_IISS],
  },
  {
    id: "mortar", branch: "陆军", cat: "迫击炮", name: "迫击炮及自走迫炮车（T-63 120 毫米 / M29 81 毫米 / M106A2 / M125）", nameEn: "Mortars & mortar carriers", origin: "美国/台湾",
    qty: 1000, qtyText: "120 毫米 700+、81 毫米 160+、M106A2 107 毫米自走 90、M125 81 毫米自走 72", basis: "Wikipedia 转引；60/81 毫米 T-75 数量未公布，故合计仅为下限概数。",
    pending: "120 毫米：87 门（2021 案）+ 274 门（2023 案）；81 毫米：107 门（2023 案）；2,060 挺班用机枪（2022–2026，后备）。",
    conf: "reported", asOf: "2025", deploy: [dp("全军/未公布", "全岛", "步兵旅、机步旅与防卫指挥部迫击炮连", "陆军司令部", "unverified")],
    img: "inv-mortar120", imgNote: "图为 CM-22 迫炮车", src: [S_ARMY, ["自由军武 2023-08-03 · 新购迫击炮", "https://def.ltn.com.tw/article/breakingnews/4384074"], ["详见 #/citykit", "#/citykit?tab=班组便携火炮"]],
  },

  // ================= 陆军：反装甲与防空 =================
  {
    id: "tow", branch: "陆军", cat: "反装甲导弹", name: "BGM-71 TOW-2A / 2B", nameEn: "TOW-2A/2B", origin: "美国",
    qty: 4650, qtyText: "4,650+ 枚；发射器 163+ 具", basis: "Wikipedia：2018 年 769 枚、2019 年 1,700 枚；TSM：2019 案的 1,700 枚已于 2024-12 交付完毕（原定 2022 年）；Army Recognition 称已收 1,240 枚 TOW-2B。",
    pending: "2025-12 案：1,545 枚 TOW-2B + 24 套改良目标获取系统（ITAS），约 US$3.53 亿。",
    conf: "reported", asOf: "2026-10", role: "悍马/M113/CM-25 车载与直升机反装甲。",
    deploy: [
      dp("全军/未公布", "三个军团", "机步旅、步兵旅反装甲连", "陆军司令部", "reported", undefined, "M1167 悍马 TOW 车。"),
      dp("全军/未公布", "全岛", "海军陆战队旅", "海军陆战队指挥部", "reported"),
      dp("北部", "桃园龙潭", "陆军航空特战指挥部（AH-1W、OH-58D 载机）", "陆军", "reported", undefined, undefined, "航空特战"),
    ],
    img: "b14-tow-launch", imgNote: "美军 M966 悍马 TOW 发射车（类型参考）", src: [S_ARMY, S_DSCA, ["Taiwan Security Monitor · 新军售细节", "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/"]],
  },
  {
    id: "javelin", branch: "陆军", cat: "反装甲导弹", name: "FGM-148 标枪（Javelin）", nameEn: "FGM-148 Javelin", origin: "美国",
    qty: 1150, qtyText: "已交付约 1,150 枚、发射器约 162 具（累计订购）", basis: "历次订购合计：2002 年 360 枚/40 具、2008 年 182 枚/20 具、2017 年 208 枚/60 具、2019 年 400 枚/42 具。2019 案已于 2024-07 交付完毕（TSM 转引台方 2024-10 报告）。Wikipedia 另列 2,200 为含 2025 案的订购总数。",
    pending: "2025-12 案：1,050 枚 FGM-148F + 10 枚检验弹 + 70 具轻型指挥发射单元（约 US$3.75 亿）；海军 2026 年度另编 NT$18.77 亿「标枪飞弹筹补」，估计「上百枚」；宪兵正做车载化整合（遥控反甲飞弹系统维护案 NT$2,493 万）。",
    conf: "reported", asOf: "2026-10", role: "步兵班排反装甲，滩岸与城镇防御。",
    deploy: [dp("全军/未公布", "全岛", "步兵旅、机步旅、陆战队、特战单位、宪兵", "陆军司令部", "reported", undefined, "台方不公布分配。")],
    img: "b9-javelin-team", imgNote: "标枪小组（类型照片）", src: [S_ARMY, S_DSCA, ["Taiwan Security Monitor · 新军售细节", "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/"], ["详见 #/citykit", "#/citykit?tab=反坦克&id=at-javelin"]],
  },
  {
    id: "avt", branch: "陆军", cat: "反装甲火箭", name: "反装甲火箭与无后座力炮（66 式 / 红隼 / APILAS / AT4 / 卡尔·古斯塔夫）", nameEn: "Type 66 / Kestrel / APILAS / AT4 / Carl Gustaf", origin: "美国/台湾/法国/瑞典",
    qty: 43000, qtyText: "66 式 30,000+；红隼逐案累计至少 12,125（陆军 10,962、陆战队 700、宪兵 445、空军 18）；APILAS 1,000+（离岛）", basis: "Wikipedia 转引 66 式 30,000+、APILAS 1,000+；红隼取台媒逐案订购数（自由时报 2023-11、2024-11）。Wikipedia 另列红隼「33,000+」，与逐案数字差距大，标待核。AT4 与卡尔·古斯塔夫数量未公布。",
    pending: "红隼：2026 年度另编 NT$12.04 亿，2026–2027 分批取得（按单价约 NT$10 万粗算约 1.2 万具，属本站估算）。",
    conf: "reported", asOf: "2026-09", deploy: [
      dp("全军/未公布", "全岛", "步兵单位与后备部队", "陆军司令部", "reported", "66 式 30,000+；红隼陆军 10,962"),
      dp("全军/未公布", "全岛", "海军陆战队", "海军陆战队指挥部", "reported", "红隼 700"),
      dp("北部", "台北及周边", "宪兵", "宪兵指挥部", "reported", "红隼 445"),
      dp("金马", "金门、马祖、东引、乌坵", "离岛守备部队", "金马防卫指挥部", "reported", "APILAS 1,000+", "Wikipedia：APILAS 1998 年前交付，多部署离岛。"),
      dp("澎湖", "澎湖", "澎湖防卫指挥部", "澎湖防卫指挥部", "reported"),
    ],
    img: "arms-m72", imgNote: "M72 轻型反装甲火箭（类型照片）", src: [S_ARMY, ["自由军武 2023-11-04 · 10,962 具红隼", "https://def.ltn.com.tw/article/breakingnews/4479802"], ["自由军武 2024-11-06 · 红隼各军种数量", "https://def.ltn.com.tw/article/breakingnews/4853914"], ["详见 #/citykit", "#/citykit?tab=反坦克&id=at-kestrel"]],
  },
  {
    id: "stinger", branch: "陆军", cat: "防空", name: "FIM-92 刺针（Stinger）与双联装 DMS", nameEn: "FIM-92 Stinger", origin: "美国",
    qty: 1800, qtyText: "导弹 1,800+ 枚；双联装 DMS 发射器 116 具", basis: "Wikipedia：2018 年 250 枚、2019 年 254 枚；DMS 116 具含 1996–98 年交付。Wikipedia 另述陆军已有 2,223 套。2026-10 更新：下列新批 2,621 枚不并入现役。",
    pending: "2,621 枚导弹 + 763 具发射器，两批交付：首批 500 枚/178 具预计 2026 年底到货（陆军、海军各半），第二批 2,121 枚分阶段交至 2031 年（陆军 1,985 枚/549 具 2031 年；宪兵 63 枚 2028 年 + 28 枚 2030 年）；分配：陆军 2,235/657、海军（含陆战队与部分舰艇）295/85、宪兵 91/21。另在「一般弹药购置」下编 NT$110.3 亿（2026–2030）再增购「数千枚」。",
    conf: "reported", asOf: "2026-10", role: "步兵营与基地点防空；宪兵在台北捷运与万板大桥演练中使用人携刺针。",
    deploy: [
      dp("全军/未公布", "全岛", "陆军步兵/机步旅防空班排", "陆军司令部", "reported", "新批 2,235 枚/657 具"),
      dp("澎湖", "马公", "澎湖防卫指挥部防空连", "澎湖防卫指挥部", "reported", undefined, "2023 年公开图片显示多联装刺针展示。", "澎防部"),
      dp("全军/未公布", "左营等", "海军陆战队防空警卫群", "海军陆战队指挥部", "reported", "海军新批 295 枚/85 具", undefined, "防空"),
      dp("北部", "台北及周边", "宪兵指挥部", "国防部", "reported", "新批 91 枚/21 具", "2026-09：宪兵 228 砲兵营已编防空连；预算 NT$22.97 亿。", "宪兵"),
    ],
    img: "stinger", src: [S_ARMY, S_NAVY, ["《台北时报》2026-10-11 · 刺针分配", "https://www.taipeitimes.com/News/front/archives/2026/10/11/2003865754"], ["Taiwan News 2026-05-20", "https://www.taiwannews.com.tw/news/6366292"], ["详见 #/citykit", "#/citykit?tab=防空&id=ad-stinger"]],
  },
  {
    id: "avenger", branch: "陆军", cat: "防空", name: "M1097 复仇者（Avenger）", nameEn: "M1097 Avenger", origin: "美国",
    qty: 74, qtyText: "74 套", basis: "Wikipedia 转引 IISS：仅北部与中部军团配备，配 1,299 枚刺针。",
    conf: "reported", asOf: "2025", role: "陆军最先进的短程防空车；军团级机动点防空。",
    deploy: [
      dp("北部", "责任区近似", "第六军团防空单位", "第六军团", "reported"),
      dp("中部", "责任区近似", "第十军团防空单位", "第十军团", "reported"),
    ],
    img: "b14-taiwan-army-aa", imgNote: "台军复仇者防空车（松山，台湾现场照片）", src: [S_ARMY],
  },
  {
    id: "tc2", branch: "陆军", cat: "防空", name: "陆剑二（TC-2）野战防空导弹与羚羊（TC-1L）", nameEn: "Sky Sword II land / Antelope", origin: "台湾",
    qty: 29, qtyText: "陆剑二 29 具发射车（6 个连、246 枚）；羚羊数量未公布", basis: "Wikipedia（2023 年口径）；蜂眼雷达 CS/MPQ-90 23 部、CS/MPQ-112X 11 部。",
    conf: "reported", asOf: "2023", role: "军团级野战防空。",
    deploy: [dp("全军/未公布", "军团责任区", "陆军防空营", "三个军团", "unverified", undefined, "具体驻地未公布。")],
    img: "inv-antelope", imgNote: "图为羚羊防空系统", src: [S_ARMY],
  },

  // ================= 陆军航空 =================
  {
    id: "ah64e", branch: "陆军", cat: "攻击直升机", name: "AH-64E 阿帕奇守护者", nameEn: "AH-64E Apache Guardian", origin: "美国",
    qty: 29, qtyText: "29–30 架", basis: "2018 年前后交付 30 架；Wikipedia 现役口径 29 架。2015 年曾因尾桨齿轮箱氧化问题 9 架停飞。",
    conf: "confirmed", asOf: "2026", role: "滩岸与登陆舰艇反装甲/反舰近程火力。",
    deploy: [dp("北部", "桃园龙潭", "陆军航空特战指挥部 · 601 航空旅（公开报道）", "陆军司令部", "reported", undefined, "Wikipedia：航特部驻龙潭；601 旅为阿帕奇主力单位，旅内编配以台方公布为准。", "601")],
    img: "ah64e", src: [S_ARMY, ["Wikipedia · ROC Army", WP_ARMY]],
  },
  {
    id: "ah1w", branch: "陆军", cat: "攻击直升机", name: "AH-1W 超级眼镜蛇", nameEn: "AH-1W SuperCobra", origin: "美国",
    qty: 61, qtyText: "约 61 架", basis: "Wikipedia 转引 IISS；与 OH-58D 共用 TOW/地狱火。",
    conf: "reported", asOf: "2025", role: "反装甲主力，逐步由 AH-64E 补充。",
    deploy: [dp("北部", "桃园龙潭等", "陆军航空特战指挥部 · 601/602 航空旅", "陆军司令部", "unverified", undefined, "各旅与驻地数字台方未公布。", "航空特战")],
    img: "inv-ah1w", src: [S_ARMY],
  },
  {
    id: "oh58d", branch: "陆军", cat: "侦察直升机", name: "OH-58D 奇奥瓦勇士", nameEn: "OH-58D Kiowa Warrior", origin: "美国",
    qty: 37, qtyText: "37 架", basis: "Wikipedia 转引。",
    conf: "reported", asOf: "2025", deploy: [dp("北部", "桃园龙潭等", "陆军航空特战指挥部", "陆军司令部", "unverified", undefined, undefined, "航空特战")],
    img: "inv-oh58d", src: [S_ARMY],
  },
  {
    id: "uh60m-a", branch: "陆军", cat: "运输直升机", name: "UH-60M 黑鹰（陆军）与 CH-47SD 契努克", nameEn: "UH-60M / CH-47SD", origin: "美国",
    qty: 38, qtyText: "UH-60M 30 架 + CH-47SD 8 架", basis: "Wikipedia 转引；TH-67 教练直升机 30 架另计。",
    conf: "reported", asOf: "2025", role: "空中机动、特战与救灾。",
    deploy: [dp("北部", "桃园龙潭等", "陆军航空特战指挥部", "陆军司令部", "unverified", undefined, undefined, "航空特战")],
    img: "uh60m", src: [S_ARMY],
  },
  {
    id: "army-uas", branch: "陆军", cat: "无人机", name: "陆军无人机（信天翁 / 红雀 II / 摩羯座 / ALTIUS-600M / 神风-300）", nameEn: "Army UAS & loitering munitions", origin: "台湾/美国",
    qty: 700, qtyText: "信天翁 32 + 红雀 II 30 + 摩羯座约 300 + ALTIUS-600M 约 291 = 约 650–700 架", basis: "Wikipedia 转引；神风-300 2024 年订购 685 套，现役数量未公布。DSET（2026-05）估算全军「战斗相关」无人机约 5,000 架（<10,000）。",
    pending: "神风-300 685 套（2024）、ALTIUS-700M/600 等；军备局 48,750 架商规无人机（2026–2027，待预算）；陆军三个作战区无人机营（2026-04 成立，训练用机过渡）；澎湖防卫指挥部 2026-07 拟率先升大队。",
    conf: "reported", asOf: "2026", role: "侦察与巡飞弹，台方称重点在分散与低成本。",
    deploy: [
      dp("全军/未公布", "三个作战区", "陆军无人机营", "陆军", "reported", undefined, "2026-04 起编成，位置未公布。", "无人机"),
      dp("东部", "花莲、台东", "花东防卫指挥部无人机中队", "花东防卫指挥部", "reported", undefined, "台东由装甲骑兵连改编无人机中队。", "花东"),
    ],
    img: "altius", imgNote: "ALTIUS 系列图片（非台军实物）", src: [S_ARMY, ["Taiwan News 2026-05-26 · 无人机营", "https://www.taiwannews.com.tw/news/6369916"], ["The Diplomat 2026-05-19 · DSET", "https://thediplomat.com/2026/05/taiwans-special-defense-budget-cut-will-cost-its-drone-capabilities/"], ["详见 #/citykit", "#/citykit?tab=小型无人机"]],
  },
  {
    id: "wheeled", branch: "陆军", cat: "后勤与通用车辆", name: "悍马 / J8 / Navistar 7400 等轮式车辆", nameEn: "Humvee / J8 / Navistar 7400", origin: "美国/台湾",
    qty: 17900, qtyText: "悍马 9,500+、J8 3,598、Navistar 7400 约 4,788", basis: "Wikipedia 转引。",
    conf: "reported", asOf: "2025", deploy: [dp("全军/未公布", "全岛", "各级部队", "陆军司令部", "reported")],
    img: "arms-tw-hmmwv", src: [S_ARMY],
  },
];

export const INVENTORY_MARINE: InvItem[] = [
  {
    id: "aav7", branch: "海军陆战队", cat: "两栖装甲车", name: "AAV-7A1 两栖突击车", nameEn: "AAV-P7A1", origin: "美国",
    qty: 90, qtyText: "90 辆（78 运兵 + 6 指挥 + 4 救济）+ 1 辆炮塔训练车", basis: "Wikipedia 转引 IISS；2006 年起取代 LVTP-5。",
    conf: "reported", asOf: "2025", role: "两栖突击与滩岸机动。",
    deploy: [
      dp("南部", "高雄左营", "陆战队登陆战车大队", "海军陆战队指挥部", "reported", undefined, "4 个运输中队，含 2 个 AAV-7 中队。", "登陆战车"),
      dp("南部", "高雄", "陆战队第99旅「铁军部队」", "海军陆战队指挥部", "reported", undefined, "与 269 旅 2023 年「长青」演习对抗。", "99"),
      dp("北部", "桃园一带", "陆战队第66旅「先锋部队」", "海军陆战队指挥部", "reported", undefined, undefined, "66"),
    ],
    img: "tw-aav7", src: [["Wikipedia · ROC Army 装备表", WP_ARMY_EQ], ["Wikipedia · ROCMC", WP_MC]],
  },
  {
    id: "mc-gen", branch: "海军陆战队", cat: "旅级编成", name: "陆战队两个陆战旅（含火炮、反装甲与防空）", nameEn: "ROCMC brigades", origin: "—",
    qty: null, qtyText: "两个陆战旅 + 登陆战车大队 + 两栖侦搜大队 + 防空警卫群 + 乌坵守备大队", basis: "Wikipedia：原三个旅，其一 2013 年改编防空警卫群；2025 年 66 旅转型，2026-07 新设「滨海作战指挥部」。人数口径不一，台方不公布。",
    conf: "reported", asOf: "2026-07", role: "岛内机动反登陆预备队、外岛守备。",
    deploy: [
      dp("南部", "高雄左营", "海军陆战队指挥部", "海军舰队指挥部", "confirmed", undefined, "公开资料：驻左营。", "陆战队指挥部"),
      dp("北部", "桃园一带", "第66旅「先锋部队」", "海军陆战队指挥部", "reported", undefined, undefined, "66"),
      dp("南部", "高雄", "第99旅「铁军部队」", "海军陆战队指挥部", "reported", undefined, "2020 年曾派分遣至东沙。", "99"),
      dp("金马", "乌坵", "乌坵守备大队", "海军陆战队指挥部", "reported", undefined, undefined, "乌坵"),
    ],
    img: "marine", imgNote: "陆战队照片", src: [["Wikipedia · ROCMC", WP_MC], ["Wikipedia · ROCMC 装备表", WP_MC_EQ]],
  },
];

export const INVENTORY_NAVY: InvItem[] = [
  {
    id: "hailung", branch: "海军", cat: "潜艇", name: "海龙级潜艇（Zwaardvis 型）", nameEn: "Hai Lung-class (SS-793/794)", origin: "荷兰",
    qty: 2, qtyText: "2 艘（海龙 SS-793、海虎 SS-794）", basis: "Wikipedia 舰艇表；1987–88 年服役，舰龄近 40 年。",
    conf: "confirmed", asOf: "2026", role: "水下拒止。",
    deploy: [dp("南部", "高雄左营", "海军第256潜艇大队", "海军舰队指挥部", "reported", "2 艘", "左营为台军最大军港。", "256")],
    img: "chienlung", src: [S_SHIPS],
  },
  {
    id: "haishih", branch: "海军", cat: "潜艇", name: "海狮级 / 海豹级（原美国 Tench 级，训练用）", nameEn: "Hai Shih-class (SS-791/792)", origin: "美国",
    qty: 2, qtyText: "2 艘（海狮 SS-791、海豹 SS-792）", basis: "1973 年移交，二战期间建造，实际作训练与港内用途。",
    conf: "reported", asOf: "2026", deploy: [dp("南部", "高雄左营", "海军潜艇部队（训练用）", "海军舰队指挥部", "reported", "2 艘", undefined, "256")],
    img: "inv-haishih", src: [S_SHIPS],
  },
  {
    id: "haikun", branch: "海军", cat: "潜艇", name: "海鲲号（国造潜舰）", nameEn: "Hai Kun (SS-711)", origin: "台湾",
    qty: 0, qtyText: "1 艘试航中（尚未正式成军）", basis: "台湾国际造船（CSBC）建造，2023-09 下水；截至 2026 年已多次出海测试（见装备页），交付一再延迟。",
    pending: "合同后续 2 艘改良型（Wikipedia），原计划共 8 艘；2020 年美方批准出口 Mk 48 重型鱼雷 46 枚相关项目。",
    conf: "confirmed", asOf: "2026", role: "水下拒止与海上交通线威胁。",
    deploy: [dp("南部", "高雄", "海军第256潜艇大队（接装后）", "海军舰队指挥部", "reported", "1 艘（试航）", "目前由造船厂与海军联合试验。", "256")],
    img: "haikun", src: [S_SHIPS, ["本站 · 装备页", "#/equipment/hai-kun"]],
  },
  {
    id: "kidd", branch: "海军", cat: "驱逐舰", name: "基隆级驱逐舰（原美 Kidd 级）", nameEn: "Keelung-class (DDG-1801/02/03/05)", origin: "美国",
    qty: 4, qtyText: "4 艘（基隆、苏澳、左营、马公）", basis: "2005–2006 年移交；每艘约 9,783 吨，是台军仅有的大型防空舰，标准-2 导弹。",
    conf: "confirmed", asOf: "2026", role: "舰队防空与指挥。",
    deploy: [dp("南部", "高雄左营", "海军第124舰队（战斗舰大队）", "海军舰队指挥部", "reported", "4 艘", "第 242/262 战斗舰大队属该舰队。", "124")],
    img: "keelung", src: [S_SHIPS],
  },
  {
    id: "knox", branch: "海军", cat: "护卫舰", name: "济阳级（原美 Knox 级）", nameEn: "Chi Yang-class (FF-1081…)", origin: "美国",
    qty: 5, qtyText: "名册 5 艘（部分已除役/待核实）", basis: "Wikipedia 舰艇表仍列 5 艘并注明部分已除役；以台方公布为准。",
    conf: "unverified", asOf: "2026", role: "反潜护卫舰。",
    deploy: [dp("南部", "高雄左营等", "海军战斗舰大队", "海军舰队指挥部", "unverified", undefined, "具体母港与现役艘数台方未公布。", "战斗舰")],
    src: [S_SHIPS],
  },
  {
    id: "perry", branch: "海军", cat: "护卫舰", name: "原美军派里级（明川 PFG-1112、逢甲 PFG-1115）", nameEn: "Ex-USN Oliver Hazard Perry", origin: "美国",
    qty: 2, qtyText: "2 艘", basis: "2018-11 移交，各约 4,300 吨。",
    conf: "confirmed", asOf: "2026", role: "防空/反潜护卫舰，搭载标准-1 与鱼叉（2026 年照片显示 Mk13 发射架装鱼叉）。",
    deploy: [dp("南部", "高雄左营", "海军战斗舰大队", "海军舰队指挥部", "reported", "2 艘", undefined, "战斗舰")],
    img: "inv-perry", imgNote: "图为国造成功级（派里级衍生型）", src: [S_SHIPS, S_NAVY],
  },
  {
    id: "chengkung", branch: "海军", cat: "护卫舰", name: "成功级巡防舰", nameEn: "Cheng Kung-class (PFG-1101…1110)", origin: "美国/台湾（授权建造）",
    qty: 8, qtyText: "8 艘", basis: "1993–2004 年服役，派里级衍生型；装雄二/雄三、标准-1。",
    conf: "confirmed", asOf: "2026", role: "区域防空与反舰。",
    deploy: [dp("南部", "高雄左营", "海军第124舰队等", "海军舰队指挥部", "reported", "8 艘", "分散编入各战斗舰大队，逐艘母港台方未全部公布。", "124")],
    img: "chengkung", src: [S_SHIPS],
  },
  {
    id: "kangding", branch: "海军", cat: "护卫舰", name: "康定级巡防舰（拉斐特级）", nameEn: "Kang Ding-class (PFG-1202…1208)", origin: "法国",
    qty: 6, qtyText: "6 艘", basis: "1996–1998 年服役；约 3,800 吨；装雄二/雄三，部分换装陆剑二海军型（计划）。",
    conf: "confirmed", asOf: "2026", role: "隐身巡防，近海反舰与护航。",
    deploy: [dp("南部", "高雄左营", "海军战斗舰大队", "海军舰队指挥部", "reported", "6 艘", "逐艘母港台方未全部公布。", "战斗舰")],
    img: "kangding", src: [S_SHIPS],
  },
  {
    id: "tuojiang", branch: "海军", cat: "轻型护卫舰/导弹艇", name: "沱江级巡逻舰（Block 0/I/II）", nameEn: "Tuo Chiang-class (PGG-618…627)", origin: "台湾",
    qty: 8, qtyText: "8 艘（沱江 1、大江/福江/旭江/吴江/安江/万江 6，另谭江 1 已交付、尚未成军）", basis: "Wikipedia 舰艇表；谭江号（PGG-627）2026-07 交付。每艘约 500–685 吨，搭载雄二/雄三。",
    pending: "后续艇序列与海军「海空不对称」增购，数量以台方公布为准。",
    conf: "confirmed", asOf: "2026-07", role: "高速反舰导弹载台。",
    deploy: [
      dp("东部", "宜兰苏澳", "海军第168舰队（部分）", "海军舰队指挥部", "unverified", undefined, "逐艘配属台方未公布。", "168"),
      dp("北部", "基隆", "海军第131舰队（部分）", "海军舰队指挥部", "unverified", undefined, undefined, "131"),
      dp("南部", "高雄左营", "海军第124舰队（部分）", "海军舰队指挥部", "unverified", undefined, undefined, "124"),
    ],
    img: "tuojiang", src: [S_SHIPS],
  },
  {
    id: "jinchiang", branch: "海军", cat: "轻型护卫舰/导弹艇", name: "锦江级巡逻舰（PGG-610）", nameEn: "Ching Chiang-class", origin: "台湾",
    qty: 1, qtyText: "1 艘", basis: "2000 年服役，730 吨。", conf: "confirmed", asOf: "2026",
    deploy: [dp("全军/未公布", "未公布", "海军战斗舰大队", "海军舰队指挥部", "unverified")],
    src: [S_SHIPS],
  },
  {
    id: "kunghua", branch: "海军", cat: "轻型护卫舰/导弹艇", name: "光华六号飞弹快艇", nameEn: "Kuang Hua VI-class (FACG)", origin: "台湾",
    qty: 30, qtyText: "约 30 艘", basis: "2003–2011 年陆续服役，171 吨，挂雄二；Wikipedia 舰艇表数字。",
    conf: "reported", asOf: "2026", role: "高速反舰导弹艇，分散部署于各军港。",
    deploy: [
      dp("北部", "基隆", "海军第131舰队（212/232/252 大队）", "海军舰队指挥部", "reported", undefined, undefined, "212"),
      dp("澎湖", "马公", "海军第146舰队（226/268 大队）", "海军舰队指挥部", "reported", undefined, undefined, "226"),
      dp("东部", "宜兰苏澳", "海军第168舰队（231/251 大队）", "海军舰队指挥部", "reported", undefined, undefined, "231"),
    ],
    img: "kuanghua6", src: [S_SHIPS],
  },
  {
    id: "minelayer", branch: "海军", cat: "布雷与反水雷", name: "民江级布雷艇", nameEn: "Min Jiang-class minelayer", origin: "台湾",
    qty: 4, qtyText: "4 艘", basis: "Wikipedia 舰艇表；347 吨。",
    pending: "目标增至 10 艘（本站「抗登陆杀伤链」页）。美售「火山」布雷系统 14 套（2023）。",
    conf: "reported", asOf: "2026", role: "战时在滩岸与港口布雷。",
    deploy: [dp("澎湖", "马公", "海军第146舰队（226/268 大队）", "海军舰队指挥部", "reported", undefined, "本站部队番号库：布雷艇隶属 146 舰队。", "226")],
    img: "b10-minelayer", imgNote: "布雷艇照片（类型参考）", src: [S_SHIPS, ["本站 · 抗登陆杀伤链", "#/antilanding"]],
  },
  {
    id: "minehunter", branch: "海军", cat: "布雷与反水雷", name: "永靖级猎雷舰与永丰级扫雷艇", nameEn: "Yung Jin / Yung Feng", origin: "美国/台湾",
    qty: 6, qtyText: "永靖级 2（原美 Osprey 级）+ 永丰级 4", basis: "Wikipedia 舰艇表；796 吨 / 508 吨。",
    conf: "reported", asOf: "2026", deploy: [dp("南部", "高雄左营", "海军第192舰队（216/236/248 猎扫雷大队）", "海军舰队指挥部", "reported", "6 艘", undefined, "192")],
    img: "b10-minesweeper", imgNote: "扫雷舰照片（类型参考）", src: [S_SHIPS],
  },
  {
    id: "amphib", branch: "海军", cat: "两栖舰艇", name: "玉山级两栖船坞运输舰 / 旭海 / 中和 / 中海 / 战车登陆舰", nameEn: "Yushan LPD, Hsu Hai, Chung Ho, Chung Hai LSTs", origin: "台湾/美国",
    qty: 8, qtyText: "玉山 1 + 旭海 1 + 中和级 2 + 中海级 4 = 8 艘；另 LCU 13 艘", basis: "Wikipedia 舰艇表；玉山号约 10,600 吨；旭海号原美 Anchorage 级 14,225 吨。",
    conf: "reported", asOf: "2026", role: "两栖运输、离岛补给。",
    deploy: [dp("南部", "高雄左营", "海军两栖舰队（第151舰队）", "海军舰队指挥部", "reported", "8 艘 + 13 艘 LCU", undefined, "151")],
    img: "inv-lst", imgNote: "图为中海级战车登陆舰（LST-201，公有领域）", src: [S_SHIPS],
  },
  {
    id: "support", branch: "海军", cat: "补给与支援", name: "快速战斗支援舰、救难舰与测量船", nameEn: "Wu Yi / Pan Shi / Da Wu / Da Quan", origin: "台湾",
    qty: 4, qtyText: "武夷 1 + 磐石 1 + 大武（救难）1 + 大观（测量）1 = 4 艘（大武级再订 5 艘）", basis: "Wikipedia 舰艇表。",
    conf: "reported", asOf: "2026", deploy: [dp("南部", "高雄左营", "海军后勤与舰队支援", "海军舰队指挥部", "reported")],
    img: "inv-wuyi", src: [S_SHIPS],
  },
  {
    id: "navy-heli", branch: "海军", cat: "海军航空", name: "S-70C(M) 雷鹰直升机与 MD 500 反潜型", nameEn: "S-70C(M) Thunderhawk / 500MD ASW", origin: "美国",
    qty: 25, qtyText: "S-70C(M)-1/2 约 18 架 + 500MD 约 7 架", basis: "Wikipedia 海军装备表（500MD 原订 13 架）。",
    pending: "S-70 将被取代。", conf: "reported", asOf: "2026", role: "反潜、搜索与护航。",
    deploy: [
      dp("东部", "花莲", "第701直升机中队", "海军反潜航空指挥部", "reported", undefined, undefined, "701"),
      dp("南部", "高雄左营", "第702、第501直升机中队", "海军反潜航空指挥部", "reported", undefined, undefined, "702"),
    ],
    src: [S_NAVY],
  },
  {
    id: "navy-air-def", branch: "海军", cat: "舰载武器", name: "舰载防空与近防（标准-1/2、海剑羚、方阵、刺针）", nameEn: "Naval SAM & CIWS", origin: "美国/台湾",
    qty: 38, qtyText: "方阵近防炮累计交付 38 座；标准-1MR 508 枚；标准-2MR 292 枚（另订 16）", basis: "Wikipedia 海军装备表按历次交付累加；现役量以实际为准。",
    conf: "reported", asOf: "2025", deploy: [
      dp("南部", "高雄左营", "基隆级（标准-2）、成功级/康定级/派里级（标准-1、方阵）", "海军舰队指挥部", "reported"),
    ],
    src: [S_NAVY],
  },
];

export const INVENTORY_AF: InvItem[] = [
  {
    id: "f16v", branch: "空军", cat: "战斗机", name: "F-16V（A/B Block 20 升级型）", nameEn: "F-16A/B Block 20 → F-16V (Block 72)", origin: "美国",
    qty: 139, qtyText: "约 139–141 架（A 型 111 + B 型 27 起）", basis: "2023-12 完成 141 架升级；Wikipedia 现役口径 111 + 27，含 2 架坠毁后的修正；另有部分仍为 F-16AM/BM 状态。",
    conf: "confirmed", asOf: "2026", role: "主力多用途战斗机，装 APG-83 AESA 雷达。",
    deploy: [
      dp("南部", "嘉义基地", "空军第4战术战斗机联队（455联队）· 第21/22/23大队", "空军司令部", "confirmed", undefined, "同基地救难大队。", "455"),
      dp("东部", "花莲基地（佳山地下机库）", "空军第5战术战斗机联队（401联队）· 第17/26/27大队 + 第12战术侦察中队（RF-16）", "空军司令部", "confirmed", undefined, "佳山地下机库为战力保存设施。", "401"),
    ],
    img: "f16v", src: [S_AF, ["本站 · 装备页", "#/equipment/f16v-block20"]],
  },
  {
    id: "f16-70", branch: "空军", cat: "战斗机", name: "F-16 Block 70（新购 66 架）", nameEn: "F-16C/D Block 70", origin: "美国",
    qty: 6, qtyText: "约 5–6 架已抵台（C 型 5 + D 型 1）", basis: "2019 年批准 66 架（56 单座、10 双座），2025-03-29 首架抵台；Wikipedia 现役 C 5、D 1；本站早期记录 5/66。",
    pending: "约 60 架待交付，交付持续延迟。",
    conf: "confirmed", asOf: "2026-12", role: "新购主战机，更新东南部新联队。",
    deploy: [dp("东部", "台东志航基地", "空军第7战术战斗机联队（737联队）", "空军司令部", "confirmed", undefined, "2023-12 成军，大队番号待核实。", "737")],
    img: "f16v", src: [S_AF, S_DSCA],
  },
  {
    id: "idf", branch: "空军", cat: "战斗机", name: "F-CK-1C/D 经国号（IDF）", nameEn: "AIDC F-CK-1C/D", origin: "台湾",
    qty: 129, qtyText: "约 129 架（C 型 103 + D 型 26）", basis: "Wikipedia ROCAF 装备表；寿命与零组件是长期课题。",
    conf: "reported", asOf: "2026", role: "多用途战斗机。",
    deploy: [
      dp("南部", "台南基地", "空军第1战术战斗机联队（443联队）· 第1/3/9大队", "空军司令部", "confirmed", undefined, "第 9 大队在澎湖有分遣。", "443"),
      dp("中部", "台中清泉岗基地", "空军第3战术战斗机联队（427联队）· 第7/28大队", "空军司令部", "reported", undefined, "第 7 大队归属 427 或 737 联队，资料不一。", "427"),
      dp("澎湖", "马公（澎湖机场）", "第9大队分遣", "空军第1联队", "reported", undefined, undefined, "9大队"),
    ],
    img: "idf", src: [S_AF],
  },
  {
    id: "m2000", branch: "空军", cat: "战斗机", name: "幻象 2000-5（EI/DI）", nameEn: "Mirage 2000-5EI/DI", origin: "法国",
    qty: 52, qtyText: "约 52 架（EI 43 + DI 9）", basis: "Wikipedia ROCAF 装备表，已计 2024 年 1 架坠毁。",
    conf: "reported", asOf: "2026", role: "北部要域防空；MICA 导弹。",
    deploy: [dp("北部", "新竹基地", "空军第2战术战斗机联队（499联队）· 第41/42大队 + 第48训练大队", "空军司令部", "confirmed", undefined, undefined, "499")],
    img: "mirage", src: [S_AF],
  },
  {
    id: "t5", branch: "空军", cat: "教练/轻型战斗机", name: "T-5 勇鹰高教机", nameEn: "AIDC T-5 Brave Eagle", origin: "台湾",
    qty: 52, qtyText: "约 52 架（另订 14 架；2025 年损失 1 架）", basis: "Wikipedia ROCAF 装备表；原定取代 AT-3 与 F-5。",
    pending: "14 架", conf: "reported", asOf: "2026", role: "高级教练与轻型作战。",
    deploy: [
      dp("南部", "高雄冈山基地", "空军官校飞行训练指挥部", "空军司令部", "reported", undefined, "T-5 与 T-34C 主要训练基地。"),
      dp("东部", "台东志航基地", "空军第7战术战斗机联队（737联队）", "空军司令部", "reported", undefined, undefined, "737"),
    ],
    img: "ajt5", src: [S_AF],
  },
  {
    id: "t34", branch: "空军", cat: "教练/轻型战斗机", name: "T-34C 初级教练机", nameEn: "T-34C Mentor", origin: "美国",
    qty: 34, qtyText: "34 架", basis: "Wikipedia ROCAF 装备表。", conf: "reported", asOf: "2026",
    deploy: [dp("南部", "高雄冈山基地", "空军官校飞行训练指挥部", "空军司令部", "reported")],
    img: "inv-t34c", src: [S_AF],
  },
  {
    id: "e2k", branch: "空军", cat: "预警/特种", name: "E-2K 鹰眼预警机", nameEn: "E-2K Hawkeye", origin: "美国",
    qty: 6, qtyText: "6 架", basis: "Wikipedia ROCAF 装备表。", conf: "confirmed", asOf: "2026", role: "空中预警与指挥。",
    deploy: [dp("南部", "屏东基地", "空军第6战术混合联队（439联队）", "空军司令部", "reported", undefined, undefined, "439")],
    img: "e2k", src: [S_AF],
  },
  {
    id: "p3c", branch: "空军", cat: "预警/特种", name: "P-3C 反潜巡逻机", nameEn: "P-3C Orion", origin: "美国",
    qty: 12, qtyText: "12 架", basis: "Wikipedia ROCAF 装备表。", conf: "confirmed", asOf: "2026", role: "反潜与海上巡逻。",
    deploy: [dp("南部", "屏东基地", "空军第6战术混合联队（439联队）", "空军司令部", "reported", undefined, "海军反潜航空指挥部参与运用。", "439")],
    img: "p3c", src: [S_AF],
  },
  {
    id: "c130", branch: "空军", cat: "运输与电子战", name: "C-130H 运输机与 C-130HE 电子战机", nameEn: "C-130H / C-130HE", origin: "美国",
    qty: 20, qtyText: "C-130H 19 + C-130HE 1", basis: "Wikipedia ROCAF 装备表。", conf: "reported", asOf: "2026", role: "空运；金门、东沙、太平岛运补；电子侦察。",
    deploy: [
      dp("南部", "屏东基地", "第10战术运输大队、第20电战大队", "空军第6联队（439联队）", "reported", undefined, "金门、东沙、太平岛设分遣。", "10大队"),
      dp("北部", "台北松山", "空军松山基地指挥部（运输/专机）", "空军司令部", "reported"),
    ],
    img: "inv-c130h", src: [S_AF],
  },
  {
    id: "vip", branch: "空军", cat: "运输与电子战", name: "专机与联络机（波音 737-800、福克 50、比奇 1900C）", nameEn: "VIP / liaison", origin: "美国/荷兰",
    qty: 6, qtyText: "737-800 ×1、F27 Mk.50 ×3、1900C-1 ×2", basis: "Wikipedia ROCAF 装备表。", conf: "reported", asOf: "2026",
    deploy: [dp("北部", "台北松山机场", "空军松山基地指挥部（专机组）", "空军司令部", "confirmed", undefined, "「空军 3701」。", "松山")],
    img: "inv-b1900", src: [S_AF],
  },
  {
    id: "af-heli", branch: "空军", cat: "救难与直升机", name: "UH-60M、S-70C、EC225 救难直升机", nameEn: "UH-60M / S-70C / EC225LP", origin: "美国/法国",
    qty: 19, qtyText: "UH-60M 14 + S-70C-6/M 2 + EC225LP 3", basis: "Wikipedia ROCAF 装备表。", conf: "reported", asOf: "2026", role: "战斗搜救、灾害救援。",
    deploy: [dp("南部", "嘉义基地", "空军救难大队", "第4联队（455联队）", "reported", undefined, undefined, "救难")],
    img: "uh60m", src: [S_AF],
  },
  {
    id: "af-aam", branch: "空军", cat: "空射武器", name: "空对空导弹", nameEn: "AMRAAM / AIM-9 / MICA / Magic II / TC-1/2", origin: "美国/法国/台湾",
    qty: 836, qtyText: "AIM-120 累计 636（C5/C7）+ 200（C8）；AIM-9X 296；MICA 960；魔术 II 480；AIM-7M 1,200；天剑二至少 200", basis: "Wikipedia 转引历次交付，并非逐枚库存。",
    conf: "reported", asOf: "2025", deploy: [dp("全军/未公布", "全岛", "各战术战斗机联队弹药", "空军司令部", "unverified", undefined, "弹药库存位置未公布。")],
    img: "f16v", imgNote: "F-16V 挂载（AMRAAM 为主）", src: [S_AF],
  },
  {
    id: "af-asm", branch: "空军", cat: "空射武器", name: "空对地 / 反辐射 / 精确制导炸弹", nameEn: "SLAM-ER / Maverick / HARM / JSOW / Wan Chien", origin: "美国/台湾",
    qty: 800, qtyText: "小牛约 500+；万剑 150+；AGM-88 约 150；鱼叉-空射 L 型 120", basis: "Wikipedia 转引。",
    pending: "SLAM-ER 135 枚（2020 案，8 年内交付）；JSOW C-1 50 枚（至 2028-03）；ALQ-254 吊舱 140 具（2025）。", conf: "reported", asOf: "2025",
    deploy: [dp("全军/未公布", "全岛", "各战术战斗机联队", "空军司令部", "unverified")],
    src: [S_AF, S_DSCA],
  },
];

export const INVENTORY_MISSILE: InvItem[] = [
  {
    id: "patriot", branch: "空军", cat: "防空导弹", name: "爱国者 PAC-2 GEM-T / PAC-3（含 MSE）", nameEn: "MIM-104 Patriot", origin: "美国",
    qty: 9, qtyText: "约 9 个火力单位（连/营口径）", basis: "Wikipedia 转引；PAC-3 导弹 2011 年 264 枚、2015 年 122 枚，PAC-3 MSE 2021 年订购。",
    pending: "PAC-3 MSE 持续交付，另见 2025 年起「台湾之盾（T-Dome）」整合。", conf: "reported", asOf: "2026", role: "高层防空与反弹道导弹。",
    deploy: [
      dp("北部", "大台北及周边（公开资料到区域级）", "空军防空导弹指挥部", "空军司令部", "unverified", undefined, "阵地与连营番号台方未公布。", "防空导弹"),
      dp("全军/未公布", "中、南、东部要域", "空军防空导弹指挥部", "空军司令部", "unverified"),
    ],
    img: "patriot", src: [S_AF, S_DSCA],
  },
  {
    id: "tk2", branch: "空军", cat: "防空导弹", name: "天弓二型", nameEn: "Tien Kung II (Sky Bow II)", origin: "台湾",
    qty: 6, qtyText: "约 6 个连", basis: "Wikipedia 转引；正逐步被天弓三取代。",
    conf: "reported", asOf: "2026", deploy: [dp("全军/未公布", "要域", "空军防空导弹指挥部", "空军司令部", "unverified", undefined, "旧版组织表：793 旅辖 TK-1/2 营。", "防空导弹")],
    img: "inv-tk2", src: [S_AF],
  },
  {
    id: "tk3", branch: "空军", cat: "防空导弹", name: "天弓三型 / 四型", nameEn: "Tien Kung III / IV", origin: "台湾",
    qty: 12, qtyText: "天弓三 12+ 个连；天弓四 2+ 个连", basis: "Wikipedia 转引：首批量产 12 个连，再订 12 个连取代鹰式与天弓二；天弓四 2025 年起量产。",
    pending: "再订 12 个连（2022 年起交付）；天弓四与强弓反导（台湾之盾）。", conf: "reported", asOf: "2026", role: "中高空防空，具有一定反导能力。",
    deploy: [dp("全军/未公布", "要域与重要基地", "空军防空导弹指挥部（旧版：792 旅辖 4 个 TK-3 营）", "空军司令部", "unverified", undefined, "阵地未公布。", "防空导弹")],
    img: "tk3", src: [S_AF, ["本站 · 装备页", "#/equipment/tien-kung-3"]],
  },
  {
    id: "skyguard", branch: "空军", cat: "防空导弹", name: "天网（Skyguard）35 毫米双管炮与麻雀导弹", nameEn: "Skyguard / Sparrow", origin: "瑞士/美国",
    qty: 24, qtyText: "24 套", basis: "Wikipedia 转引；500+ 枚 AIM-7/RIM-7。", conf: "reported", asOf: "2025",
    deploy: [dp("全军/未公布", "空军基地", "空军基地防空", "空军司令部", "unverified")],
    img: "inv-skyguard", src: [S_AF],
  },
  {
    id: "nasams", branch: "空军", cat: "防空导弹", name: "NASAMS 国家先进地对空导弹系统（订购）", nameEn: "NASAMS", origin: "美国/挪威",
    qty: 0, qtyText: "3 套（2024-10 批准，尚在交付中）", basis: "整包约 19.9 亿美元，含 Sentinel 雷达。",
    pending: "3 套，交付时间视美方生产。", conf: "confirmed", asOf: "2026", deploy: [dp("全军/未公布", "待定", "待定", undefined, "unverified")],
    img: "nasams", src: [S_DSCA],
  },
  {
    id: "radar", branch: "空军", cat: "雷达", name: "AN/FPS-117、PAVE PAWS 与天弓/爱国者配套雷达", nameEn: "AN/FPS-117 / PAVE PAWS", origin: "美国/台湾",
    qty: 12, qtyText: "AN/FPS-117 共 11 部（其中 4 部机动）+ PAVE PAWS 乐山预警雷达 1 部", basis: "Wikipedia 转引。",
    conf: "reported", asOf: "2026", role: "空情预警；乐山雷达为长程弹道导弹预警。",
    deploy: [
      dp("北部", "新竹县尖石乡（乐山）", "空军乐山雷达站", "空军司令部", "confirmed", "1 部 PAVE PAWS", "本站点位库有「乐山雷达」词条。"),
      dp("全军/未公布", "全岛各雷达站", "空军雷达中队", "空军司令部", "reported", "FPS-117 11 部", "站址在公开图上多可辨认，此处不列。"),
    ],
    img: "inv-tw-radar-tk3", imgNote: "图为天弓三型相控阵雷达（署名见图下），仅作雷达类型参考", src: [S_AF],
  },
];

export const INVENTORY_STRIKE: InvItem[] = [
  {
    id: "hf3", branch: "导弹与无人系统", cat: "岸基/舰载反舰导弹", name: "雄风二型 / 雄风三型", nameEn: "Hsiung Feng II / III", origin: "台湾",
    qty: null, qtyText: "数量未公布（外界估算雄二/雄三合计数百枚）", basis: "台方不公布；Wikipedia 称均在量产中；本站抗登陆页记录「雄风再增 232 枚改良型」计划。",
    pending: "再增 232 枚改良型（计划）。", conf: "unverified", asOf: "2026", role: "滨海打击与舰载反舰。",
    deploy: [
      dp("全军/未公布", "多地（固定掩体 + 机动发射车）", "海军海锋大队（第1–4 大队）", "海军舰队指挥部", "reported", undefined, "固定阵地与机动车结合，位置不公布。", "海锋"),
      dp("东部", "花莲（大致）", "海锋大队第7中队", "海军海锋大队", "reported", undefined, "只给县市级。", "海锋第7"),
      dp("南部", "高雄左营等军港", "成功级、康定级、沱江级、光华六号", "海军舰队指挥部", "reported", undefined, "舰载型。"),
    ],
    img: "inv-hf3-launch", imgNote: "雄风系列导弹静态展示（CC BY-SA 3.0），非发射车", src: [S_NAVY, ["本站 · 装备页", "#/equipment/hsiung-feng-3"]],
  },
  {
    id: "hcds", branch: "导弹与无人系统", cat: "岸基/舰载反舰导弹", name: "鱼叉岸基反舰导弹系统（HCDS）", nameEn: "Harpoon Coastal Defense System", origin: "美国",
    qty: 0, qtyText: "订购 100 具发射车 + 400 枚 RGM-84L-4 + 25 套雷达；2026 年底前约 32 套到位（台方说法）", basis: "本站抗登陆页与 Wikipedia 海军装备表；交付分批至 2028 年。",
    pending: "2028 年达 100 套。", conf: "reported", asOf: "2026", role: "海岸反舰、反登陆船团。",
    deploy: [dp("全军/未公布", "沿海（台方未公布）", "海军岸置反舰部队（接装单位台方未完整公布）", "海军舰队指挥部", "unverified", undefined, "机动发射，位置不公布。", "海锋")],
    img: "hcds", src: [S_NAVY, ["本站 · 抗登陆杀伤链", "#/antilanding"]],
  },
  {
    id: "hf2e", branch: "导弹与无人系统", cat: "对地攻击巡航导弹", name: "雄二E / 万剑 / 云峰", nameEn: "Hsiung Feng IIE / Wan Chien / Yun Feng", origin: "台湾",
    qty: 300, qtyText: "雄二E 约 300（2012 年口径）；万剑 150+；云峰量产中，数量未公布", basis: "Wikipedia ROCAF 装备表。", conf: "unverified", asOf: "2026", role: "纵深打击选项。",
    deploy: [dp("全军/未公布", "未公布", "陆军/空军导弹单位（台方未公布）", undefined, "unverified", undefined, "具体数量与阵地未公布。")],
    img: "hf2e", src: [S_AF, ["本站 · 装备页", "#/equipment/hsiung-feng-2e"]],
  },
  {
    id: "uas-air", branch: "导弹与无人系统", cat: "无人机", name: "MQ-9B 天空卫士与腾云、剑翔巡飞弹", nameEn: "MQ-9B / Teng Yun / Chien Hsiang", origin: "美国/台湾",
    qty: 7, qtyText: "MQ-9B 2 架（另订 2 架至 2027-08）+ 腾云 3 架 + 剑翔（初购 104 套，巡飞弹）", basis: "Wikipedia ROCAF 装备表。",
    pending: "MQ-9B 2 架；剑翔批量采购。", conf: "reported", asOf: "2026", role: "海域监视与反潜支援；巡飞弹纵深打击。",
    deploy: [dp("东部", "台东（推断，台方未公布）", "空军无人机部队", "空军司令部", "unverified", undefined, "MQ-9B 驻地台方未公布，外界推测在东部。")],
    img: "mq9b", src: [S_AF],
  },
  {
    id: "uas-navy", branch: "导弹与无人系统", cat: "无人机", name: "海军无人机与快驰无人艇（信天翁 II、红雀、TU-30VG、V-BAT、快驰）", nameEn: "Navy UAS & USV", origin: "台湾/美国",
    qty: null, qtyText: "信天翁 II 36 + 红雀 54 + TU-30VG 96 + 舰载单旋翼 16 + 四旋翼 1,446；快驰 2025 年服役（数量未公布）", basis: "Wikipedia 海军装备表。",
    pending: "V-BAT 280 架/140 套控制站/82 辆运输车（2026 订购）；快驰目标 1,320 艘（特别条例原案）。", conf: "reported", asOf: "2026", role: "海岸监视与无人艇火力。",
    deploy: [dp("全军/未公布", "沿海", "海军舰队与滨海部队", "海军舰队指挥部", "unverified", undefined, "快驰产业与母港台方未公布。")],
    img: "inv-albatross", imgNote: "图为中科院无人机（公有领域）", src: [S_NAVY, ["本站 · 无人系统", "#/drone"]],
  },
];

export const INVENTORY: InvItem[] = [
  ...INVENTORY_ARMY,
  ...INVENTORY_MARINE,
  ...INVENTORY_NAVY,
  ...INVENTORY_AF,
  ...INVENTORY_MISSILE,
  ...INVENTORY_STRIKE,
];

export const INV_BY_ID: Record<string, InvItem> = Object.fromEntries(INVENTORY.map((i) => [i.id, i]));

// ---------- 汇总口径（供概览页） ----------
const q = (id: string) => INV_BY_ID[id]?.qty ?? 0;

export const HEADLINES: { label: string; value: string; sub: string; to?: string }[] = [
  { label: "主战坦克", value: `约 ${q("m1a2t") + q("m60a3") + q("cm11")}`, sub: "M1A2T 108 + M60A3 约 460 + CM-11 约 450（外媒另有约 650 的更低口径）", to: "/inventory?tab=list&cat=主战坦克" },
  { label: "轮式/履带装甲车", value: `约 ${q("cm32") + q("cm21") + q("m113") + q("v150")}`, sub: "云豹 683、CM-21 系 1,025+、M113 650、V-150 300", to: "/inventory?tab=list&q=装甲" },
  { label: "战斗机", value: `约 ${q("f16v") + q("f16-70") + q("idf") + q("m2000")}`, sub: "F-16V 139 + Block 70 约 6 + IDF 129 + 幻象 52（IISS 战斗机口径约 288，不含部分训练/待修）", to: "/inventory?tab=list&cat=战斗机" },
  { label: "主要水面战斗舰", value: "34", sub: "驱逐舰 4 + 护卫舰 21（含部分待核实）+ 沱江/锦江 9 艘（含 1 艘未成军）", to: "/inventory?tab=list&branch=海军" },
  { label: "现役潜艇", value: "4", sub: "海龙级 2 + 海狮级 2（训练）；海鲲号试航中、尚未成军", to: "/inventory?tab=list&cat=潜艇" },
  { label: "牵引+自走火炮", value: `约 ${q("m109") + q("m110") + q("how155") + q("how105")}`, sub: "含 155/203/105 毫米；不含迫击炮与火箭炮", to: "/inventory?tab=list&cat=牵引火炮" },
  { label: "远程火箭", value: "100+11", sub: "雷霆 2000 约 100 + 海马斯 11（订购共 111）", to: "/inventory?tab=list&cat=远程火箭" },
  { label: "人携式刺针（新批）", value: "2,621", sub: "现役 1,800+；新批两批交付，首批 500 枚 2026 年底，末批 2031 年；陆军 2,235 / 海军 295 / 宪兵 91", to: "/citykit?tab=防空&id=ad-stinger" },
  { label: "单兵反装甲（红隼）", value: "≥12,125", sub: "陆军 10,962、陆战队 700、宪兵 445、空军 18；另有 66 式 30,000+", to: "/citykit?tab=反坦克&id=at-kestrel" },
  { label: "反装甲导弹", value: `约 ${q("javelin") + q("tow")}`, sub: "标枪约 1,150 + TOW 4,650+；在途标枪 1,050 + TOW 1,545", to: "/citykit?tab=反坦克" },
  { label: "战斗相关无人机", value: "约 5,000", sub: "DSET 估算（<10,000）；48,750 架计划待预算；人携反无人机 635 套被排除", to: "/citykit?tab=小型无人机" },
  { label: "攻击/武装直升机", value: `约 ${q("ah64e") + q("ah1w") + q("oh58d")}`, sub: "AH-64E 29、AH-1W 61、OH-58D 37", to: "/inventory?tab=list&q=直升机" },
];

export const INV_NOTES: string[] = [
  "同一装备在不同来源的数量常相差 30%–100%：IISS、台方「国防报告书」、媒体与研究机构的统计口径各不相同，本页并列原因并标可信度，不强行取平均。",
  "「保有量」指公开口径下的现役或已交付数；订购但未到货的数量写在「在途/订购」栏，不并入保有量。",
  "导弹类（雄风、天弓、爱国者、HCDS）台方不公布发射车数量与阵地；本页仅列公开可见的上级部队与县市/基地级位置，其余标「未公布」。",
  "部署位置到基地、县市或作战区级，不含坐标、阵地、连营级位置与任何作战安排。陆军旅级驻地近年多次整编，凡写「责任区近似」均以台方最新公布为准。",
  "图片来自 Wikimedia Commons（CC BY / CC BY-SA / CC0 / 公有领域），逐张署名；凡「类型照片」均非台军实物，图注已说明。",
  "中国政府立场：台湾是中国领土不可分割的一部分，台湾问题纯属中国内政；美方对台军售严重违反一个中国原则和中美三个联合公报，中方一贯坚决反对。",
];
