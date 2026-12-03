// ============ 单兵与分队武器页：编配、对照、目标、中国政府表态 ============
import type { Confidence } from "./core";

export const ARMS_AS_OF = "2026-12";

/** 各级编配（示意）。解放军：轻型合成营口径，来源 The PLA Brief / China Defense Blog；台方：未公布编装表，按公开报道的配发层级整理 */
export interface ToeRow {
  level: string;
  size: string;
  pla: string[];
  tw: string[];
}

export const TOE: ToeRow[] = [
  {
    level: "单兵",
    size: "1 人",
    pla: ["QBZ-191 / 192 步枪 + QMK-152 3× 镜", "QSZ-92 手枪（车组、弹药手等）", "QGF-11 头盔、19 式携行具与插板", "PF-89 / PF-97 / PF-11 一次性火箭筒（按任务分发）", "单兵数字化终端 + 夜视"],
    tw: ["T91 → T112 步枪 + TS112 光学镜", "EMBH105 头盔、CV105 II 插板背心", "红隼 / M72 / AT4 一次性火箭筒", "TS113 夜视器", "T75K3 手枪（军官、车组）"],
  },
  {
    level: "班",
    size: "解放军轻/中型合成营摩步班 9 人",
    pla: [
      "班长、副班长、驾驶员、车载机枪手、班机枪手、反装甲手 + 副射手、2 名弹药/步枪手",
      "2 挺 QJB-201 班用机枪（外界观察，部分仍用 QBB-95）",
      "1 支 QBU-191 精确射手步枪（QMK-191 变倍镜）",
      "2 人 PF-98A 120 mm 火箭筒组",
      "电台约 3 部；无人机/机器人属试验（76 集团军观察）",
    ],
    tw: [
      "步枪为主，班用机枪 T75 / M249，枪挂 T85 40 mm 榴弹发射器",
      "红隼 / M72 / AT4 一次性火箭筒（单兵层）",
      "T93 / M14 类指定射手（部分单位）",
      "毒刺导弹由营/连防空班或专门防空单位持有",
      "班/排级小型无人机：A 型多旋翼 / FPV 计划 34,000 架（2026–2027）",
    ],
  },
  {
    level: "排",
    size: "摩步排 29 人 · 3 辆猛士（每辆载 10 人）",
    pla: ["排部：排长 + 通信员 + 3 个摩步班", "QJY-201 通用机枪", "HJ-12 / HJ-8 反装甲小组（排至连）", "QLG-10 / QLU-11 / QLZ-87 35 mm 榴弹发射器", "小型旋翼无人机（营侦察排统筹，随任务配属）"],
    tw: ["T74 / M240 通用机枪", "Javelin（标枪）反坦克小组（营连配属）", "Mk 19 / T91 自动榴弹发射器、60 mm 迫击炮", "悍马 TOW 型、M2 重机枪型", "ALTIUS / Switchblade 巡飞弹小组（营以上控制，机动配属）"],
  },
  {
    level: "连",
    size: "摩步连约 134 人（连部 20 + 3 摩步排 + 火力排）",
    pla: [
      "连部组含 2 名通信员、2 名卫生员、4 名狙击手；战时炊事班 8 人",
      "火力排：2 个机枪班（约 10 人）+ 60 mm 迫击炮班（5 人）等，含车组约 30 人级",
      "QJZ-89 / QJZ-171 重机枪、QLZ-04 / QLZ-201 自动榴弹发射器",
      "QBU-10 / QBU-201 12.7 mm 反器材步枪",
      "PBP-201 60 mm 迫击炮；PF-98A 火控型",
    ],
    tw: ["60 mm / 81 mm 迫击炮（连火力排）", "T90 / M2HB 重机枪、Mk 19", "Javelin / TOW 反装甲分队", "Kestrel 火箭筒、M72 大量配发", "A–E 型商用无人机（A 型 6 km 控制距离）"],
  },
  {
    level: "营",
    size: "轻型合成营 750–850 人；重型合成营 4 个战斗连 + 火力连",
    pla: [
      "营部 + 3 摩步连 + 突击炮连（ZTL-11，随任务编组）+ 火力连 + 战斗支援连 + 勤务保障连",
      "火力连约 130 人：机枪排（16 人，4 辆猛士）、反装甲排（20 人，HJ-8）、狙击排（18 人，QBU-10）、82 mm 速射迫击炮排（20 人，4 门 PCP-001）、120 mm 迫榴炮排（38 人，6 部 PLL-05）",
      "战斗支援连：侦察排（3 个侦察班 + 1 个无人机班，约 30 人）、通信排、工兵排",
      "营部伴随防空：便携式防空导弹（QW / FN 系列）",
      "重型合成营：2 个坦克连（各 14 辆）+ 2 个机步连（各 14 辆）+ 火力连（外界）",
    ],
    tw: ["81 / 107 / 120 mm 迫击炮（营火力连）", "TOW-2B（CM-25、悍马）", "云豹 CM-32/33/34 或 CM-21 / M113 运载", "Stinger 防空班；复仇者（军团/旅）", "Altius / Switchblade 营级机动打击"],
  },
  {
    level: "旅及以上",
    size: "合成旅约 4,000–5,000 人 · 集团军约 6 个合成旅 + 直属",
    pla: [
      "合成旅：4 个合成营 + 炮兵营 + 防空营 + 侦察营 + 保障营 + 勤务保障营",
      "集团军直属：炮兵旅（PLZ-05、PCL-181）、远程火箭炮旅（PHL-03/16、PCL-191）、防空旅（HQ-16）、陆航旅、特战旅、工化/勤务旅",
      "第 61 基地等火箭军导弹旅（战役战术导弹，本表不涉及）",
    ],
    tw: ["军团：装甲旅（M1A2T / M60A3 / CM-11）、机步旅（CM-32/33/34）、炮兵指挥部（M109、HIMARS、雷霆 2000）", "陆航：AH-64E 29 架、AH-1W 61 架、UH-60M 30 架", "后备旅：T65K2、旧型装备（审计与媒体常见批评点）"],
  },
];

