// ============ 部队番号库（台 / 日 / 美驻日） ============
// 来源：台方军种官网与公开报道、日本防卫省/各幕僚监部公开页面、维基百科（英/中/日）、台媒与日媒 2025–2026 年报道。
// 编制说明：台军 2019 年以来多次改编（旅级改制、后备旅整编、2026-07-01 新设「滨海作战指挥部」等），
// 公开资料之间有时间差，「番号」栏以公开口径为准，使用前请以台方/日方最新公布为准。坐标为公开地图近似位置（县市/基地级）。
import type { Confidence } from "./core";
import { OOB5 } from "./oob5";

export type OobSide = "TW" | "JP" | "US";

export interface OobUnit {
  id: string;
  side: OobSide;
  branch: string; // 军种
  name: string; // 完整名称
  num?: string; // 番号（短）
  alias?: string; // 别称/旧称
  echelon: string; // 层级
  parent?: string;
  base: string;
  lat?: number;
  lng?: number;
  equip?: string;
  role: string;
  note?: string;
  asOf: string;
  conf: Confidence;
  src: string; // 来源简称
  url?: string;
  img?: string;
}

const WP_AF = "https://en.wikipedia.org/wiki/Republic_of_China_Air_Force";
const WP_NAVY = "https://en.wikipedia.org/wiki/Republic_of_China_Navy";
const WP_ARMY = "https://en.wikipedia.org/wiki/Republic_of_China_Army";
const WP_MC = "https://en.wikipedia.org/wiki/Republic_of_China_Marine_Corps";
const JA_SSM = "https://ja.wikipedia.org/wiki/地対艦ミサイル連隊";
const MOD_SOUTH = "https://www.mod.go.jp/asdf/base/south/";

