// ============ 第七批：东部战区基地 / 机场 / 港口 / 驻地 与 武器部署 ============
// 取材：中文维基「东部战区空军 / 海军 / 陆军」「火箭军第六十一基地」、Heritage Foundation 2026-01 附录 E、
// 日本防卫省防卫研究所 RMR0606（2024-11）与 Commentary 425（2026-03）、美国空军大学 CASI、FAS《原子科学家公报》2025、
// 美国陆军 TRADOC「Red Diamond」2025-07、美国海军战争学院 CMSI 报告、Mitchell Institute（经路透 2026-03-27）、
// 纽约时报（经《台北时报》转引 2025-10-01）、央视/新华社/国防部网。
//
// 边界与口径（与 docs/WORDING.md 一致）：
// 1. 中国政府不公布装备的具体部署地点（国防部 2020-10：「事关军事秘密」）。本表是公开资料整理，不是官方清单。
// 2. 只写到县市级；不收录部队代号、街道门牌、坐标、连营级位置与作战细节。
// 3. 各来源互相矛盾处标 unverified 并在 deploy 中写明「来源不一」，不替任何一方抹平。
// 4. 「外界称 / 美方称 / 台方称」的判断保持原归属，不当作中国政府的说法。
import type { Confidence } from "./core";

export type BaseKind = "空军机场" | "火箭军旅" | "海军基地·港口" | "陆军驻地·训练" | "海警" | "无人与保障";

export interface PlaBase {
  id: string;
  kind: BaseKind;
  name: string;
  prov: string;
  city: string; // 县市级
  parent: string; // 上级（基地 / 战区军种）
  units: string[]; // 驻扎部队（番号 + 称谓）
  unitIds?: string[]; // 对应 PLA_UNITS 的 id
  weapons: string[]; // 武器标签（用于「按武器查基地」）
  weaponNote: string; // 武器与数量的公开说法
  role: string; // 担负任务
  deploy: string; // 部署与设施的公开情况
  change: string; // 近十年变化
  conf: Confidence;
  src: string;
  url?: string;
  img?: string;
}

const ZH_ETA = "https://zh.wikipedia.org/zh-hans/%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E8%A7%A3%E6%94%BE%E5%86%9B%E4%B8%9C%E9%83%A8%E6%88%98%E5%8C%BA%E7%A9%BA%E5%86%9B";
const ZH_ETN = "https://zh.wikipedia.org/zh-hans/%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E8%A7%A3%E6%94%BE%E5%86%9B%E4%B8%9C%E9%83%A8%E6%88%98%E5%8C%BA%E6%B5%B7%E5%86%9B";
const ZH_61 = "https://zh.wikipedia.org/zh-hans/%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E8%A7%A3%E6%94%BE%E5%86%9B%E7%81%AB%E7%AE%AD%E5%86%9B%E7%AC%AC%E5%85%AD%E5%8D%81%E4%B8%80%E5%9F%BA%E5%9C%B0";
const ZH_MC = "https://zh.wikipedia.org/zh-cn/%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E8%A7%A3%E6%94%BE%E5%86%9B%E6%B5%B7%E5%86%9B%E9%99%86%E6%88%98%E9%98%9F";
const ZHIHU_AF = "https://zhuanlan.zhihu.com/p/1914354560249624328";
const ZHIHU_HF = "https://www.zhihu.com/question/1930396627140605576/answer/1932051635145798127";
const HERITAGE = "https://www.heritage.org/tidalwave/appendices/appendix-e-plaaf-top-tier-bases-taiwan-contingency";
const REUTERS_J6 = "https://www.reuters.com/world/china/china-stations-jets-turned-drones-bases-near-taiwan-strait-report-says-2026-03-27/";
const NEWSWEEK_J6 = "https://www.newsweek.com/china-deploying-fighter-jets-turned-drones-near-taiwan-11760411";
const NIDS425 = "https://www.nids.mod.go.jp/english/publication/commentary/pdf/commentary425e.pdf";
const NIDS_RMR = "https://www.mod.go.jp/asdf/meguro/center/document/RMR0606.pdf";
const AVIATIONIST = "https://theaviationist.com/2025/09/17/china-j-6-drone-conversion/";
const MWM = "https://militarywatchmagazine.com/article/china-j20a-elite-unit-taiwan";
const EN_PLARF = "https://en.wikipedia.org/wiki/People%27s_Liberation_Army_Rocket_Force";
const FAS = "https://www.tandfonline.com/doi/full/10.1080/00963402.2025.2467011";
const NYT_TT = "https://www.taipeitimes.com/News/taiwan/archives/2025/10/01/2003844729";
const TRADOC = "https://g2webcontent.z2.web.core.usgovcloudapi.net/OEE/Red%20Diamond/22JUL2025_RD_PLA_ACAB_Roth.pdf";
const USNWC = "https://digital-commons.usnwc.edu/cgi/viewcontent.cgi?article=1019&context=cmsi-maritime-reports";
const REDTSAI = "https://redtsai.blogspot.com/2019/12/blog-post.html";
const NAMU = "https://ja.namu.wiki/w/%EB%8F%99%ED%95%B4%ED%95%A8%EB%8C%80";
const JAMES_RF = "https://jamestown.org/evolving-missions-and-capabilities-of-the-pla-rocket-force-implications-for-taiwan-and-beyond/";
const XINHUA_1231 = "http://www.news.cn/milpro/20251231/7a9ea6caac034f9d829a63b182babac0/c.html";