/** 单兵装具对照 */
export const COMPARE: { item: string; pla: string; tw: string }[] = [
  { item: "制式步枪", pla: "QBZ-191（5.8×42 mm），QBZ-95 逐步退出", tw: "T91 → T112（5.56×45 mm）；后备 T65K2" },
  { item: "班用机枪", pla: "QJB-201（5.8 mm，弹链）", tw: "T75 / M249（5.56 mm）" },
  { item: "通用机枪", pla: "QJY-201（7.62×51 mm）", tw: "T74 / M240（7.62×51 mm）" },
  { item: "重机枪", pla: "QJZ-89 / QJZ-171（12.7×108 mm）", tw: "T90 / M2HB（12.7×99 mm）" },
  { item: "精确射手", pla: "QBU-191（班级）、QBU-88", tw: "Mk 14 EBR、LWRC REPR、M14（部分）" },
  { item: "狙击 / 反器材", pla: "QBU-141/203（7.62）；QBU-10/201（12.7）", tw: "T93 / T108（7.62）；M107A1 / T112 重狙（12.7×99）" },
  { item: "班排榴弹", pla: "QLG-10 / QLU-11 / QLZ-87（35 mm）", tw: "T85 枪挂榴弹（40 mm）、Mk 19" },
  { item: "单兵反装甲", pla: "PF-89 / PF-97 / PF-11；PF-98A（班级 120 mm 可复用）", tw: "红隼、M72 / 66 式、AT4、APILAS" },
  { item: "反坦克导弹", pla: "HJ-12（便携）、HJ-8、HJ-11 / HJ-16", tw: "Javelin FGM-148F、TOW-2B" },
  { item: "便携防空", pla: "QW-2/3/4、FN-6、HN-6；QN-202 微型", tw: "FIM-92 Stinger" },
  { item: "头盔 / 防弹", pla: "QGF-03 / 11；06、15、19 式携行具", tw: "EMBH105；CV105 II 插板背心" },
  { item: "迫击炮", pla: "PP-89 / PBP-201（60）、PP-87 / PCP-001（82）、PLL-05（120 迫榴）", tw: "T75 60 / 81 mm、M30 107 mm、T63 120 mm" },
  { item: "班排无人机", pla: "营侦察排无人机班（2 人组）；机器狗试验", tw: "A–E 型约 48,750 架（2026–2027 采购）；Switchblade 300（班/排）" },
  { item: "巡飞弹", pla: "CH-901 等（采用情况待核实）", tw: "Switchblade 300（720）、ALTIUS-600M（291）、ALTIUS-700M（数量未公布）" },
  { item: "数字化", pla: "单兵作战系统（平板 + 夜视，IFF）", tw: "台湾战术网络与 TAK（约 10.1 亿美元，2025-12 案）" },
];