const OOB_BASE: OobUnit[] = [
  // ======================= 台军·空军 =======================
  { id: "tw-af-w1", side: "TW", branch: "空军", name: "空军第1战术战斗机联队", num: "443联队", alias: "443联队", echelon: "联队", base: "台南基地", lat: 22.95, lng: 120.2, equip: "IDF 经国号（F-CK-1C/D）", role: "西南空域防空；战时疏散至东部基地", note: "下辖第1、第3、第9战术战斗机大队；另在澎湖有分遣。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "idf" },
  { id: "tw-af-w2", side: "TW", branch: "空军", name: "空军第2战术战斗机联队", num: "499联队", alias: "499联队", echelon: "联队", base: "新竹基地", lat: 24.82, lng: 120.94, equip: "幻象2000-5（DI/EI）", role: "北部要域防空", note: "下辖第41、第42战术战斗机大队及第48训练大队。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "mirage" },
  { id: "tw-af-w3", side: "TW", branch: "空军", name: "空军第3战术战斗机联队", num: "427联队", alias: "427联队", echelon: "联队", base: "清泉岗基地（台中）", lat: 24.26, lng: 120.62, equip: "IDF 经国号", role: "中部防空；台中港/中部滩岸上空空优", note: "下辖第7、第28战术战斗机大队（以公开资料为准）。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "idf" },
  { id: "tw-af-w4", side: "TW", branch: "空军", name: "空军第4战术战斗机联队", num: "455联队", alias: "455联队", echelon: "联队", base: "嘉义基地", lat: 23.46, lng: 120.39, equip: "F-16V（AM/BM 升级型）、UH-60M、S-70、EC-225（救难）", role: "中南部防空与对地打击", note: "下辖第21、第22、第23战术战斗机大队及救难大队；F-16V Block 70 首批已抵台（见装备页）。", asOf: "2025", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "f16v" },
  { id: "tw-af-w5", side: "TW", branch: "空军", name: "空军第5战术战斗机联队", num: "401联队", alias: "401联队", echelon: "联队", base: "花莲（佳山）基地", lat: 24.02, lng: 121.62, equip: "F-16AM/BM、RF-16", role: "东部战力保存；地下机库", note: "下辖第17、第26、第27战术战斗机大队与第12战术侦察中队。佳山地下机库为战力保存关键设施（公开报道）。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "s-hualien" },
  { id: "tw-af-w6", side: "TW", branch: "空军", name: "空军第6战术混合联队", num: "439联队", alias: "439联队", echelon: "联队", base: "屏东基地", lat: 22.7, lng: 120.46, equip: "E-2K、C-130H、P-3C、电战机", role: "预警、运输、电子战、反潜", note: "下辖第10战术运输大队、第20电战大队、第2/第6电战中队；金门、东沙、太平岛有分遣。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "e2k" },
  { id: "tw-af-w7", side: "TW", branch: "空军", name: "空军第7战术战斗机联队", num: "737联队", alias: "737联队", echelon: "联队", base: "志航基地（台东）", lat: 22.77, lng: 121.1, equip: "F-16V Block 70（分批抵台中）；T-5 勇鹰", role: "东南部新成军联队", note: "2023-12-01 成军，大队番号随新机到位逐步公布，待核实。", asOf: "2026", conf: "reported", src: "台方公开 / 台媒", url: WP_AF, img: "s-chihhang" },
  { id: "tw-af-atcw", side: "TW", branch: "空军", name: "空军防空导弹指挥部及雷达网", num: "—", echelon: "指挥部", base: "各地阵地", lat: 24.4, lng: 121.3, equip: "天弓II/III、爱国者PAC-2/3、PAVE PAWS（乐山）等", role: "要域防空、反导；长程预警", note: "原防空砲兵指挥部；旅级番号为 791–795（旧资料），整编后以台方公布为准。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCAF", url: WP_AF, img: "patriot" },
  { id: "tw-af-ssbc", side: "TW", branch: "空军", name: "空军松山基地指挥部（含专机）", num: "—", echelon: "基地指挥部", base: "台北松山", lat: 25.07, lng: 121.55, equip: "737-800、F-50、B1900 等", role: "台北防务：2025 汉光演习首次演练反空降与反机降", note: "台方向立法机构报告称，松山机场、台北港及八里为解放军可能的重点目标（《台北时报》2025-07-27）。", asOf: "2025", conf: "reported", src: "Taipei Times", url: "https://www.taipeitimes.com/News/taiwan/archives/2025/07/27/2003840992" },

  // ======================= 台军·海军 / 海军陆战队 =======================
  { id: "tw-n-fleet", side: "TW", branch: "海军", name: "海军舰队指挥部", num: "—", echelon: "指挥部", base: "左营军港（高雄）", lat: 22.69, lng: 120.27, equip: "基隆级、康定级、成功级、海龙级潜舰、海鲲号", role: "海军主力作战指挥；潜艇、扫雷、两栖兵力", note: "左营为最大军港，「威海」扩建案由 2017 年起实施。", asOf: "2025", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY, img: "s-zuoying" },
  { id: "tw-n-124", side: "TW", branch: "海军", name: "海军第124舰队", num: "124舰队", echelon: "舰队", parent: "tw-n-fleet", base: "左营", lat: 22.69, lng: 120.27, equip: "转属各型战斗舰（含第242、262大队）", role: "南部水面战斗舰兵力", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY },
  { id: "tw-n-131", side: "TW", branch: "海军", name: "海军第131舰队", num: "131舰队", echelon: "舰队", parent: "tw-n-fleet", base: "基隆", lat: 25.15, lng: 121.75, equip: "巡防/飞弹快艇（含第212、232、252大队）", role: "北部水面兵力；台北出海口防务", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY, img: "keelung" },
  { id: "tw-n-146", side: "TW", branch: "海军", name: "海军第146舰队", num: "146舰队", echelon: "舰队", parent: "tw-n-fleet", base: "马公（澎湖）", lat: 23.55, lng: 119.57, equip: "快速布雷艇、飞弹快艇（含第226、268大队）", role: "海峡中段；澎湖防务", note: "澎湖为台湾海峡中部的前出支点。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY, img: "s-penghu" },
  { id: "tw-n-168", side: "TW", branch: "海军", name: "海军第168舰队", num: "168舰队", echelon: "舰队", parent: "tw-n-fleet", base: "苏澳（宜兰）", lat: 24.59, lng: 121.87, equip: "巡防、飞弹快艇（含第231、251大队）", role: "东部海域；苏澳港为东岸支援点", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY, img: "s-suao" },
  { id: "tw-n-151", side: "TW", branch: "海军", name: "海军两栖舰队（第151舰队）", num: "151舰队", echelon: "舰队", parent: "tw-n-fleet", base: "左营", lat: 22.69, lng: 120.27, equip: "登陆舰、玉山号两栖船坞运输舰（据公开报道）", role: "两栖运输、离岛补给", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY },
  { id: "tw-n-192", side: "TW", branch: "海军", name: "海军扫雷舰队（第192舰队）", num: "192舰队", echelon: "舰队", parent: "tw-n-fleet", base: "左营", lat: 22.69, lng: 120.27, equip: "猎雷舰、沿岸扫雷艇（含第216、236、248大队）", role: "港口水雷对抗", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY },
  { id: "tw-n-256", side: "TW", branch: "海军", name: "海军第256潜艇大队", num: "256", echelon: "大队", parent: "tw-n-fleet", base: "左营", lat: 22.69, lng: 120.27, equip: "海龙级、海鲲号（自造潜舰，2023 下水）", role: "水下嚇阻；反舰", note: "海鲲号截至 2026 年已多次出海测试（见装备页）。", asOf: "2026", conf: "confirmed", src: "台方公开 / 多源", img: "haikun" },
  { id: "tw-n-hf", side: "TW", branch: "海军", name: "海军海锋大队（第1–4大队）", num: "海锋第1–4大队", echelon: "大队", parent: "tw-n-fleet", base: "多地（含花莲第7中队）", lat: 24.0, lng: 121.6, equip: "雄风二/三型岸基反舰导弹（固定与机动车）", role: "滨海打击；反登陆船团", note: "公开资料称含固定发射阵地与机动发射车；花莲有海锋第7中队（公开报道，位置为大致）。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY, img: "hf3" },
  { id: "tw-n-air", side: "TW", branch: "海军", name: "海军反潜航空指挥部", num: "701 / 702 / 501 直升机中队", echelon: "指挥部", parent: "tw-n-fleet", base: "屏东、左营、花莲", lat: 22.69, lng: 120.3, equip: "S-70C(M)、500MD、P-3C（空军联队共用）", role: "反潜与海上搜索", note: "701 中队驻花莲，702 与 501 中队驻左营（公开资料）。", asOf: "2024", conf: "reported", src: "Wikipedia · ROCN", url: WP_NAVY, img: "p3c" },
  { id: "tw-n-lcc", side: "TW", branch: "海军", name: "滨海作战指挥部", num: "—", echelon: "指挥部", parent: "tw-n-fleet", base: "待核实", equip: "整合海军陆战队及滨海防御兵力", role: "2026-07-01 成立，随后首度参加汉光 42 号演习检验", note: "台媒报道其于 2026-07-01 成立并在汉光 42 号接受「实战化验证」；具体驻地与编成未见官方细节。", asOf: "2026-08", conf: "reported", src: "苹果新闻网 2026-08-05", url: "https://news.nextapple.com/politics/20260805/F9DC2116CEBB1628F10C20125AE96FAE" },
  { id: "tw-mc-cmd", side: "TW", branch: "海军陆战队", name: "海军陆战队指挥部", num: "—", echelon: "指挥部", parent: "tw-n-fleet", base: "左营", lat: 22.69, lng: 120.27, equip: "AAV-7A1、M109A6/A7 等", role: "岛内机动反登陆预备队、两栖作战", note: "2013 年起主战部队为两个陆战旅（原三旅之一改编防空警卫群）。", asOf: "2025", conf: "reported", src: "Wikipedia · ROCMC", url: WP_MC, img: "marine" },
  { id: "tw-mc-66", side: "TW", branch: "海军陆战队", name: "陆战队第66旅「先锋部队」", num: "66旅", alias: "先锋部队", echelon: "旅", parent: "tw-mc-cmd", base: "北部（桃园一带）", lat: 24.95, lng: 121.2, equip: "步兵、AAV-7、火炮", role: "北部机动增援", note: "汉光 42 号首日（2026-08-05）有陆战队搭乘直升机北上增援的演练报道（自由时报）。", asOf: "2026-08", conf: "reported", src: "Wikipedia · ROCMC / 自由时报", url: WP_MC },
  { id: "tw-mc-99", side: "TW", branch: "海军陆战队", name: "陆战队第99旅「铁军部队」", num: "99旅", alias: "铁军部队", echelon: "旅", parent: "tw-mc-cmd", base: "高雄", lat: 22.65, lng: 120.35, equip: "步兵、AAV-7、火炮", role: "南部机动反登陆", asOf: "2025", conf: "reported", src: "Wikipedia · ROCMC", url: WP_MC, img: "tw-aav7" },
  { id: "tw-mc-aag", side: "TW", branch: "海军陆战队", name: "陆战队登陆战车大队", num: "—", echelon: "大队", parent: "tw-mc-cmd", base: "左营一带", lat: 22.7, lng: 120.3, equip: "AAV-7A1", role: "两栖突击载具", asOf: "2025", conf: "reported", src: "Wikipedia · ROCMC", url: WP_MC, img: "jp-aav7" },
  { id: "tw-mc-wuqiu", side: "TW", branch: "海军陆战队", name: "乌坵守备大队", num: "—", echelon: "大队", parent: "tw-mc-cmd", base: "乌坵（莆田外海）", lat: 25.0, lng: 119.45, equip: "轻型", role: "外岛守备", asOf: "2024", conf: "reported", src: "Wikipedia · ROCMC", url: WP_MC },

  // ======================= 台军·陆军 =======================
  { id: "tw-a-6c", side: "TW", branch: "陆军", name: "陆军第六军团（北部）", num: "第六军团", echelon: "军团", base: "桃园龙潭一带", lat: 24.87, lng: 121.22, equip: "机械化步兵、装甲、炮兵、后备旅（战术指挥）", role: "北部防卫；桃竹苗与北北基宜", note: "旧资料列 269 机步旅、542/584 装甲旅与 21 砲指部；整编后以台方公布为准。桃园方向的「第三作战区」曾于汉光 42 号用雷霆二千火箭演练（自由时报）。", asOf: "2026", conf: "reported", src: "Wikipedia · ROC Army / 自由时报", url: WP_ARMY, img: "cm34" },
  { id: "tw-a-10c", side: "TW", branch: "陆军", name: "陆军第十军团（中部）", num: "第十军团", echelon: "军团", base: "台中一带", lat: 24.2, lng: 120.7, equip: "机械化步兵、装甲、炮兵", role: "中部防卫；台中港/中部沿海", note: "旧资料列 234 机步旅、586 装甲旅与 58 砲指部。M1A2T 首批 2025-10 成军（台媒），部署单位以台方公布为准。", asOf: "2026", conf: "reported", src: "Wikipedia · ROC Army", url: WP_ARMY, img: "m1a2t" },
  { id: "tw-a-8c", side: "TW", branch: "陆军", name: "陆军第八军团（南部）", num: "第八军团", echelon: "军团", base: "台南/高雄一带", lat: 22.95, lng: 120.4, equip: "机械化步兵、装甲、炮兵、后备旅", role: "南部防卫；台南、高雄、屏东", note: "《台北时报》2026-05-17 报道：第八军团与砲兵训练指挥部拟在台南喜树海滩首次举行大规模火炮演习。旧资料列 333 机步旅、564 装甲旅、43 砲指部。", asOf: "2026", conf: "reported", src: "Taipei Times 2026-05-17", url: "https://www.taipeitimes.com/News/taiwan/archives/2026/05/17/2003857477", img: "m109a7" },
  { id: "tw-a-hdc", side: "TW", branch: "陆军", name: "花东防卫指挥部", num: "花东防指部", echelon: "防卫指挥部", base: "花莲", lat: 23.98, lng: 121.6, equip: "合成营、炮兵", role: "东部防御；花莲、台东地区指挥部", asOf: "2024", conf: "reported", src: "Wikipedia · ROC Army", url: WP_ARMY, img: "c-hualien" },
  { id: "tw-a-kdc", side: "TW", branch: "陆军", name: "金门防卫指挥部", num: "金防部", echelon: "防卫指挥部", base: "金门", lat: 24.45, lng: 118.37, equip: "战车营、机步营、步兵营、炮兵", role: "离岛防卫（毗邻厦门）", asOf: "2024", conf: "reported", src: "Wikipedia · ROC Army", url: WP_ARMY, img: "s-kinmen" },
  { id: "tw-a-pdc", side: "TW", branch: "陆军", name: "澎湖防卫指挥部", num: "澎防部", echelon: "防卫指挥部", base: "马公", lat: 23.57, lng: 119.58, equip: "步兵、装甲、炮兵营", role: "海峡中部要域防御", asOf: "2024", conf: "reported", src: "Wikipedia · ROC Army", url: WP_ARMY },
  { id: "tw-a-mdc", side: "TW", branch: "陆军", name: "马祖防卫指挥部（含东引地区指挥部）", num: "马防部", echelon: "防卫指挥部", base: "南竿", lat: 26.16, lng: 119.95, equip: "步兵、炮兵", role: "离岛防卫（毗邻福州）", asOf: "2024", conf: "reported", src: "Wikipedia · ROC Army", url: WP_ARMY, img: "s-matsu" },
  { id: "tw-a-asc", side: "TW", branch: "陆军", name: "陆军航空特战指挥部", num: "601 / 602 / 603 航空旅", echelon: "指挥部", base: "龙潭等地", lat: 24.86, lng: 121.2, equip: "AH-64E、UH-60M、CH-47、OH-58D", role: "空中突击与反装甲；特战第1–5营", asOf: "2024", conf: "reported", src: "Wikipedia · ROC Army", url: WP_ARMY, img: "ah64e" },
  { id: "tw-a-res", side: "TW", branch: "陆军", name: "后备指挥部（后备旅）", num: "206旅 / 137旅 / 台北后备旅 等", echelon: "后备旅", base: "全岛", equip: "步兵营、炮兵营", role: "动员后补实战编制；汉光演习「全旅动员」", note: "汉光 41 号（2025）由步兵 206 旅首度全旅动员，召集 3000 余人；汉光 42 号（2026）扩大为北部台北后备旅与南部 137 旅，约 5000 人（据台媒引述台方说明）。", asOf: "2026-08", conf: "reported", src: "苹果新闻网 2026-08-05", url: "https://news.nextapple.com/politics/20260805/F9DC2116CEBB1628F10C20125AE96FAE" },
  { id: "tw-a-t2000", side: "TW", branch: "陆军", name: "雷霆二千多管火箭炮部队", num: "（第三作战区 桃园演练）", echelon: "营", base: "桃园", lat: 25.0, lng: 121.2, equip: "雷霆2000（Mk15/30/45 火箭弹，射程约 7–45 公里）", role: "滩岸区域火力", note: "汉光 42 号联合反登陆阶段（2026-08-07）演练（自由时报）。", asOf: "2026-08", conf: "reported", src: "自由时报 2026-08-08", url: "https://def.ltn.com.tw/article/breakingnews/5532703", img: "tw-thunder2000" },
  { id: "tw-a-himars", side: "TW", branch: "陆军", name: "海马斯（HIMARS）火箭炮部队", num: "—", echelon: "营", base: "岛内（位置未公布）", equip: "M142 HIMARS（首批 11 辆；续购中）", role: "远程精确火力", note: "位置与番号台方未公布。", asOf: "2025", conf: "reported", src: "多源报道", img: "himars" },

  // ======================= 日本·陆上自卫队 =======================
  { id: "jp-g-wa", side: "JP", branch: "陆上自卫队", name: "西部方面队", num: "西部方面队", echelon: "方面队", base: "熊本（健军）", lat: 32.79, lng: 130.74, equip: "第8师团、第15旅团、水陆机动团等", role: "九州、冲绳及南西诸岛陆上防卫", asOf: "2026", conf: "confirmed", src: "防卫省/陆自公开", url: "https://www.mod.go.jp/gsdf/wa/" },
  { id: "jp-g-15", side: "JP", branch: "陆上自卫队", name: "第15旅团（计划2027年3月前升格为第15师团）", num: "第15旅团→第15师团", echelon: "旅团", parent: "jp-g-wa", base: "那霸驻屯地", lat: 26.2, lng: 127.66, equip: "第51普通科连队、特科/高射特科、16式机动战斗车与轮式装甲车（将配备）", role: "冲绳本岛及先岛诸岛防卫指挥", note: "2026-11 防卫省向冲绳县知事说明：升格后普通科连队增至 2 个，侦察队改编为侦察战斗队，宫古警备队与八重山警备队划入其下，总人数约 2300 → 3900 人（《八重山日报》2026-11-26；《琉球新报》2026-07-07）。", asOf: "2026-11", conf: "confirmed", src: "八重山日报 / 琉球新报", url: "https://www.yaeyama-nippo.co.jp/article/36652", img: "jp-15bde" },
  { id: "jp-g-miyako", side: "JP", branch: "陆上自卫队", name: "宫古警备队", num: "宫古警备队", echelon: "警备队", parent: "jp-g-15", base: "宫古岛驻屯地", lat: 24.77, lng: 125.3, equip: "警备部队、导弹部队驻屯", role: "先岛（宫古）岛链守备", asOf: "2026", conf: "confirmed", src: "防卫省/地方媒体", url: "https://www.yaeyama-nippo.co.jp/article/36652", img: "s-miyako" },
  { id: "jp-g-yaeyama", side: "JP", branch: "陆上自卫队", name: "八重山警备队（石垣驻屯地）", num: "八重山警备队", echelon: "警备队", parent: "jp-g-15", base: "石垣岛", lat: 24.4, lng: 124.2, equip: "装轮装甲车（2026-12 起搬入）；第304电子战中队（拟）", role: "八重山诸岛守备；距台湾东部花莲约 250 公里量级", note: "石垣新编电子战部队，驻屯地定员约 580 → 650（《八重山每日新闻》2025-09-04、2026-11-06）。", asOf: "2026-11", conf: "confirmed", src: "八重山每日新闻", url: "https://www.y-mainichi.co.jp/news/42948/", img: "s-ishigaki" },
  { id: "jp-g-yonaguni", side: "JP", branch: "陆上自卫队", name: "与那国驻屯地（沿岸监视队、电子战部队）", num: "第303/305电子战中队（拟）", echelon: "驻屯地", parent: "jp-g-15", base: "与那国岛", lat: 24.46, lng: 122.98, equip: "沿岸监视雷达、电子战装置；计划 2030 年度配置中 SAM", role: "距台湾东海岸约 110 公里的最西端岛屿", note: "新设对空电子战部队，驻屯地定员约 230 → 260–270；2026-10 町议会一致通过驻屯地用地扩张（八重山每日新闻）。计划 2030 年度部署中距离地对空导弹（共同社）。", asOf: "2026-11", conf: "confirmed", src: "八重山每日新闻 / 共同社", url: "https://www.nippon.com/ja/news/yjj2026091900315/", img: "s-yonaguni" },
  { id: "jp-g-7ssmr", side: "JP", branch: "陆上自卫队", name: "第7地对舰导弹连队", num: "第7地对舰导弹连队（7SSMR）", echelon: "连队", parent: "jp-g-wa", base: "胜连分屯地（冲绳 · 宇流麻）", lat: 26.34, lng: 127.88, equip: "12式地对舰导弹，4 个导弹中队", role: "南西诸岛反舰火力", note: "2024-03-21 新编。第1中队濑户内（奄美）、第2中队宫古岛、第3中队石垣、第4中队胜连（日文维基，据防卫省资料）。", asOf: "2026", conf: "confirmed", src: "ja.wikipedia / 防卫省", url: JA_SSM, img: "type12" },
  { id: "jp-g-5ssmr", side: "JP", branch: "陆上自卫队", name: "第5地对舰导弹连队", num: "第5地对舰导弹连队", echelon: "连队", parent: "jp-g-wa", base: "健军驻屯地（熊本）", lat: 32.8, lng: 130.78, equip: "12式、25式地对舰导弹（2026-03-31 起配备，射程约 1000 公里量级）", role: "远程反击能力（日方称）", note: "25 式即「12式能力提升型」，防卫省 2026-03-31 宣布在健军部署；地点之外的部署计划尚未确定。中国政府对日本发展远程打击能力的立场见「日本」页。", asOf: "2026-03", conf: "confirmed", src: "乘りものニュース / ja.wikipedia", url: "https://trafficnews.jp/post/653792", img: "type12" },
  { id: "jp-g-8ssmr", side: "JP", branch: "陆上自卫队", name: "第8地对舰导弹连队", num: "第8地对舰导弹连队", echelon: "连队", parent: "jp-g-wa", base: "汤布院驻屯地（大分）", lat: 33.27, lng: 131.37, equip: "88式、12式地对舰导弹", role: "九州方向反舰", asOf: "2026", conf: "confirmed", src: "ja.wikipedia", url: JA_SSM },
  { id: "jp-g-arbd", side: "JP", branch: "陆上自卫队", name: "水陆机动团", num: "ARDB", alias: "日本版海军陆战队", echelon: "团", parent: "jp-g-wa", base: "相浦驻屯地（长崎 · 佐世保）", lat: 33.17, lng: 129.69, equip: "AAV-7、MV-22（陆自）", role: "离岛夺回、两栖作战", note: "2018-04-07 编成；与美海军陆战队长期联合训练。", asOf: "2025", conf: "confirmed", src: "Wikipedia · JGSDF", url: "https://en.wikipedia.org/wiki/Japan_Ground_Self-Defense_Force", img: "jp-arbd" },
  { id: "jp-g-8d", side: "JP", branch: "陆上自卫队", name: "第8师团（机动师团）", num: "第8师团", echelon: "师团", parent: "jp-g-wa", base: "熊本", lat: 32.82, lng: 130.77, equip: "10式战车、16式机动战斗车", role: "九州机动、向南西增援", asOf: "2025", conf: "reported", src: "Wikipedia · JGSDF", url: "https://en.wikipedia.org/wiki/Japan_Ground_Self-Defense_Force", img: "jp-type10" },
  { id: "jp-g-jjoc", side: "JP", branch: "联合", name: "统合作战司令部", num: "JJOC", echelon: "联合司令部", base: "东京（市谷）", lat: 35.69, lng: 139.73, equip: "—", role: "自卫队联合作战指挥；2025 年新设（日方称）", note: "与美军在日本的「联合部队司令部」对接事宜仍在推进。", asOf: "2025", conf: "reported", src: "日方公开 / 多源" },

  // ======================= 日本·航空自卫队 =======================
  { id: "jp-a-sadf", side: "JP", branch: "航空自卫队", name: "南西航空方面队", num: "南西航空方面队", echelon: "方面队", base: "那霸基地", lat: 26.2, lng: 127.65, equip: "第9航空团、南西航空警戒管制团、南西高射群等", role: "冲绳及南西诸岛防空", note: "2017-07-01 由南西航空混成团升格。", asOf: "2026", conf: "confirmed", src: "航自官网 / ja.wikipedia", url: MOD_SOUTH },
  { id: "jp-a-9w", side: "JP", branch: "航空自卫队", name: "第9航空团", num: "第9航空团（第204、第304飞行队）", echelon: "航空团", parent: "jp-a-sadf", base: "那霸基地", lat: 26.2, lng: 127.65, equip: "F-15J/DJ（逐步更新）", role: "对领空侵犯措施（紧急升空）", note: "2016-01-31 由第83航空队改编，第304飞行队自筑城基地移驻那霸（防卫白皮书 2015 年版）。", asOf: "2026", conf: "confirmed", src: "防卫省 / 航空自卫队", url: MOD_SOUTH, img: "jp-f15j" },
  { id: "jp-a-wacs", side: "JP", branch: "航空自卫队", name: "南西航空警戒管制团", num: "第53–56警戒队", echelon: "团", parent: "jp-a-sadf", base: "那霸（宫古、久米岛、冲永良部、与座岳分屯基地）", lat: 26.0, lng: 127.2, equip: "固定雷达站", role: "航空警戒管制", note: "第53警戒队（宫古岛）、第54（久米岛）、第55（冲永良部岛）、第56（与座岳）。", asOf: "2026", conf: "confirmed", src: "航空自卫队", url: MOD_SOUTH },
  { id: "jp-a-swadm", side: "JP", branch: "航空自卫队", name: "南西高射群", num: "第16/17/18/19高射队", alias: "原第5高射群", echelon: "群", parent: "jp-a-sadf", base: "那霸、知念、恩纳", lat: 26.15, lng: 127.77, equip: "爱国者 PAC-3", role: "冲绳要域防空反导", note: "2023-03-16 由第5高射群改称南西高射群。", asOf: "2025", conf: "confirmed", src: "航空自卫队 / ja.wikipedia", url: MOD_SOUTH },
  { id: "jp-a-8w", side: "JP", branch: "航空自卫队", name: "第8航空团", num: "第8航空团（第6、第8飞行队）", echelon: "航空团", parent: "jp-a-sadf", base: "筑城基地（福冈）", lat: 33.68, lng: 131.04, equip: "F-2", role: "对海支援战斗机；反舰", asOf: "2024", conf: "reported", src: "防卫省/航自", url: "https://www.mod.go.jp/asdf/", img: "s-tsuiki" },
  { id: "jp-a-5w", side: "JP", branch: "航空自卫队", name: "第5航空团", num: "第5航空团", echelon: "航空团", base: "新田原基地（宫崎）", lat: 32.08, lng: 131.45, equip: "F-15J、F-35A", role: "九州南部防空与增援", asOf: "2025", conf: "reported", src: "防卫省/航自" },
  { id: "jp-a-6w", side: "JP", branch: "航空自卫队", name: "第6航空团", num: "第6航空团", echelon: "航空团", base: "小松基地（石川）", lat: 36.39, lng: 136.41, equip: "F-15J", role: "日本海侧防空", asOf: "2024", conf: "reported", src: "防卫省/航自", img: "s-komatsu" },
  { id: "jp-a-7w", side: "JP", branch: "航空自卫队", name: "第7航空团", num: "第7航空团", echelon: "航空团", base: "百里基地（茨城）", lat: 36.18, lng: 140.41, equip: "F-15J", role: "首都圈防空", asOf: "2024", conf: "reported", src: "防卫省/航自", img: "s-hyakuri" },

  // ======================= 日本·海上自卫队 =======================
  { id: "jp-m-5ag", side: "JP", branch: "海上自卫队", name: "第5航空群", num: "第5航空队、第9航空队", echelon: "航空群", base: "那霸航空基地（与航自共用）", lat: 26.2, lng: 127.65, equip: "P-3C、P-1", role: "东海、南西海域反潜与监视", note: "1981-07 新编。", asOf: "2026", conf: "confirmed", src: "冲绳县基地对策 / 防卫省", url: "https://www.pref.okinawa.jp/kititaisaku/DP-07-04.pdf", img: "jp-p1" },
  { id: "jp-m-2esc", side: "JP", branch: "海上自卫队", name: "佐世保地方队 · 第2护卫队群", num: "第2护卫队群", echelon: "护卫队群", base: "佐世保", lat: 33.16, lng: 129.72, equip: "驱逐舰、护卫舰", role: "西南方向水面兵力", asOf: "2025", conf: "reported", src: "Wikipedia · JMSDF", url: "https://en.wikipedia.org/wiki/Japan_Maritime_Self-Defense_Force", img: "s-sasebo" },
  { id: "jp-m-1esc", side: "JP", branch: "海上自卫队", name: "第1护卫队群（出云级所属港）", num: "第1护卫队群", echelon: "护卫队群", base: "横须贺", lat: 35.29, lng: 139.67, equip: "出云级、最上级等", role: "太平洋方向主力", asOf: "2025", conf: "reported", src: "Wikipedia · JMSDF", url: "https://en.wikipedia.org/wiki/Japan_Maritime_Self-Defense_Force", img: "izumo" },
  { id: "jp-m-1ag", side: "JP", branch: "海上自卫队", name: "第1航空群", num: "第1航空群", echelon: "航空群", base: "鹿屋航空基地（鹿儿岛）", lat: 31.37, lng: 130.84, equip: "P-1", role: "南方海域监视；美军 P-8 亦轮换", asOf: "2025", conf: "reported", src: "Wikipedia · JMSDF", url: "https://en.wikipedia.org/wiki/Japan_Maritime_Self-Defense_Force", img: "s-kanoya" },
  { id: "jp-m-sub", side: "JP", branch: "海上自卫队", name: "潜水舰队（第1潜水队群吴、第2潜水队群横须贺）", num: "第1/第2潜水队群", echelon: "队群", base: "吴 / 横须贺", lat: 34.24, lng: 132.56, equip: "苍龙级、大鲸级（jp-taigei）", role: "水下监视", asOf: "2025", conf: "reported", src: "Wikipedia · JMSDF", url: "https://en.wikipedia.org/wiki/Japan_Maritime_Self-Defense_Force", img: "jp-taigei" },

  // ======================= 美军（驻日 / 西太） =======================
  { id: "us-7f", side: "US", branch: "美海军", name: "第7舰队 / 第70特遣舰队", num: "C7F / CTF-70", echelon: "舰队", base: "横须贺", lat: 35.29, lng: 139.67, equip: "乔治·华盛顿号（CVN-73）、第15驱逐舰分舰队", role: "西太前沿部署海军；台湾海峡过航行动", note: "美舰过航台湾海峡时，中国政府通报并表示将全程跟踪警戒（中国外交部与东部战区通报）。", asOf: "2026", conf: "confirmed", src: "美海军公开", url: "https://www.c7f.navy.mil/", img: "us-cvn73" },
  { id: "us-18w", side: "US", branch: "美空军", name: "第18联队", num: "18th Wing", echelon: "联队", base: "嘉手纳基地（冲绳）", lat: 26.36, lng: 127.77, equip: "F-15C/D（逐步换装 F-15EX/其他）、E-3、KC-135", role: "前沿战斗机；距台湾东部约 700–800 公里", asOf: "2026", conf: "reported", src: "美空军公开", url: "https://www.kadena.af.mil/", img: "us-kadena" },
  { id: "us-5af", side: "US", branch: "美空军", name: "第5航空队 / 第374空运联队", num: "5th AF / 374th AW", echelon: "航空队", base: "横田基地（东京）", lat: 35.75, lng: 139.35, equip: "C-130J、C-12、UH-1N", role: "驻日空运与指挥（美日联合部队司令部拟设）", asOf: "2026", conf: "reported", src: "美空军公开", img: "s-yokota" },
  { id: "us-12mlr", side: "US", branch: "美海军陆战队", name: "第12海军陆战濒海团", num: "12th MLR", echelon: "团", base: "冲绳（第3陆战师）", lat: 26.5, lng: 127.9, equip: "NMESIS（反舰）、MADIS、轻型两栖战舰（计划）", role: "岛链内分散部署；反舰", note: "2023-11-15 在冲绳编成（美海军陆战队公开）。", asOf: "2026", conf: "confirmed", src: "USMC 公开", url: "https://www.3rdmardiv.marines.mil/", img: "us-mlr" },
  { id: "us-31meu", side: "US", branch: "美海军陆战队", name: "第31海军陆战远征队（31st MEU）", num: "31st MEU", echelon: "远征队", base: "冲绳 / 佐世保（两栖戒备群）", lat: 33.16, lng: 129.72, equip: "MV-22B、F-35B（随舰）", role: "前沿远征戒备", asOf: "2026", conf: "reported", src: "USMC 公开", img: "us-mv22" },
  { id: "us-guam", side: "US", branch: "美空军 / 海军", name: "关岛：安德森空军基地与海军基地", num: "Andersen AFB / Naval Base Guam", echelon: "基地", base: "关岛", lat: 13.58, lng: 144.93, equip: "B-52 / B-1 / 潜艇戒备", role: "后方远程力量支点；距台湾东部约 2,800 公里", asOf: "2026", conf: "reported", src: "美军公开", img: "s-guamnaval" },
  { id: "us-edca", side: "US", branch: "美军", name: "菲律宾北部 EDCA 场地（巴丹尼斯、卡加延等）", num: "EDCA 9 处场地", echelon: "场地", base: "吕宋北部 / 巴丹群岛（巴士海峡）", lat: 20.45, lng: 121.97, equip: "NMESIS、Typhon（轮换进驻）", role: "巴士海峡南侧前出点", note: "巴丹群岛与台湾南端相距约 200 公里量级。中国政府多次就菲律宾配合美方在台海周边部署表达关切。", asOf: "2026", conf: "reported", src: "菲美公开 / 多源", img: "s-batanes" },
];

export const OOB: OobUnit[] = [...OOB_BASE, ...OOB5];

export function oobByIdMap(): Record<string, OobUnit> {
  const m: Record<string, OobUnit> = {};
  OOB.forEach((u) => (m[u.id] = u));
  return m;
}