export const PLA_BASES: PlaBase[] = [
  // =====================================================================
  // 一、空军：上海基地（东部战区空军）
  // =====================================================================
  {
    id: "af-wuhu", kind: "空军机场", name: "芜湖（湾里）机场", prov: "安徽", city: "芜湖", parent: "空军上海基地",
    units: ["空军第 9 旅（「王海大队」所在旅）"], unitIds: ["eta-b9"],
    weapons: ["歼-20"], weaponNote: "歼-20A；Janes 曾确认编号 62001 的歼-20 归属该旅。旅内机数无官方数字，社区估计为数十架。",
    role: "战备值班、夺取制空权；2019 年起承担歼-20 改装训练与人才培养，成为空军「新机人才储备基地」（央视 2024-02）。",
    deploy: "皖南腹地的纵深基地，不在海岸线上；Heritage 称其为「歼-20/歼-16 纵深枢纽」之一。",
    change: "2019 年成为全军首个整建制列装歼-20 的作战旅；2016 年前为原南京军区空军的歼击机部队。",
    conf: "confirmed", src: "央视 / 中文维基 / Heritage 2026-01", url: HERITAGE, img: "pla-j20",
  },
  {
    id: "af-changxing", kind: "空军机场", name: "长兴机场", prov: "浙江", city: "湖州（长兴）", parent: "空军上海基地",
    units: ["空军第 8 旅（「神勇大队」所在旅）"], unitIds: ["eta-b8"],
    weapons: ["歼-20"], weaponNote: "歼-20A（中文维基）；早期版本曾记为歼-10A 混编，已过时。",
    role: "夺取制空权；央视以「踹门」形容歼-20 的任务。",
    deploy: "太湖南岸；Heritage 判断 2023 年起有歼-20 活动。",
    change: "2016 年后换装歼-20；与第 9 旅一起构成东部战区歼-20 的核心。",
    conf: "reported", src: "中文维基东部战区空军 / Heritage", url: ZH_ETA, img: "pla-j20",
  },
  {
    id: "af-jiaxing", kind: "空军机场", name: "嘉兴机场 / 如皋机场（来源不一）", prov: "浙江 / 江苏", city: "嘉兴 / 南通（如皋）", parent: "空军上海基地",
    units: ["空军第 7 旅"], unitIds: ["eta-b7"],
    weapons: ["歼-16"], weaponNote: "歼-16 多用途战斗机。",
    role: "多用途对海对空突击；央视以「重拳效应」形容歼-16。",
    deploy: "来源不一：Heritage 与 2019 年前版本写嘉兴，近期中文维基写江苏如皋。嘉兴机场为军民合用，Heritage 称跑道约 3,400 米。",
    change: "2017 年起歼-16 陆续列装东部战区。",
    conf: "unverified", src: "中文维基 / Heritage", url: HERITAGE, img: "pla-j16",
  },
  {
    id: "af-chongming", kind: "空军机场", name: "崇明（长江）机场", prov: "上海", city: "上海（崇明）", parent: "空军上海基地",
    units: ["空军第 78 旅"], unitIds: ["eta-b78"],
    weapons: ["歼-16"], weaponNote: "歼-16。",
    role: "长江口与东海北部方向空防、对海突击。",
    deploy: "长江口岛上机场，是上海方向的前沿战位之一。",
    change: "2017 年后换装歼-16。",
    conf: "reported", src: "中文维基东部战区空军", url: ZH_ETA, img: "pla-j16",
  },
  {
    id: "af-jianqiao", kind: "空军机场", name: "杭州笕桥机场", prov: "浙江", city: "杭州", parent: "空军上海基地",
    units: ["空军第 83 旅（「钱江飞豹」）"], unitIds: ["eta-b83"],
    weapons: ["歼-16", "歼轰-7A"], weaponNote: "来源不一：近期中文维基与知乎写歼-16；Heritage 与旧资料写歼轰-7A（正在退役）。",
    role: "对海突击与防空；机场为军民合用，Heritage 称跑道约 3,200 米。",
    deploy: "传统「飞豹」部队驻地，装备可能处于由歼轰-7A 向歼-16 过渡的阶段。",
    change: "歼轰-7 系列逐步退役；这是十年间「机型更替」最典型的旅之一。",
    conf: "unverified", src: "中文维基 / 知乎 / Heritage", url: ZHIHU_AF, img: "pla7-jh7",
  },
  {
    id: "af-yiwu", kind: "空军机场", name: "义乌机场（来源不一）", prov: "浙江", city: "金华（义乌）", parent: "空军上海基地",
    units: ["驻义乌某旅（知乎整理）"],
    weapons: ["歼轰-7A"], weaponNote: "知乎整理称为混编歼轰-7A 与少量歼轰-7，且歼轰-7 可能已退完。",
    role: "对海突击。",
    deploy: "仅见社区整理，无第二来源印证。",
    change: "歼轰-7 退役过程中的编制待定。",
    conf: "unverified", src: "知乎 2025-12", url: ZHIHU_AF, img: "pla7-jh7",
  },
  {
    id: "af-lianyungang", kind: "空军机场", name: "连云港（白塔埠）机场", prov: "江苏", city: "连云港", parent: "空军上海基地",
    units: ["空军第 95 旅（「淮海利剑」）"], unitIds: ["eta-b95"],
    weapons: ["歼-11B"], weaponNote: "歼-11B 重型歼击机（知乎：东部战区约 30 余架）。",
    role: "黄海与东海北部空防。",
    deploy: "位于战区最北端，面向黄海。",
    change: "旧式歼-7/歼-8 退役后以歼-11B 为主力。",
    conf: "reported", src: "中文维基 / 知乎", url: ZH_ETA, img: "pla7-j11b",
  },
  {
    id: "af-anqing", kind: "空军机场", name: "安庆（天柱山）机场", prov: "安徽", city: "安庆", parent: "空军第 10 轰炸机师",
    units: ["空军第 28 团（第 10 轰炸机师）"], unitIds: ["eta-bomber10"],
    weapons: ["轰-6K"], weaponNote: "轰-6K；知乎：东部战区空军有 2 个轰-6K 团；全师估计 60 余架轰炸机（社区估算）。",
    role: "远程对海对陆打击。2024-10「联合利剑-2024B」东部战区公布挂载实弹的轰-6K 协同航母编队；2025-04 官方画面中出现挂载「鹰击-21」的轰-6K（The Diplomat 的外界分析）。",
    deploy: "皖西南，位于长江北岸，远离海岸线。",
    change: "2016 年前归原南京军区空军；十年间由「飞行师」改为轰炸机师+团，换装轰-6K。",
    conf: "reported", src: "中文维基 / 央视 / The Diplomat 2025-04", url: ZH_ETA, img: "pla-h6k",
  },
  {
    id: "af-luhe", kind: "空军机场", name: "南京六合（马鞍）与六安一带", prov: "江苏 / 安徽", city: "南京 / 六安", parent: "空军第 10 轰炸机师",
    units: ["空军第 29 团（轰-6H）", "空军第 30 团（轰-6M、无侦-8）"],
    weapons: ["轰-6H/6M", "无侦-8"], weaponNote: "轰-6H、轰-6M 与无侦-8 无人侦察机（中文维基）；团与驻地对应关系来源不一。",
    role: "对海攻击与战场侦察。",
    deploy: "来源之间团的驻地对应关系互相矛盾（六合 / 六安 / 安庆）。",
    change: "部分轰-6 型逐步由轰-6K 取代。",
    conf: "unverified", src: "中文维基", url: ZH_ETA, img: "pla-h6k",
  },
  {
    id: "af-wuxi", kind: "空军机场", name: "无锡（硕放）机场", prov: "江苏", city: "无锡", parent: "空军第 26 特种机师",
    units: ["空军第 26 特种机师（预警机团）"], unitIds: ["eta-aew26"],
    weapons: ["空警-2000", "空警-500"], weaponNote: "空警-2000、空警-200、空警-500；知乎：东部战区约 20 余架预警机、20 余架电子战机。",
    role: "空中预警与指挥引导，为歼击机、轰炸机和舰艇编队提供统一态势。",
    deploy: "军民合用机场；空警-500 另一驻地见九江。",
    change: "2016 年以来预警机列装数量显著增长，空警-500 成为多个团的标配。",
    conf: "reported", src: "中文维基 / 知乎", url: ZH_ETA, img: "pla7-kj2000",
  },
  {
    id: "af-jiujiang", kind: "空军机场", name: "九江（庐山）机场与苏州光福", prov: "江西 / 江苏", city: "九江 / 苏州", parent: "空军第 26 特种机师",
    units: ["预警机（空警-500）与侦察机（歼侦-8F）单位"],
    weapons: ["空警-500", "歼侦-8F"], weaponNote: "空警-500；歼侦-8F、歼-8FR 侦察机团（知乎，少量歼-11A）。",
    role: "预警与电子侦察。",
    deploy: "中文维基导航列有「九江庐山」「苏州光福」；具体单位对应关系来源不一。",
    change: "侦察机团逐步以无人机和预警机补充。",
    conf: "unverified", src: "中文维基 / 知乎", url: ZH_ETA, img: "pla7-kj2000",
  },

  // =====================================================================
  // 二、空军：福州基地
  // =====================================================================
  {
    id: "af-wuyishan", kind: "空军机场", name: "武夷山机场", prov: "福建", city: "南平（武夷山）", parent: "空军福州基地",
    units: ["空军第 41 旅（「闽赣尖刀」）"], unitIds: ["eta-b41"],
    weapons: ["歼-20"], weaponNote: "2023 年后期卫星影像显示 6 架歼-20（CASI/Janes 评估）；2026-05 外媒称已换装升级型歼-20A。",
    role: "闽赣方向空防，兼顾台海方向值班；与福建沿海一线机场形成纵深。",
    deploy: "福建北部内陆，属 Heritage 所称「纵深歼-20 枢纽」。",
    change: "2008 年起由歼-7 换装歼-11（Military Watch）→ 2023 年换装基本型歼-20 → 2026 年外媒称升级到歼-20A。该旅的列装顺序反映「纵深基地先换装隐身机」的节奏。",
    conf: "reported", src: "Military Watch 2026-05 / Heritage", url: MWM, img: "pla-j20",
  },
  {
    id: "af-quzhou", kind: "空军机场", name: "衢州机场", prov: "浙江", city: "衢州", parent: "空军福州基地",
    units: ["空军第 85 旅"], unitIds: ["eta-b85"],
    weapons: ["苏-30MKK", "歼-16D", "歼-20"], weaponNote: "来源不一：Heritage、知乎写苏-30MKK 与少量歼-16D；近期中文维基写歼-20A。国防部 2020 年对「歼-20 现身衢州」的回应是部署地点事关军事秘密。",
    role: "对海突击与电子战；Heritage 引社区资料称该机场有加固地下机库。",
    deploy: "浙西内陆。",
    change: "2017 年前后以苏-30MKK 为主；可能处于向歼-20 换装的过程中。",
    conf: "unverified", src: "Heritage / 知乎 / 中文维基 / 国防部 2020-10", url: HERITAGE, img: "pla7-su30",
  },
  {
    id: "af-nanchang", kind: "空军机场", name: "南昌（向塘）机场", prov: "江西", city: "南昌", parent: "空军福州基地",
    units: ["空军第 40 旅（「杜凤瑞大队」所在旅）"], unitIds: ["eta-b40"],
    weapons: ["歼-16"], weaponNote: "歼-16；社区百科称约 70 架（单一来源，仅作参考）。",
    role: "多用途突击；杜凤瑞大队是东部战区首批列装歼-16 的单位之一（2017-07 起）。",
    deploy: "赣北，纵深基地。",
    change: "2017 年歼-16 首批换装部队；此后成为东部战区歼-16 的「母队」。",
    conf: "reported", src: "中文维基 / 搜狐 2025-08 / Heritage", url: HERITAGE, img: "pla-j16",
  },
  {
    id: "af-shantou", kind: "空军机场", name: "汕头（外砂）机场", prov: "广东", city: "汕头", parent: "空军福州基地",
    units: ["空军第 25 旅"], unitIds: ["eta-b25"],
    weapons: ["歼-10C", "歼-10S"], weaponNote: "歼-10C/歼-10S（Heritage）；知乎称东部战区歼-10C 约 30 余架。",
    role: "台湾海峡南段空防。MIAS 2022 年报告把它列为面向海峡的五个「前沿加固机场」之一。",
    deploy: "地处广东，但行政隶属东部战区空军福州基地。外界预计未来可能部署空警-500。",
    change: "歼-7E 退役后换装歼-10C。",
    conf: "reported", src: "Heritage / MIAS 2022（经 The Aviationist）", url: AVIATIONIST, img: "pla7-j10c",
  },

  // ---- 福建沿海「前沿环」 ----
  {
    id: "af-longtian", kind: "空军机场", name: "福清（龙田）机场", prov: "福建", city: "福州（福清）", parent: "空军福州基地",
    units: ["歼-16 与无人机单位（外界分析，番号未公开）"],
    weapons: ["歼-16", "歼-6W 无人机"], weaponNote: "外界称：歼-16 与歼-6W 同机坪停放（日本防研所 Commentary 425，卫星影像）。",
    role: "公开资料不标注任务；外界称该机场是面向海峡最近的空军机场之一，约 3,000 米跑道。",
    deploy: "日本防研所称：2020-02 起持续改扩建，新增加固机库、弹药库与监视设施，机坪大幅扩大（Heritage：至 2022 年前后基本完成）。MIAS 2022 与 Heritage 均称其为「永久性持续作战」设施。",
    change: "2020 年起大规模改造；2026-03 卫星图像显示机坪上有成排歼-6W 无人机。",
    conf: "reported", src: "日本防卫研究所 Commentary 425 / Heritage / Reuters 2026-03", url: NIDS425, img: "pla-j16",
  },
  {
    id: "af-huian", kind: "空军机场", name: "惠安（罗城）机场", prov: "福建", city: "泉州（惠安）", parent: "空军福州基地 / 陆军",
    units: ["歼-6W 无人机（外界分析）", "第 73 集团军陆航第 73 旅（场站共用，来源不一）"], unitIds: ["b73-av", "b73-uav"],
    weapons: ["歼-6W 无人机", "直升机", "无人侦察机"], weaponNote: "Mitchell Institute 2026-02：福建沿海 5 个机场与广东 1 个机场合计 200 架以上歼-6 改装无人机（外界估算）。",
    role: "外界称用于前沿机群、无人机与陆航起降；陆军方面见 73 集团军陆航旅与无人侦察机第 137 旅。",
    deploy: "Heritage：约 2,700 米跑道，2020 年后新增机坪与加固机库。",
    change: "2020 年起扩建；2022 年底陆军新编无人侦察机第 137 旅（台湾学者开源分析）与陆航旅共用场站。",
    conf: "reported", src: "Heritage / Mitchell Institute（Reuters）/ 上報 温约瑟", url: REUTERS_J6, img: "pla-z10",
  },
  {
    id: "af-shuimen", kind: "空军机场", name: "宁德（水门）机场", prov: "福建", city: "宁德", parent: "空军福州基地",
    units: ["歼-10、苏-30MKK 活动（MIAS 2022）"],
    weapons: ["苏-30MKK", "歼-10", "红旗-9"], weaponNote: "MIAS：周边通常有红旗-9 与 S-300 防空。",
    role: "海峡北段前沿机场。",
    deploy: "山顶机场，约 2,400 米以上跑道（Heritage）。",
    change: "2018–2022 年间加固机库与弹药库持续增加（MIAS 影像对照）。",
    conf: "reported", src: "MIAS 2022（The Aviationist）/ Heritage", url: AVIATIONIST, img: "pla-hq9",
  },
  {
    id: "af-zhangzhou", kind: "空军机场", name: "漳州（龙溪）机场", prov: "福建", city: "漳州", parent: "空军福州基地",
    units: ["歼-7、歼-10 活动（MIAS 2022）"],
    weapons: ["歼-10", "歼-7"], weaponNote: "外界称为 2020 年后新增加固机库与机坪的三个机场之一。",
    role: "海峡南段与巴士海峡方向。",
    deploy: "Heritage：2020 年起跑道、机坪与加固掩体持续施工。",
    change: "2020 年起扩建。",
    conf: "reported", src: "Heritage / MIAS 2022", url: HERITAGE, img: "pla7-j10c",
  },
  {
    id: "af-uav", kind: "无人与保障", name: "空军无人机攻击旅（福州基地）", prov: "福建 / 江西 / 广东", city: "龙岩（连城）、福州（义序）、南平（武夷山）、吉安、梅州（兴宁）", parent: "东部战区空军",
    units: ["无人机攻击旅（中文维基）"], unitIds: ["eta-uav"],
    weapons: ["歼-6W 无人机"], weaponNote: "Mitchell Institute 2026-02：福建 5 个机场（福州、惠安、龙田、义序、连城）与广东兴宁共 6 处；估计 200 架以上在台湾海峡沿岸，全国改装 500 架以上（外界估算）。",
    role: "无人机对海对陆突击；展板说明称该机「可用作攻击机，也可用作飞行员、防空炮、导弹与雷达操作员的训练靶机」。",
    deploy: "2025-09 长春航展上，国防部网站发布的照片中展出了「歼-6 无人机」，展板称其由歼-6 战斗机改装、取消机炮、加装自动飞控和地形匹配导航（路透转述）。日本防研所认为部署模式更像「前沿机场 + 后方集散」的补给关系。",
    change: "2013 年前后起开始改装（Newsweek）；MIAS 估 2022 年有 580 架；2026 年前沿集中度明显提高。",
    conf: "reported", src: "Reuters 2026-03-27 / Newsweek / 日本防研所 / MIAS", url: NEWSWEEK_J6, img: "pla7-jh7",
  },

  // =====================================================================
  // 三、海军航空兵（东部战区海军）
  // =====================================================================
  {
    id: "navair-feidong", kind: "空军机场", name: "肥东（西山驿）机场", prov: "安徽", city: "合肥（肥东）", parent: "东部战区海军",
    units: ["海军航空兵第 4 师（「海空雄鹰」团）"], unitIds: ["etn-air4"],
    weapons: ["苏-30MK2", "歼-10AH"], weaponNote: "知乎整理：混编苏-30MK2 与歼-10AH。",
    role: "东海方向巡航、对海突击。",
    deploy: "位于皖中，距海较远。",
    change: "海军航空兵由「师—团」转为「旅」的改编尚未见完整公开材料。",
    conf: "unverified", src: "中文维基 / 知乎", url: ZHIHU_AF, img: "pla7-su30",
  },

  // =====================================================================
  // 四、火箭军第 61 基地
  // =====================================================================
  {
    id: "rf-hq", kind: "火箭军旅", name: "第 61 基地司令部", prov: "安徽", city: "黄山", parent: "火箭军",
    units: ["火箭军第 61 基地"], unitIds: ["base61"],
    weapons: ["东风系列（统管）"], weaponNote: "辖 611–617 旅（618 旅 2020 年新编，属性待核实）；另有训练团、测试旅与无人机团。CASI 称其为军级领导级基地。",
    role: "东部战区方向的导弹部队指挥与保障。日本防研所：2022-08 与 2024-05 围台演习中第 61 基地在东部战区司令部之下参演。",
    deploy: "火箭军共 9 个基地：61–66 为作战基地、67 核弹头、68 工程、69 训练与试验。CASI：第 61 基地另设一个负责无人机的团。",
    change: "2016–2017：第二炮兵第 52 基地 → 2017-04-18 调整组建第 61 基地；旅番号由 8xx 改为 611–617。",
    conf: "reported", src: "CASI（经日本防研所 RMR0606）/ 中文维基 / Jamestown", url: NIDS_RMR, img: "pla-df21",
  },
  {
    id: "rf-611", kind: "火箭军旅", name: "611 旅（池州青阳）", prov: "安徽", city: "池州（青阳）", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 611 旅"], unitIds: ["b61-611"],
    weapons: ["东风-26", "东风-21A"], weaponNote: "FAS 2025：2021 年起该旅接入东风-26；全军东风-26 发射车约 250 具、分属 7 个旅（FAS 估算）；美国防部估导弹约 500 枚。2024-10 习近平视察时，Janes 数到 25 辆发射车。",
    role: "面向西太平洋方向的中程/中远程常规与两用导弹；外界称射程覆盖关岛（外界有「关岛快递」之称）。",
    deploy: "纽约时报（2025-09）：基地面积在数年内扩大约一倍，新增训练综合体、模拟隧道与约 36 个发射平台；FAS：2023 年开工、近完成的圆形营区在火箭军基地中罕见。距台约 700 公里。",
    change: "原为东风-21A 旅（前身为东风-3A 旅）；2021 起换装东风-26。习近平 2024-10 视察火箭军某旅，外界推断即该旅。",
    conf: "reported", src: "FAS 2025 / NYT（经《台北时报》）/ Janes 2025-01 / 中文维基", url: FAS, img: "pla-df21",
  },
  {
    id: "rf-612", kind: "火箭军旅", name: "612 旅（景德镇乐平）", prov: "江西", city: "景德镇（乐平）", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 612 旅"], unitIds: ["b61-612"],
    weapons: ["东风-21A"], weaponNote: "东风-21A；美方分析称可能换装东风-31AG（未证实）。",
    role: "中程导弹旅，外界认为主要对应西太平洋方向而非台湾本岛。",
    deploy: "赣东北。",
    change: "东风-21 逐步让位于东风-26：FAS 称东风-26 已「完全取代」东风-21 的核任务；美国防部称已停止组建专门的东风-21C 旅（Janes 转述）。",
    conf: "unverified", src: "CASI / Jamestown / FAS", url: JAMES_RF, img: "pla-df21",
  },
  {
    id: "rf-613", kind: "火箭军旅", name: "613 旅（上饶）", prov: "江西", city: "上饶", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 613 旅（「第一个常规导弹旅」）"], unitIds: ["b61-613"],
    weapons: ["东风-15B"], weaponNote: "东风-15B；日本防研所依据 2022-08-04 央视画面比对，认为该旅在宁德一带设有发射/训练场。公开估计射程约 750–800 公里。",
    role: "常规近程打击。Jamestown/CASI：日常对应台湾北部方向（外界研判）。",
    deploy: "旅部在上饶；日本防研所称其有一处位于福建宁德的使用场地（县市级公开比对）。",
    change: "2016 年前为二炮第一个传统短程弹道导弹旅；外界称可能向东风-17 换装。",
    conf: "reported", src: "日本防研所 RMR0606 / Jamestown 2025-07", url: NIDS_RMR, img: "pla-df16",
  },
  {
    id: "rf-614", kind: "火箭军旅", name: "614 旅（三明永安）", prov: "福建", city: "三明（永安）", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 614 旅"], unitIds: ["b61-614"],
    weapons: ["东风-17", "东风-11A"], weaponNote: "东风-11A → 东风-17（高超声速滑翔弹头；公开估计射程约 1,600–2,500 公里，来源不一）。CASI 称该旅 1997 年成立，是首个东风-11 旅；2018-08 起向东风-17 换装。",
    role: "常规中近程精确打击；日本防研所认为部分射程已覆盖日本方向（外界研判）。",
    deploy: "福建内陆；多数发射营在福建省内机动（社交媒体与研究者说法）。",
    change: "2018 年起由东风-11A 换装东风-17，是近十年「射程升级」的代表单位。",
    conf: "reported", src: "日本防研所（引 CASI）/ 中文维基 / 英文维基", url: EN_PLARF, img: "pla-df17",
  },
  {
    id: "rf-615", kind: "火箭军旅", name: "615 旅（梅州）", prov: "广东", city: "梅州", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 615 旅"], unitIds: ["b61-615"],
    weapons: ["东风-11A", "东风-17"], weaponNote: "东风-11A，射程约 600–700 公里；部分资料称在换装东风-17（未证实）。",
    role: "常规近程打击；Jamestown：对应台湾南部方向（外界研判）。",
    deploy: "地处广东，行政上归东部战区火箭军第 61 基地。",
    change: "2000 年代成军，为第二个东风-11 旅。",
    conf: "unverified", src: "中文维基 / Jamestown / 日本防研所", url: ZH_61, img: "pla-df16",
  },
  {
    id: "rf-616", kind: "火箭军旅", name: "616 旅（赣州）", prov: "江西", city: "赣州", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 616 旅"], unitIds: ["b61-616"],
    weapons: ["东风-15", "东风-17"], weaponNote: "现装备东风-15 系列；纽约时报称正为部署东风-17 做准备。",
    role: "常规近程打击，对应台湾南部方向（外界研判）。",
    deploy: "NYT：2020 年新场地开工，疫情期间清场平整，约 18 个月后基本完工；距台约 580–680 公里（来源两种说法）。",
    change: "2020 年前后新建营区，是东部战区火箭军近五年新增设施最明显的旅之一。",
    conf: "reported", src: "NYT（经《台北时报》2025-10-01）/ 思想坦克", url: NYT_TT, img: "pla-df16",
  },
  {
    id: "rf-617", kind: "火箭军旅", name: "617 旅（金华）", prov: "浙江", city: "金华", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 617 旅"], unitIds: ["b61-617"],
    weapons: ["东风-16", "东风-26"], weaponNote: "来源不一：中文维基、Jamestown 写东风-16（射程约 800 公里以上）；日本防研所依据央视 2022-08-04 画面称该旅驻地驶出的是东风-26 发射车。",
    role: "常规近程 / 两用中程打击；对应台湾北部方向（Jamestown，外界研判）。",
    deploy: "浙中。该旅装备型号是第 61 基地各旅中分歧最大的。",
    change: "原为第二个东风-16 旅；若日本防研所的判断成立，则近年已换装。",
    conf: "unverified", src: "日本防研所 RMR0606 / Jamestown / 中文维基", url: NIDS_RMR, img: "pla-df16",
  },
  {
    id: "rf-618", kind: "火箭军旅", name: "618 旅（南昌，待核实）", prov: "江西", city: "南昌", parent: "火箭军第 61 基地",
    units: ["火箭军第 61 基地 618 旅（2020 年新编，个别研究者称）"], unitIds: ["b61-618"],
    weapons: ["型号未知"], weaponNote: "台湾国防安全研究者推测为短程弹道导弹；英文维基备注「状态不确定」。",
    role: "不详。",
    deploy: "仅见个别研究者提及，日本防研所仅确认 611–617。",
    change: "若存在，则属 2020 年后新增。",
    conf: "unverified", src: "思想坦克 2025-10 / 英文维基", url: EN_PLARF,
  },
  {
    id: "rf-support", kind: "无人与保障", name: "第 61 基地训练团与无人机团", prov: "浙江", city: "衢州（江山）/ 金华（东阳，社交媒体说法）", parent: "火箭军第 61 基地",
    units: ["训练团（日本防研所：衢州江山）", "无人机团（社交媒体研究者称在东阳；CASI 称基地设有无人机团）"],
    weapons: ["无人机"], weaponNote: "无人机团用于对台战术侦察、目标定点与战果确认（外界分析）。",
    role: "新兵与短期课程训练；情报侦察与毁伤评估支持。",
    deploy: "无人机团所在县市来自社交媒体帖子，无官方或第二来源印证，标待核实；该帖称第 61 基地是 6 个作战基地中唯一设无人机团者。",
    change: "第 61 基地在火箭军作战基地中编成最完整、旅数最多。",
    conf: "unverified", src: "日本防研所 / X 帖文（@TheXiangYang）转引 CASI", url: NIDS_RMR,
  },

  // =====================================================================
  // 五、海军：东部战区海军（东海舰队）
  // =====================================================================
  {
    id: "navy-zhoushan", kind: "海军基地·港口", name: "舟山基地（定海）", prov: "浙江", city: "舟山（定海）", parent: "东部战区海军",
    units: ["驱逐舰第 3 支队", "驱逐舰第 6 支队", "作战支援舰第 2 支队", "侦测船大队", "勤务船大队", "扫雷舰第 9 大队（长涂）"],
    unitIds: ["etn-dd3", "etn-dd6", "etn-sup2"],
    weapons: ["055", "052D", "052C", "054A/056A", "903A 补给舰"], weaponNote: "中文维基 2026-07 版：3 支队「十驱五护」、6 支队「十一驱六护」；055 型 109 东莞、110 安庆于 2026 年亮相；052D 154–159（2017–2026）；903A 966 高邮湖、890 巢湖。",
    role: "水面主力母港，面向日本九州与台湾之间的水道；负责防空反导、对海打击、编队护卫与补给。",
    deploy: "舟山群岛岛屿屏蔽条件好、深水岸线长，是东海舰队军港最集中的地区（网易/中国网旧资料）。",
    change: "2016 年前后 3、6 支队共约 8 艘驱逐舰（4 艘现代级、4 艘 052C）；2026 年中文维基列东部战区海军驱逐舰约 21 艘、护卫舰约 45 艘（维基口径，非官方）。",
    conf: "reported", src: "中文维基东部战区海军 2026-07 / 联合早报 2026-03", url: ZH_ETN, img: "pla7-t052c",
  },
  {
    id: "navy-daxie", kind: "海军基地·港口", name: "宁波大榭岛 / 象山（潜艇基地）", prov: "浙江", city: "宁波", parent: "东部战区海军",
    units: ["潜艇第 22 支队（大榭岛）", "潜艇第 42 支队（象山）"], unitIds: ["etn-sub22", "etn-sub42"],
    weapons: ["039A/B 元级", "基洛级"], weaponNote: "日文 Namu 整理：22 支队 039A 4 艘（330–333）+ 039B 6 艘（334–339）；42 支队基洛级 877EKM 2 艘（364、365）+ 636 型 2 艘（366、367）。中文维基：东部战区海军潜艇约 19 艘。",
    role: "近海反舰、反潜与布雷。",
    deploy: "宁波象山港内水深可达二十米以上（网易 2026-08）；东部战区海军公开序列中的潜艇以常规动力为主。",
    change: "2010 年代引进的基洛级与国产宋级逐步由 039A/B 取代。",
    conf: "reported", src: "中文维基东部战区海军 / Namu / 网易", url: ZH_ETN, img: "pla-t039a",
  },
  {
    id: "navy-hq", kind: "海军基地·港口", name: "东部战区海军机关（宁波东钱湖）", prov: "浙江", city: "宁波（东钱湖）", parent: "东部战区",
    units: ["东部战区海军（东海舰队）"], unitIds: ["etc-navy-hq"],
    weapons: ["全舰队统管"], weaponNote: "中文维基：东部战区海军舰艇 100 余艘，含两栖攻击舰 3 艘、驱逐舰 21 艘、护卫舰 45 艘、潜艇 19 艘、船坞登陆舰 3 艘、登陆舰 16 艘、扫雷舰 13 艘、综合补给舰 3 艘（维基口径，非官方）。",
    role: "海上战役力量的建设与指挥，下辖上海、舟山、福建三个基地；官方仍沿用「东海舰队」称呼海上力量。",
    deploy: "20 世纪 70 年代由上海迁驻宁波，2004 年前后基本完成（网易 2026-08）。",
    change: "2016 年以东海舰队机关为基础改称东部战区海军；舰队不常驻航母，2023–2025 年山东舰、辽宁舰曾以参演形式出现在台岛以东。",
    conf: "reported", src: "中文维基 / 网易 2026-08", url: ZH_ETN, img: "pla7-ningbo",
  },
  {
    id: "navy-shanghai", kind: "海军基地·港口", name: "上海基地（虬江码头 / 吴淞）", prov: "上海", city: "上海", parent: "东部战区海军",
    units: ["登陆舰第 5 支队", "护卫舰与扫雷舰大队（吴淞）"], unitIds: ["etn-lst", "etn-amph"],
    weapons: ["071 型", "072 型", "075 型", "726 气垫艇"], weaponNote: "中文维基 2026-07：071 型 3 艘（988 沂蒙山 2016、980 龙虎山 2018、986 四明山 2020）；072A/B 7 艘；072III 5 艘；073A 4 艘；075 型 32 广西（2021）、33 安徽（2022）列在该支队名下（与其他资料的母港说法不一，标待核实）。",
    role: "与陆军两栖旅、海军陆战队联合装卸载、泛水编波、抢滩与后续梯队投送；2025-12 海南舰首次参加环台演习（东部战区画面）。",
    deploy: "两栖攻击舰母港与隶属在公开资料中不一致，不作确定表述。",
    change: "2016 年起 071 与 072A 批量入列，2021 年 075 入列；十年间两栖舰艇的「大型化」和「标准化」是海军最明显的变化。",
    conf: "unverified", src: "中文维基东部战区海军 / 央视", url: ZH_ETN, img: "pla7-t072",
  },
  {
    id: "navy-fujian", kind: "海军基地·港口", name: "福建基地（宁德三都澳 / 厦门水警区）", prov: "福建", city: "宁德 / 厦门", parent: "东部战区海军",
    units: ["护卫舰第 15 支队（「海峡尖刀」，宁德三都澳）", "护卫舰第 16 支队（厦门）"],
    weapons: ["056A", "054A", "037II"], weaponNote: "Namu 整理：15 支队 056A 约 5–6 艘（640–643 等）；16 支队 054A 2 艘、056A 3 艘与 037II 2 艘。舷号与数量均为非官方整理，标待核实。",
    role: "海峡一线护卫舰与近岸警戒；与海警一起承担海上查证识别与封控科目（演训科目表述）。",
    deploy: "福建基地是副军级，驻宁德；下辖宁德与厦门水警区。",
    change: "056A 2013–2020 年间大量入列，替代老式 053H 系列。",
    conf: "unverified", src: "Namu / 中文维基 / 旧版资料", url: NAMU, img: "pla7-t056",
  },
  {
    id: "navy-mc", kind: "海军基地·港口", name: "海军陆战队第 3 旅（晋江）与第 4 旅（揭阳）", prov: "福建 / 广东", city: "泉州（晋江）/ 揭阳", parent: "东部战区海军",
    units: ["海军陆战队第 3 旅", "海军陆战队第 4 旅", "（中文维基另列）海军陆战队第 188 旅，隶属东部战区"], unitIds: ["etn-mc3", "etn-mc4"],
    weapons: ["05 式两栖车族", "PLZ-07B", "轮式突击车"], weaponNote: "ZBD-05、ZTD-05、PLZ-07、ZBL-09、ZTL-11、猛士等（台方国防译粹整理）；各旅取消团一级，由旅直接指挥合成营。",
    role: "夺取滩头、首批登陆；与陆军 4 个两栖合成旅、登陆舰支队配合。",
    deploy: "第 3 旅由原福建省军区海防第十三师改编，第 4 旅由原南京军区海防第十一旅改编后移驻广东揭阳。",
    change: "2017 年海军陆战队由 2 个旅扩至 8 个旅，约 2 万人由陆军转隶；2023-01 又有 3 个陆军旅转隶陆战队（不在东部战区）；东部战区新列第 188 旅，尚无第二来源印证。",
    conf: "reported", src: "中文维基 / 台方国防译粹 2019-05 / 新浪（转引美国《中国简报》）", url: ZH_MC, img: "pla-marines",
  },

  // =====================================================================
  // 六、陆军：驻地与训练场
  // =====================================================================
  {
    id: "army-hangzhou", kind: "陆军驻地·训练", name: "杭州一带：72 集团军两栖合成旅", prov: "浙江", city: "杭州 / 湖州", parent: "第 72 集团军",
    units: ["合成第 5 旅（两栖）", "合成第 124 旅（两栖）"], unitIds: ["b72-5", "b72-124"],
    weapons: ["05 式两栖车族", "红旗-17AE"], weaponNote: "TRADOC 与 USNWC：每旅约 5,000 人、400 余辆车；4 个合成营各含 2 个突击炮连、2 个机械化步兵连（每连 14 辆）、火力连与保障连；另有侦察营、炮兵营（两栖 122mm 榴弹炮、履带式 122mm 火箭炮、反坦克导弹）、防空营、作战支援营、勤务保障营。",
    role: "陆军渡海登岛的「第一波」地面力量；与海军登陆舰支队、海军陆战队共同组成首批登陆梯队（外界研判）。",
    deploy: "TRADOC 与 USNWC 把两旅标注在杭州；军媒与本站此前整理为湖州 / 杭州。",
    change: "2017 年前东部沿海有两个两栖师（1 师、124 师）与一个旅；改编后 72 集团军 2 个、73 集团军 2 个两栖合成旅。",
    conf: "reported", src: "TRADOC Red Diamond 2025-07 / USNWC CMSI Report 20", url: TRADOC, img: "pla-zbd05",
  },
  {
    id: "army-zhangzhou", kind: "陆军驻地·训练", name: "漳州一带：73 集团军两栖合成旅", prov: "福建", city: "漳州", parent: "第 73 集团军",
    units: ["合成第 14 旅（两栖）", "合成第 91 旅（两栖）"], unitIds: ["b73-14", "b73-91"],
    weapons: ["05 式两栖车族"], weaponNote: "同上；第 14 旅 2021 年报道由 63A 水陆坦克换装 05 式。",
    role: "对台一线的陆军两栖力量，与东山岛、大成湾训练场联动。",
    deploy: "TRADOC 与 USNWC 把两旅标注在漳州；本站此前采集的第 91 旅厦门 / 漳州说法不一，仍标待核实。",
    change: "2017 年前身是第 14 两栖装甲旅与第 91 摩步师部分单位。",
    conf: "reported", src: "TRADOC 2025-07 / USNWC / 腾讯新闻 2021-01", url: USNWC, img: "pla7-ztl11",
  },
  {
    id: "army-training", kind: "陆军驻地·训练", name: "两栖训练场：东山岛、大成湾、汕尾", prov: "福建 / 广东", city: "漳州（东山）/ 福建—广东交界 / 汕尾", parent: "东部战区陆军 / 南部战区陆军",
    units: ["各两栖合成旅与海军陆战队（轮训）"],
    weapons: ["05 式两栖车族", "登陆舰艇", "气垫艇"], weaponNote: "USNWC：三处是最大的常设陆军两栖训练场；大成湾可容纳整个合成旅，其余更适合营级。训练多集中在 3–10 月，随半年度征兵后频次与复杂度上升。",
    role: "个人泅渡、车辆驾驶、维修、救援，到营旅级装卸载与抢滩。",
    deploy: "东山岛位于福建南部沿海，是常见的两栖训练海岛。",
    change: "2017 年后训练频次提高；2023 年 3 月、2024 年 8 月、2026 年 7–10 月东部战区与央视多次公开 73 集团军两栖战车抢滩、陆海联合装卸载、直升机海岛起降等画面。",
    conf: "reported", src: "USNWC CMSI / TRADOC / 央视", url: USNWC, img: "pla7-dongshan",
  },
  {
    id: "army-coastal", kind: "陆军驻地·训练", name: "海防第 301–304 旅", prov: "江苏 / 浙江 / 福建", city: "南通（海门）/ 舟山 / 福州（长乐）/ 厦门一带（来源不一）", parent: "东部战区陆军",
    units: ["海防第 301 旅", "海防第 302 旅", "海防第 303 旅", "海防第 304 旅", "各旅船艇大队"], unitIds: ["b-hf301", "b-hf302", "b-hf303", "b-hf304"],
    weapons: ["岸防炮", "PHL-81 火箭炮", "PHL-03", "PLZ-05", "登陆艇与船艇"], weaponNote: "知乎整理：海防营下辖海防连（PL-59 130mm 加农炮）、机动海防营、火箭炮营（PHL-81 122mm）、防空营、支援保障营、船艇大队；东部战区某海防旅火箭炮营装备 4 门制 PHL-03；个别旅换装 6 门 PLZ-05 155mm。",
    role: "海岸与近岸岛屿防御、海上侦察、港口与登陆场保障。",
    deploy: "304 旅驻地有石狮、漳浦、厦门三种说法；各旅配有船艇大队（302 旅船艇大队在宁波、303 旅在莆田、304 旅在厦门，博客整理 2019，待核实）。",
    change: "2017 年把原海防师、旅整编为 8 个新海防旅，东部战区占 4 个；部分海防部队转隶海军陆战队（如第 3、4 旅）。",
    conf: "unverified", src: "知乎 2025-07 / 英文维基 ETC / 博客整理 2019", url: ZHIHU_HF, img: "pla7-yj12",
  },
  {
    id: "army-bases", kind: "陆军驻地·训练", name: "陆军综合训练基地（句容、福清、三界）", prov: "江苏 / 福建 / 安徽", city: "镇江（句容）/ 福州（福清）/ 滁州（明光）", parent: "东部战区陆军",
    units: ["第一综合训练基地", "第二综合训练基地", "三界合同战术训练基地"],
    weapons: ["对抗训练装备"], weaponNote: "各旅轮流到训练基地做实兵对抗与合同战术演练。",
    role: "旅级实兵对抗、合同战术训练。",
    deploy: "来自 2019 年博客整理，单一来源。",
    change: "2016–2017 年陆军训练体系重编后沿用至今。",
    conf: "unverified", src: "博客整理 2019-12", url: REDTSAI, img: "pla7-t99a",
  },
  {
    id: "army-lrf", kind: "陆军驻地·训练", name: "陆军远程火力：福建沿海与浙东射击场", prov: "福建 / 浙江", city: "福州（福清、长乐）/ 泉州 / 平潭 / 宁波、台州沿海", parent: "东部战区陆军",
    units: ["远程火箭炮兵第 1 旅（72 集团军）", "炮兵第 71、72、73 旅"], unitIds: ["b72-lrr", "b71-art", "b72-art", "b73-art"],
    weapons: ["PCL-191", "PHL-03", "PCL-181"], weaponNote: "新华社 2025-12-31：远箱火最大射程「数百公里」、具备制导、一次齐射数十枚。2025-12-30，东部战区陆军多支远箱火分队「多路快速机动至预定阵地」，对台岛北部、南部相关海域实弹射击。",
    role: "「封岛、断链」科目的远程火力（东部战区某旅指挥员语，新华社）。",
    deploy: "台湾学者开源分析：远火旅在福清、前沿分队在平潭、炮兵旅在泉州，另有 71 集团军炮兵旅部分分队 2023 年迁入福州长乐；射击在浙东沿海与东海划设的海域进行（海事局航行警告）。",
    change: "2022 年底 72 集团军撤销防空旅、新编远火旅；2023-01 73 集团军炮兵旅换装 PCL-191；2025-04 首次在东海对模拟目标实弹；2025-12 再次实弹。",
    conf: "reported", src: "新华网 2025-12-31 / 上報 温约瑟 / CNN 2025-04", url: XINHUA_1231, img: "pla-phl03",
  },

  {
    id: "army-newforce", kind: "陆军驻地·训练", name: "第 73 集团军：合成营转型与无人装备训练", prov: "福建", city: "厦门 / 漳州 / 泉州一带（官方不披露）", parent: "第 73 集团军",
    units: ["73 集团军某旅（两栖合成营、无人装备集训队）", "合成第 14 旅、第 91 旅等（番号未在报道中点名）"], unitIds: ["ga73", "b73-14", "b73-91"],
    weapons: ["05 式两栖车族", "无人机", "无人车", "机器狗与排爆机器人"], weaponNote: "报道称 2025 年某旅「新质作战力量联训联考占比大幅提升」；2026 年首次 10 余台无人装备混合编组演练，出现任务区重叠、信号干扰、数据不同步，后按型号划分专属与备用信号通道。",
    role: "两栖合成营的海上装载、泅渡与抢滩训练；无人侦察、破障与有人无人协同。",
    deploy: "2024-08 国防部网：营里建了「模拟海上装卸载平台」，借潮汐涨落模拟舰上装载，缩短新驾驶员培养周期。训练场已改为按指挥、突击、保障三条动线设计的一站式综合训练场（人民网 2026-11）。",
    change: "2017 年「装步营」转型为「合成营」，训练由分专业改为合成训练；2024–2026 年「无人化」与「新质课目」成为训练计划的高频词。",
    conf: "confirmed", src: "国防部网 2024-08 / 央视 2025-01 / 解放军报 2026-05 / 人民网 2026-11", url: "http://www.81.cn/yw_208727/16459090.html", img: "pla7-ztl11",
  },
  {
    id: "ccg-fujian", kind: "海警", name: "福建海警局：厦金海域与台岛周边巡查", prov: "福建", city: "厦门 / 福州 / 宁德沿海", parent: "中国海警局（东海分局）",
    units: ["福建海警局", "东海分局（上海）"], unitIds: ["ccg-fj", "ccg-zj"],
    weapons: ["海警船（含大型执法船）", "中小型执法艇"], weaponNote: "台方 2026-06-29 通报进入金门附近海域的海警船编号 14606、14531、14607、14530（4 艘，分两组）；海警 5901 等大型船见于台湾地区周边（台方通报）。",
    role: "「依法管控台岛及其附属岛屿」；厦金海域常态执法巡查，维护两岸渔民权益（海警发言人原话）；与军队演训同步布势。",
    deploy: "海警船艇母港与泊位未公布。2024-02 起厦金海域巡查常态化；2025-04 在东引、乌丘附近；2025-12-29 扩展到台岛周边邻近海域与马祖、乌丘。",
    change: "2013 年整合为中国海警局 → 2018-07 划归武警 → 2021-02 海警法施行 → 2024-02 厦金常态化 → 2025-12 台岛周边综合执法巡查。",
    conf: "confirmed", src: "新华网 2025-12-29 / 2026-11-30 / 联合早报 2026-06-29", url: "http://www.news.cn/politics/20251229/2483f95bf6524958a23f7ee113bf3480/c.html", img: "pla-ca",
  },

  // =====================================================================
  // 七、保障
  // =====================================================================
  {
    id: "support-ad", kind: "无人与保障", name: "机场与海岸防空：红旗-9、红旗-16/17 与 S-300", prov: "沿海各省", city: "（不公布）", parent: "空军地导旅 / 陆军防空旅 / 海军",
    units: ["战区空军约 6 个地导旅、5 个雷达旅、6 个独立场站（知乎整理）", "陆军集团军防空旅"],
    weapons: ["红旗-9", "红旗-16", "红旗-17", "S-300"], weaponNote: "MIAS 2022：前沿加固机场周边通常有红旗-9 与 S-300；陆军 73 集团军第 14 旅 2021 年授装红旗-17。",
    role: "保护机场、港口与集结区，构成战区一体化防空网。",
    deploy: "具体部署未公布，也无可靠开放资料到营一级。",
    change: "2022 年底 72 集团军防空旅被远火旅取代，说明陆军把「防空」的一部分让位于「远程精确火力」。",
    conf: "unverified", src: "知乎 / MIAS 2022（The Aviationist）/ 腾讯新闻 2021", url: AVIATIONIST, img: "pla7-hq16",
  },
];