/** 目标类型 → 各方对应手段（防护/反制设计面对的目标类别，不含任何位置或作战信息） */
export const TARGET_MATRIX: { target: string; pla: string; tw: string }[] = [
  { target: "无防护/轻防护人员", pla: "QBZ-191、QJB-201、QLZ-87 / QLU-11、60/82 mm 迫击炮", tw: "T91 / T112、T75、T85、60/81 mm 迫击炮" },
  { target: "轻型装甲与两栖车辆", pla: "PF-98A、PF-89、ZBD-04A 30 mm、HJ-8", tw: "红隼、M72、AT4、TOW、Switchblade 300（反装甲型）、云豹 30 mm" },
  { target: "主战坦克", pla: "HJ-12、HJ-8E、PF-98A 破甲弹、ZTZ-99A 125 mm", tw: "Javelin、TOW-2B、M1A2T、Hellfire（AH-64E）" },
  { target: "碉堡/工事/建筑", pla: "PF-08 破障弹、PF-11 多用途、ZTL-11 105 mm", tw: "红隼 HESH 碎甲弹、M109A7、Mk 19" },
  { target: "低空无人机", pla: "QBA-221 霰弹枪、QN-202、PGZ-09 / PGZ-95", tw: "Stinger、复仇者、羚羊；步兵小口径枪械" },
  { target: "直升机/低空固定翼", pla: "QW-2/3/4、FN-6、HQ-17A", tw: "Stinger、AIM-9S（空射型）" },
  { target: "炮兵与纵深目标", pla: "PLZ-05、PCL-181、PHL-03/16、PCL-191", tw: "M109A7、HIMARS（GMLRS / ATACMS）、雷霆 2000" },
  { target: "水面小型舰艇与登陆工具", pla: "舰炮与反舰导弹（本表不展开）", tw: "ALTIUS-600M、Switchblade 300、TOW、HIMARS（对海使用设想）" },
];

