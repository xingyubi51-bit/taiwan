// ============ 东部战区主要装备与部署（公开报道整理） ============
// 说明：中国政府不公布装备部署地点（国防部 2020-10：「事关军事秘密」）。本表的「部署」栏来自军媒报道的所属部队、
// 外界开源分析与维基类资料，只写到部队与县市范围；射程与数量均为公开说法或估算，来源之间差异较大，仅供参考。
import type { Confidence } from "./core";

export type WeaponCat = "导弹" | "火箭炮与炮兵" | "两栖与装甲" | "防空" | "航空" | "舰艇" | "无人与保障";

export interface PlaWeapon {
  id: string;
  name: string;
  cat: WeaponCat;
  units: string[]; // PlaUnit id
  deploy: string; // 部署范围
  mission: string; // 任务
  figures: string; // 射程/数量（公开说法）
  note?: string;
  conf: Confidence;
  src: string;
  url?: string;
  img?: string;
}

const W = "https://en.wikipedia.org/wiki/Eastern_Theater_Command";
const PL = "https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Rocket_Force";

export const PLA_WEAPONS: PlaWeapon[] = [
  // ---------- 火箭军导弹 ----------
  { id: "df11", name: "东风-11A（CSS-7）", cat: "导弹", units: ["b61-614", "b61-615"], deploy: "第 61 基地：福建永安、广东梅州一带（外界分析）", mission: "常规近程打击", figures: "公开估计射程约 700 km 以上；全军约 108 枚发射车数（英文维基汇总，非仅东部战区）", note: "东风-11A 与东风-17 在 614 旅的归属各来源不一。", conf: "unverified", src: "英文维基 PLARF", url: PL, img: "pla-df16" },
  { id: "df15", name: "东风-15B（CSS-6）", cat: "导弹", units: ["b61-613", "b61-616"], deploy: "第 61 基地：江西上饶、赣州一带（外界分析）", mission: "常规近程打击", figures: "公开估计射程约 800 km", conf: "unverified", src: "英文维基 PLARF", url: PL },
  { id: "df16", name: "东风-16（CSS-11）", cat: "导弹", units: ["b61-617"], deploy: "第 61 基地：浙江金华一带（外界分析）", mission: "常规近程打击", figures: "射程公开资料未一致；全军约 36 具发射车数（英文维基汇总）", conf: "unverified", src: "英文维基 PLARF", url: PL, img: "pla-df16" },
  { id: "df17", name: "东风-17（CSS-22，配高超声速滑翔弹头）", cat: "导弹", units: ["b61-614"], deploy: "外界认为部署在 61 基地某旅（福建永安一带），具体未证实", mission: "常规中近程精确打击", figures: "公开估计射程约 1600 km", note: "2022 年东部战区释放的发射画面被外界认为是该型导弹。", conf: "unverified", src: "英文维基 PLARF / Janes", url: PL, img: "pla-df17" },
  { id: "df21", name: "东风-21A/C/D（CSS-5）", cat: "导弹", units: ["b61-611", "b61-612"], deploy: "第 61 基地：安徽池州、江西景德镇一带（外界分析）", mission: "常规中程打击（21D 为反舰型）", figures: "公开估计射程约 1500–1770 km", conf: "unverified", src: "英文维基 PLARF", url: PL, img: "pla-df21" },
  { id: "df-nat", name: "火箭军常规导弹总量（美方估计，全国合计）", cat: "导弹", units: ["base61"], deploy: "全国，非仅东部战区", mission: "—", figures: "美国国防部估计：约 900 枚常规近程弹道导弹、1300 枚中程、500 枚中远程、400 枚地射巡航导弹", note: "为美方估计，不代表中国政府；中国不公布数量。", conf: "reported", src: "英文维基 PLARF 引美国防部 2024 报告", url: PL },

  // ---------- 陆军远程火力 ----------
  { id: "pcl191", name: "PCL-191 / PHL-16 箱式远程火箭炮（「远箱火」）", cat: "火箭炮与炮兵", units: ["b72-lrr", "b73-art", "b71-art"], deploy: "福建沿海：福清（72 集团军远火旅机关）、平潭一带前沿分队、泉州（73 集团军炮兵旅）；福州长乐一带（71 集团军炮兵旅部分分队）——台湾学者开源分析", mission: "对台远程火力；2022-08、2025-04（东海海域首次）、2025-12（央视称「多点多向」）演习实弹发射", figures: "公开说法：370mm 制导火箭弹射程约 290–400 km，750mm 型约 500 km；各来源差异大", note: "央视称 2023-01 起 73 集团军炮兵旅换装；有来源把同型号写作「PHL-191」。", conf: "reported", src: "央视转网易 2023-02 / 上報 · 温约瑟 / 央视 2025-12", url: SHANGBAO(), img: "pla-phl03" },
  { id: "phl03", name: "PHL-03 300mm 远程火箭炮", cat: "火箭炮与炮兵", units: ["b71-art", "b72-art", "b73-art"], deploy: "三个集团军炮兵旅；2023 年在浙东沿海（宁波、台州）实弹射击场演练", mission: "集团军属远程火力", figures: "军媒称可在百公里外「点射」", conf: "reported", src: "上報 · 温约瑟", url: SHANGBAO(), img: "pla-phl03" },
  { id: "pcl181", name: "PCL-181 155mm 车载榴弹炮 / PLL-09 122mm 轮式榴弹炮", cat: "火箭炮与炮兵", units: ["b72-art", "b73-art", "b73-145"], deploy: "72、73 集团军炮兵旅；73 集团军第 145 旅炮兵营（浙东沿海射击场）", mission: "炮兵火力支援、直瞄射击", figures: "—", conf: "reported", src: "上報 · 温约瑟", url: SHANGBAO() },

  // ---------- 两栖与装甲 ----------
  { id: "zbd05", name: "05 式两栖车族（ZBD-05 步战车 / ZTD-05 突击车 / 05 式 122mm 榴弹炮 / 指挥、救护车）", cat: "两栖与装甲", units: ["b72-5", "b72-124", "b73-14", "b73-91", "etn-mc3", "etn-mc4"], deploy: "72、73 集团军 4 个两栖合成旅（杭州/湖州、漳州、厦门一带）与海军陆战队第 3、4 旅", mission: "泛水编波、全浮装卸载、抢滩登陆与扩大登陆场", figures: "军媒称水上航速约 25 km/h；两栖合成旅满编约 5000 余人、车辆数百辆（媒体估算）", note: "73 集团军旧装 63A 水陆坦克在 2020–2021 年换装 05 式车族。", conf: "confirmed", src: "央视 2026-10 / 腾讯新闻 2021", url: "https://news.qq.com/rain/a/20210108A07Y7V00", img: "pla-zbd05" },
  { id: "heavy", name: "99A 主战坦克 / 04A 步战车 / 05A 155mm 自行榴弹炮（重型合成旅）", cat: "两栖与装甲", units: ["b71-2", "b71-35", "b71-160", "b71-235", "b72-10", "b73-86"], deploy: "71 集团军 4 个重型旅（徐州、镇江、滁州）；72 集团军第 10 旅（苏州）；73 集团军第 86 旅（福州）", mission: "登岛后纵深突击；江淮、长三角守备", figures: "媒体估算：标准重型合成旅约 112 辆 99A、100 辆 04A、全旅约 6500 人", note: "数字来自自媒体，仅作量级参考。", conf: "unverified", src: "搜狐 2023-04 / 2025-06", url: "https://www.sohu.com/a/668716539_121687423" },
  { id: "hq17", name: "红旗-17/17AE 履带式防空导弹", cat: "防空", units: ["b73-14", "b72-5", "b71-ad"], deploy: "两栖与重型合成旅防空营；73 集团军第 14 旅（2021 年授装）", mission: "伴随防空，应对低空飞机、巡航导弹", figures: "每车 8 枚导弹（2 个 4 联装发射箱）", conf: "reported", src: "腾讯新闻 2021-01", url: "https://news.qq.com/rain/a/20210108A07Y7V00" },
  { id: "hq16", name: "红旗-16 / 红旗-9 系列", cat: "防空", units: ["b73-ad", "eta-sam", "etn-dd3", "etn-dd6"], deploy: "73 集团军防空旅（衢州）；空军地导旅；052D/055 型舰载垂发", mission: "区域防空", figures: "055 型 112 单元、052D 64 单元垂直发射", conf: "reported", src: "英文维基 / 联合早报", url: W, img: "pla-hq9" },

  // ---------- 航空 ----------
  { id: "j20", name: "歼-20 隐身战斗机", cat: "航空", units: ["eta-b8", "eta-b9", "eta-b41", "eta-b85"], deploy: "浙江长兴、安徽芜湖、福建武夷山、浙江衢州等机场（来源不一）", mission: "夺取制空权（央视：「踹门」）；2024-05 联合利剑-2024A 起公开参演", figures: "东部战区至少 3 个旅；数量估计从 50 余架到 100 余架不等，均为非官方估算", note: "2020-10 歼-20 被报道现身衢州，国防部称部署地点涉密。", conf: "reported", src: "央视 / 中文维基 / 知乎整理", url: ZH_AF(), img: "pla-j20" },
  { id: "j16", name: "歼-16 多用途战斗机", cat: "航空", units: ["eta-b7", "eta-b78", "eta-b40"], deploy: "浙江嘉兴、上海崇明、江西南昌等", mission: "多用途对海对空突击；央视称「重拳效应」", figures: "社区估计东部战区超 100 架", conf: "reported", src: "中文维基 / 搜狐", url: ZH_AF(), img: "pla-j16" },
  { id: "h6k", name: "轰-6K 轰炸机", cat: "航空", units: ["eta-bomber10"], deploy: "安徽安庆、六安，江苏南京六合一带", mission: "远程对海对陆打击；2024-10 挂载实弹参加联合利剑-2024B", figures: "第 10 轰炸机师三个团，估计 60 余架轰炸机（社区估算）", conf: "reported", src: "央视 / 知乎整理", url: ZH_AF(), img: "pla-h6k" },
  { id: "kj500", name: "空警-500 / 空警-2000 预警机", cat: "航空", units: ["eta-aew26"], deploy: "江苏无锡、江西九江", mission: "空中预警指挥，引导战机与舰艇编队", figures: "社区估计 20 余架预警机", conf: "reported", src: "中文维基东部战区空军", url: ZH_ETA(), img: "pla-kj500" },
  { id: "z10z20", name: "直-10 / 直-20 / 直-8 / 直-19 陆航直升机", cat: "航空", units: ["b71-av", "b72-av", "b73-av"], deploy: "江苏泗洪、南京、福建泉州（惠安）", mission: "空中突击、侦察与对地火力支援；73 集团军 2026-10 进行海岛起降训练", figures: "—", conf: "reported", src: "央视 2026-10-22 / 英文维基 71st GA", url: "https://en.wikipedia.org/wiki/71st_Group_Army", img: "pla-z20" },

  // ---------- 舰艇 ----------
  { id: "t055", name: "055 型驱逐舰（109 东莞、110 安庆）", cat: "舰艇", units: ["etn-dd3", "etn-dd6"], deploy: "浙江舟山（定海）", mission: "编队防空反导与对海对陆打击，编队指挥", figures: "满载约 1.3 万吨，112 单元垂发", note: "2026-03 在央视《新闻联播》亮相；此前 8 艘首批 055 全部在北海与南海。", conf: "confirmed", src: "联合早报 2026-03-11", url: "https://www.zaobao.com.sg/news/china/story20260311-8716190", img: "pla-t055" },
  { id: "t052d", name: "052D / 052C 型驱逐舰", cat: "舰艇", units: ["etn-dd3", "etn-dd6"], deploy: "浙江舟山（定海）等", mission: "区域防空、对海打击；联合利剑-2024A 披露 052C 参演", figures: "东部战区海军约 11 艘 052D（舷号 131–135、154–159）及 052C 若干（各来源数字不一）", conf: "reported", src: "中文维基东部战区海军", url: ZH_ETN(), img: "pla-t052d" },
  { id: "t054a", name: "054A / 056A 护卫舰", cat: "舰艇", units: ["etn-ff8"], deploy: "宁波、舟山一带", mission: "近海反潜、护航、海上封控与查证识别", figures: "东部战区 054A 约 11–20 艘（来源不一）", conf: "unverified", src: "知乎 / 头条整理", url: "https://zhuanlan.zhihu.com/p/1984939828853367345", img: "pla-t054a" },
  { id: "t039", name: "039 系列常规潜艇", cat: "舰艇", units: ["etn-sub22", "etn-sub42"], deploy: "宁波大榭岛、象山", mission: "近海反舰、反潜与布雷", figures: "东部战区约 19 艘潜艇（中文维基）", conf: "reported", src: "中文维基东部战区海军", url: ZH_ETN(), img: "pla-t039a" },
  { id: "t075", name: "075 型两栖攻击舰（海南、广西、安徽）", cat: "舰艇", units: ["etn-amph"], deploy: "母港与战区隶属公开资料不一", mission: "立体登陆；2025-12 海南舰首次参加环台演习", figures: "约 4 万吨级，可搭载直升机与气垫登陆艇", conf: "reported", src: "英文维基 Type 075 / 央视", url: "https://en.wikipedia.org/wiki/Type_075_landing_helicopter_dock", img: "pla-t075" },
  { id: "t071", name: "071 型船坞登陆舰 / 072、073 登陆舰 / 726 型气垫艇", cat: "舰艇", units: ["etn-lst"], deploy: "福建、舟山沿海", mission: "与陆军两栖旅联合装卸载、泛水编波、抢滩", figures: "东部战区海军约有船坞登陆舰 3 艘、登陆舰 16 艘（中文维基）", conf: "reported", src: "中文维基东部战区海军 / 央视 2024-08", url: ZH_ETN(), img: "pla-t071" },
  { id: "carrier", name: "航母编队（山东舰、辽宁舰参加环台演习；福建舰已入列）", cat: "舰艇", units: ["etc-navy-hq"], deploy: "不属东部战区海军常驻；演习时前出台岛以东", mission: "区域制空、对海突击（2023-04、2024-10、2025-04 山东舰/辽宁舰参演）", figures: "福建舰 2025-11-05 在三亚入列", conf: "confirmed", src: "央视 2026-01-04 / 英文维基 Fujian", url: "https://en.wikipedia.org/wiki/Chinese_aircraft_carrier_Fujian", img: "pla-shandong" },
  { id: "t076", name: "076 型两栖攻击舰（四川舰，试验中）", cat: "舰艇", units: [], deploy: "尚未交付", mission: "电磁弹射起降无人作战机", figures: "2024-12 下水，2026-10 首次弹射起降，预计 2027 年交付（Janes，英文维基转引）", conf: "reported", src: "英文维基 Type 076", url: "https://en.wikipedia.org/wiki/Type_076_amphibious_assault_ship" },

  // ---------- 无人与保障 ----------
  { id: "uav", name: "无人侦察机第 137 旅 / 陆军无人机连 / 无人战车", cat: "无人与保障", units: ["b73-uav", "b71-art", "eta-uav"], deploy: "福建泉州（惠安）等；71 集团军炮兵旅下属无人机连在宁波象山一带训练", mission: "侦察、校射、引导远程火力；2026-07 央视片段显示「机器狼」无人战车参与抢滩演练", figures: "—", conf: "reported", src: "上報 / 央视军事 2026-07-31", url: "https://www.bilibili.com/video/BV17W3b6zEgG/" },
  { id: "shuiqiao", name: "「水桥」栈桥式登陆驳船", cat: "无人与保障", units: [], deploy: "首组 3 艘 2025-03 在湛江海滩试验；是否编入东部战区、母港在何处公开资料不明", mission: "外界认为用于后续梯队卸载重装备（可组成约 820 米栈桥）", figures: "水桥-110/-135/-185 三型；单艘桥宽约 6 米（美国海军战争学院研究）", note: "外界研判，中国政府未公布。", conf: "reported", src: "USNWC CMSI Note 14 / Erickson", url: "https://www.andrewerickson.com/2025/04/chinas-secret-weapon-for-taiwan-invasion-meet-the-shuiqiao-bridge-barges/" },
  { id: "roro", name: "动员民用滚装船（RO-RO）", cat: "无人与保障", units: [], deploy: "沿海省份港口", mission: "外界称 PLA 在两栖演练中使用民用滚装船运送后续梯队", figures: "—", note: "美国印太司令部法律报告的说法，中国政府的表述为「国防动员」属各国通行做法。", conf: "reported", src: "Washington Times 2025-03 引 INDOPACOM", url: "https://www.washingtontimes.com/news/2025/mar/20/chinese-military-shows-taiwan-invasion-barges/" },
];

function SHANGBAO() { return "https://today.line.me/tw/v3/article/0MEZoyj"; }
function ZH_AF() { return "https://zhuanlan.zhihu.com/p/1914354560249624328"; }
function ZH_ETA() { return "https://zh.wikipedia.org/zh-hans/%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E8%A7%A3%E6%94%BE%E5%86%9B%E4%B8%9C%E9%83%A8%E6%88%98%E5%8C%BA%E7%A9%BA%E5%86%9B"; }
function ZH_ETN() { return "https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E6%B5%B7%E8%88%B0%E9%98%9F"; }

export const PLA_WEAPON_CATS: WeaponCat[] = ["导弹", "火箭炮与炮兵", "两栖与装甲", "防空", "航空", "舰艇", "无人与保障"];