export const PLA_BASE_KINDS: BaseKind[] = ["空军机场", "火箭军旅", "海军基地·港口", "陆军驻地·训练", "海警", "无人与保障"];

// 武器 → 基地索引（由 weapons 标签派生；用于「按武器查基地」）
export function weaponIndex(): { tag: string; ids: string[] }[] {
  const m = new Map<string, string[]>();
  PLA_BASES.forEach((b) =>
    b.weapons.forEach((w) => {
      const t = w.replace(/（.*?）/g, "").trim();
      m.set(t, [...(m.get(t) ?? []), b.id]);
    }),
  );
  return [...m.entries()].map(([tag, ids]) => ({ tag, ids })).sort((a, b) => b.ids.length - a.ids.length || a.tag.localeCompare(b.tag, "zh"));
}

// ------------- 东部战区空军场站名录（中文维基导航，2026；仅为场站名称，部队与机型多数未知） -------------
export const AIRFIELD_ROSTER: { prov: string; names: string; note?: string }[] = [
  { prov: "江苏", names: "南京六合（马鞍）、常州奔牛、苏州光福、连云港白塔埠、南通如皋、无锡硕放、徐州" },
  { prov: "上海", names: "崇明（长江）、宝山大场", note: "大场为海军航空兵场站（中文维基导航）" },
  { prov: "浙江", names: "杭州笕桥、嘉兴、义乌、宁波庄桥、衢州、台州路桥、湖州长兴、舟山岱山", note: "庄桥、路桥、岱山多属海军航空兵（旧资料）" },
  { prov: "安徽", names: "芜湖湾里、肥东西山驿、蚌埠仁和集、安庆天柱山、阜阳、亳州、宿州", note: "西山驿为海军航空兵第 4 师；亳州、宿州在原资料中带星号（待核实）" },
  { prov: "江西", names: "南昌向塘、大余新城、九江庐山、宜春樟树、吉安井冈山（无人机）、景德镇罗家" },
  { prov: "福建", names: "福州义序、福清龙田、福州平潭、宁德水门、南平武夷山、泉州晋江、泉州惠安、漳州龙溪、龙岩连城" },
  { prov: "广东", names: "汕头外砂、梅州兴宁", note: "地处广东，但属东部战区空军福州基地" },
];