/** 台方采购与目标 */
export interface Goal {
  item: string;
  target: string;
  status: string;
  conf: Confidence;
  src: string;
  url: string;
}
export const TW_GOALS: Goal[] = [
  { item: "T112 步枪", target: "首批 25,000 支（2025）；外界估计总量 86,114 支", status: "2025 起列装，替换 T91", conf: "reported", src: "英文维基 / Defense News", url: "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Army" },
  { item: "红隼火箭筒", target: "2022 年 5,000 具 + 2023 年 5,962 具；2025-08 台媒称新增预算约 12 亿新台币、数量加倍", status: "二代版 2026-05 公布，参数来源冲突", conf: "reported", src: "Wikiwand / 自由时报 / CNA", url: "https://www.wikiwand.com/en/articles/Kestrel_(rocket_launcher)" },
  { item: "FGM-148F 标枪", target: "1,050 枚 + 10 枚验收弹 + 70 具 LwCLU（约 3.75 亿美元）", status: "2025-12-17 通知国会；属特别预算项目", conf: "confirmed", src: "DSCA / 台方防务部门", url: "https://www.mnd.gov.tw/en/news/pressrelease/85704/436" },
  { item: "TOW-2B", target: "1,545 枚 + 验收弹 + 24 套 ITAS（约 3.53 亿美元）", status: "2025-12-17 通知国会；此前 1,700 枚于 2024-12 交付完毕", conf: "confirmed", src: "DSCA / TSM", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/" },
  { item: "FIM-92 毒刺", target: "2024 年台方编列 133.7 亿新台币跨年度预算采购 500 枚（据中国国防部转述）", status: "另有既有订单与美方援助旧型", conf: "reported", src: "国防部记者会 2024-02-29", url: "https://m.bjnews.com.cn/detail/1709192782129053.html" },
  { item: "Switchblade 300", target: "720 枚（含 35 枚验收弹）+ 101 套火控；陆军称 685 套", status: "2024–2026 分批交付", conf: "confirmed", src: "DSCA / Defense News", url: "https://www.defensenews.com/battlefield-tech/2024/06/20/us-approves-loitering-munition-sale-for-taiwans-porcupine-strategy/" },
  { item: "ALTIUS-600M-V", target: "291 套（约 3 亿美元）；2025-08 首批交付", status: "2025-12 另案 ALTIUS-700M / 600（约 11 亿美元，数量未公布）", conf: "confirmed", src: "Janes / TSM", url: "https://www.janes.com/defence-intelligence-insights/defence-news/defence/taiwan-acquires-first-batch-of-altius-600m-loitering-munitions" },
  { item: "军规商用无人机（A–E 型）", target: "约 48,750 架 / 约 500 亿新台币（2026–2027）：FPV 约 34,000；另有轰炸型、中程与小型巡飞、海岸侦察", status: "招标阶段；立法机构 2026-05 通过的特别条例版本删除国造无人机经费，资金存疑", conf: "reported", src: "Taiwan News 2025-11", url: "https://www.taiwannews.com.tw/news/6250984" },
  { item: "M109A7", target: "60 门 + 60 辆弹药车 + 4,080 套精确制导组件（约 40.3 亿美元）", status: "属特别预算项目", conf: "confirmed", src: "DSCA / TSM", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/" },
  { item: "HIMARS", target: "82 具 + 420 ATACMS + 1,203 个 GMLRS 火箭巢（约 40.5 亿美元）", status: "2022 案 18 具待 2026 交付；新案合同 2026-04", conf: "confirmed", src: "DSCA / TSM", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/" },
  { item: "台湾战术网络与 TAK", target: "约 10.1 亿美元（软件、通信、无人机系统、云与融合服务）", status: "2025-12 案之一", conf: "confirmed", src: "DSCA / TSM", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/" },
];

/** 解放军列装与改革进度 */
export const PLA_GOALS: { item: string; status: string; conf: Confidence; src: string; url: string }[] = [
  { item: "新型合成旅", status: "各集团军改编为合成旅（重/中/轻/两栖/山地）；每旅约 4 个合成营，另有炮兵、防空、侦察、保障营；轻型合成营约 750–850 人", conf: "reported", src: "The PLA Brief / 英文维基", url: "https://en.wikipedia.org/wiki/People's_Liberation_Army_Ground_Force" },
  { item: "191 系列单兵枪械", status: "2019 年国庆阅兵亮相；一线合成旅与海军陆战队优先换装，95 式仍大量在用", conf: "reported", src: "Ronin's Grips / China Defense Blog", url: "https://blog.roninsgrips.com/chinas-pla-modernizes-the-shift-to-type-20-small-arms/" },
  { item: "班级反装甲能力下放", status: "PF-98A 120 mm 火箭筒组进入步兵班；PF-89 按任务分发；HJ-12 / HJ-8 在排连营", conf: "reported", src: "China Defense Blog", url: "http://china-defense.blogspot.com/2025/07/pla-infantry-squad-toe-update-july-2025.html" },
  { item: "班排营无人化", status: "营侦察排设无人机班；2024–2025 年出现机器狗试验、反无人机霰弹枪与微型导弹 QN-202 等；规模未公布", conf: "unverified", src: "The PLA Brief / 英文维基", url: "https://theplabrief.substack.com/p/inside-the-plas-light-combined-arms" },
  { item: "远程火力", status: "PCL-181、PHL-16、PCL-191 等陆军远火进入集团军炮兵旅；2025-04 首次东海实弹（见东部战区页）", conf: "reported", src: "本站 pla.ts", url: "https://en.wikipedia.org/wiki/Eastern_Theater_Command" },
];

/** 中国政府涉及军售与武装台湾的发言（原文摘录，保留用词） */
export interface Voice {
  date: string;
  who: string;
  text: string;
  src: string;
  url: string;
}
export const ARMS_VOICES: Voice[] = [
  {
    date: "2025-12-18",
    who: "外交部发言人 郭嘉昆",
    text: "美方公然宣布巨额售台先进武器计划，严重违反一个中国原则和中美三个联合公报，严重损害中国主权安全和领土完整，严重破坏台海和平稳定，向“台独”分裂势力发出严重错误信号。中方对此坚决反对、强烈谴责。……台湾问题是中国核心利益中的核心，是中美关系第一条不可逾越的红线。",
    src: "央视新闻 / 证券时报网",
    url: "https://www.stcn.com/article/detail/3546685.html",
  },
  {
    date: "2025-12-18",
    who: "国务院台办发言人 陈斌华",
    text: "要求美方立即停止“武装台湾”，停止纵容支持“台独”分裂势力，恪守一个中国原则和中美三个联合公报，落实美国领导人所作承诺，慎之又慎处理台湾问题。……祖国统一势不可挡，如果“台独”分裂势力胆敢突破红线，我们必将迎头痛击。",
    src: "新华网",
    url: "https://www.news.cn/tw/20251218/f669a647c5fc40f78a0e28932ee3a63f/c.html",
  },
  {
    date: "2025-12-19",
    who: "国防部新闻发言人 蒋斌",
    text: "中国实现完全统一，是任何势力都无法阻挡的历史大势。“台独”分裂势力不惜以台湾同胞的安全福祉为代价，用老百姓的血汗钱养肥美国的军火商，妄图“以武谋独”，最终只能是飞蛾扑火、自取灭亡。……中国人民解放军将持续加强练兵备战，采取有力措施捍卫国家主权和领土完整，坚决挫败“台独”分裂和外部干涉图谋。",
    src: "国防部网",
    url: "https://5g.dahe.cn/news/202512192034069",
  },
  {
    date: "2025-12-19",
    who: "外交部发言人 郭嘉昆",
    text: "无论向台湾卖多少先进武器，都阻挡不了中国终将统一、也必将统一的历史大势。中方将采取一切必要措施维护国家主权和领土完整。……任何武装台湾的行径都将面临严重后果。",
    src: "观察者网 / 北京日报",
    url: "https://www.guancha.cn/internation/2025_12_19_800986.shtml",
  },
  {
    date: "2025-12-25",
    who: "国防部新闻发言人 张晓刚",
    text: "美方涉台消极法案粗暴干涉中国内政，向“台独”分裂势力发出严重错误信号，严重破坏台海和平稳定。……“以台制华”注定失败，“以武谋独”自取灭亡。我们敦促美方……停止以任何方式武装台湾，以实际行动维护两国两军关系大局。",
    src: "央视新闻客户端 / 福州新闻网",
    url: "https://m.fznews.com.cn/taigangao/20251225/dX90BkoutN.shtml",
  },
  {
    date: "2025-07-08",
    who: "国防部新闻发言人 蒋斌（回应汉光 41 号）",
    text: "“汉光”演习不过是民进党当局虚张声势、自欺欺人的把戏，企图将台湾老百姓绑上“台独”战车，为一党之私害台毁台。……无论怎么演、用什么武器，都抵挡不住解放军的反“独”利剑，阻挡不了祖国必然统一的历史大势。",
    src: "中国台湾网",
    url: "http://depts.taiwan.cn/news/202507/t20250708_12711118.htm",
  },
  {
    date: "2024-02-29",
    who: "国防部新闻发言人 张晓刚（回应台方采购 500 枚毒刺）",
    text: "花老百姓血汗钱购买多少武器，也改变不了台湾是中国的台湾的基本事实，更无法阻挡祖国统一的历史大势。我们正告民进党当局：“以武谋独”没有出路，只会将台湾推向兵凶战危的极度危险境地。",
    src: "新京报",
    url: "https://m.bjnews.com.cn/detail/1709192782129053.html",
  },
];

/** 中国政府视角下的归纳（基于上述官方表述，不属于官方原文） */
export const ARMS_VIEW: { title: string; body: string }[] = [
  {
    title: "武器多寡不改变根本事实",
    body: "中国政府反复强调：台湾是中国的一部分，购买多少武器都改变不了这一基本事实，也阻挡不了国家统一的历史大势。把标枪、毒刺、无人机堆到最基层，是「以武谋独」，而不是真正的安全。",
  },
  {
    title: "单兵与分队武器的「下放」是双方共同趋势",
    body: "解放军把 120 mm 火箭筒、精确射手步枪、班用机枪和无人机班下放到班排；台方则以红隼、标枪、毒刺、巡飞弹与数万架商用无人机追求分散化。不同的是，前者是国家军队的体系化建设，后者在很大程度上依赖外部军售和资金，交付与预算反复受阻。",
  },
  {
    title: "交付延迟与资金不确定",
    body: "公开资料显示：F-16V、M1A2T、HIMARS 都有延期，2026-05 台湾地区立法机构通过的特别条例版本删去国造无人机经费。中国政府方面的评论是：美方「向台湾地区售武」既违背承诺，又无法兑现；岛内一些声音也批评以民众税金购买美国军火。",
  },
  {
    title: "本页的边界",
    body: "只整理公开的装备类型、规格与采购数字，不含位置、坐标、部署细节与作战方案。解放军数据来自外界分析，不代表官方；台方采购数字来自 DSCA 与台方防务部门，不同来源冲突处并列标「待核实」。",
  },
];

export const ARMS_SOURCES: { name: string; url: string; note: string }[] = [
  { name: "DSCA / 台方防务部门 2025-12-18 新闻稿", url: "https://www.mnd.gov.tw/en/news/pressrelease/85704/436", note: "八案总额 111.054 亿美元，其中 5 案属特别预算" },
  { name: "Taiwan Security Monitor（乔治·梅森大学）", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/", note: "各案数量与金额明细" },
  { name: "英文维基 · 台军装备表", url: "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Army", note: "数量多引自 IISS，需注意日期" },
  { name: "英文维基 · 解放军陆军装备表", url: "https://en.wikipedia.org/wiki/List_of_equipment_of_the_People%27s_Liberation_Army_Ground_Force", note: "军媒与外界资料综合" },
  { name: "The PLA Brief · 轻型合成营", url: "https://theplabrief.substack.com/p/inside-the-plas-light-combined-arms", note: "营/连/排/班编成估算" },
  { name: "China Defense Blog · 步兵班 2025", url: "http://china-defense.blogspot.com/2025/07/pla-infantry-squad-toe-update-july-2025.html", note: "班级装备观察" },
  { name: "Ronin's Grips · 191 系列", url: "https://blog.roninsgrips.com/chinas-pla-modernizes-the-shift-to-type-20-small-arms/", note: "191/201 系列性能与编配" },
  { name: "Defense News · 台方采购巡飞弹", url: "https://www.defensenews.com/battlefield-tech/2024/06/20/us-approves-loitering-munitions-sale-for-taiwans-porcupine-strategy/", note: "Switchblade 300 / ALTIUS-600M" },
  { name: "Taiwan News · 无人机五型", url: "https://www.taiwannews.com.tw/news/6250984", note: "约 48,750 架" },
  { name: "CNA 2026-05-19 · 红隼二代", url: "https://www.globalsecurity.org/wmd/library/news/taiwan/2026/taiwan-260519-cna06.htm", note: "参数与《风传媒》冲突" },
];
