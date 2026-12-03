// ============ 第十批（续）：战术 · 扩编与增购计划 · 中国政府表态 · 制约因素 · 解放军投送与后勤依托 · 来源 ============
import type { Confidence } from "./core";
import type { Level, PhaseId } from "./antilanding";

export interface Tactic {
  id: string;
  name: string;
  phases: PhaseId[];
  lv: Level;
  tw: string; // 台方公开说法
  why: string; // 为何可能造成重大损失（外界研判）
  uses: string[]; // 依托的 AL_SYSTEMS id
  pla: string; // 中国政府与解放军视角
  limit: string; // 制约
  conf: Confidence;
  src: string;
  url: string;
}

export const AL_TACTICS: Tactic[] = [
  {
    id: "odc",
    name: "「保存战力—滨海决胜—滩岸歼敌」三段式防御（整体防卫构想 ODC）",
    phases: ["transit", "assault", "beachhead"],
    lv: 3,
    tw: "台方 2017 年起提出的整体防卫构想：先防护战力，再在滨海地带以多种远程与无人火力消耗对方，最后在滩岸与城市带作终局抵抗。2026-01 起陆军改编联合兵种旅、成立滨海作战指挥部，是对该构想的编制落实。",
    why: "它把前面各项武器串联成「先打运输、再打换乘、后打上岸」的纵深火网，使登陆编队在每一阶段都面临新一层损耗。外界智库一致认为这套构想的关键是时间：打得越久，对解放军的后勤压力越大。",
    uses: ["hcds", "hf23", "minelayers", "himars", "armor"],
    pla: "中国政府强调台湾问题是中国内政，实现祖国完全统一是历史大势；解放军强调联合作战、信息主导、体系对抗，重点针对「台独」分裂势力与外部势力干涉。",
    limit: "整体构想高度依赖预警、分散、预算与人员；2026 年立法机构削减特别预算后，相关项目节奏被迫放缓。",
    conf: "reported",
    src: "Globalsecurity ROCA · 本站「台军改革」页",
    url: "https://www.globalsecurity.org/military/world/taiwan/army.htm",
  },
  {
    id: "mining",
    name: "港口与航道布雷封控",
    phases: ["transit", "assault", "logi"],
    lv: 3,
    tw: "快速布雷艇配合万象一型 / 二型与 Mk-6 水雷，在港口入口、近岸航道与外侧浅水带布设；台方称目的是遏阻封锁与登陆。",
    why: "水雷一旦布下，每个航次都有风险，且清除时间远长于布设时间；对吨位大、数量少、不能轻易损失的运输船与滚装船尤其不利。它同时压缩了抢滩（登陆艇航道）与后勤续航（港口启用）两阶段的选择。",
    uses: ["minelayers", "autonomous-mine"],
    pla: "解放军公开强调扫雷与反水雷能力建设；中国政府的立场是：布雷改变不了统一进程，反而加重台湾民众的风险。",
    limit: "布雷艇速度慢、数量少；无空投水雷；预警时间不足；水雷库存不明。",
    conf: "reported",
    src: "TSM 2026-04 · Taiwan News 2026-08-30",
    url: "https://tsm.schar.gmu.edu/taiwans-mine-warfare-gap-the-distance-between-concept-and-capability/",
  },
  {
    id: "hellscape",
    name: "多方向饱和：无人机 + 无人艇 + 导弹的混合攻击（所谓「无人地狱」）",
    phases: ["transit", "assault", "beachhead"],
    lv: 3,
    tw: "台方称要建立「从海峡中线到滩岸」连续的杀伤带：监侦无人机持续跟踪，无人艇自多方向冲击，滨海攻击无人机压制滩岸，雄风与鱼叉打击大型目标。",
    why: "对手须同时应对不同速度、不同高度、不同方向的攻击，护航舰的传感器与近防火力会被分散；低成本无人系统与昂贵防空弹的「成本交换」对防守方有利。",
    uses: ["kuaichi", "coastal-attack", "recon-uav", "hf23", "hcds"],
    pla: "解放军加快无人作战与反无人机体系；国台办称民进党当局「把台湾民众绑上台独战车」，并指其无人机反制系统采购验收被打「零分」。",
    limit: "目前大多仍在规划、试验或决标阶段；预算被削减；抗干扰与批量产能尚未证明。",
    conf: "reported",
    src: "Army Recognition 2026-08-27 · Diplomat 2026-08 · 国台办 2026-05-27",
    url: "https://www.armyrecognition.com/news/army-news/2026/taiwan-plans-6-5b-aerial-and-naval-drones-buildup-to-strike-chinese-amphibious-forces-in-case-of-invasion",
  },
  {
    id: "scoot",
    name: "公路机动 + 分散隐蔽 + 打了就转移",
    phases: ["load", "transit", "assault"],
    lv: 3,
    tw: "HCDS（HEMTT 8×8）、HIMARS、雄风岸基发射车均为车载机动；滨海作战群「各自独立」侦察与打击；陆战队安全营保护发射车。",
    why: "固定阵地容易被先期火力摧毁，机动车载会让「先期压制」变得更难、更费资源，需要持续的情报与时间。",
    uses: ["hcds", "hf23", "himars"],
    pla: "解放军强调对机动目标的侦察定位与快速反应，以卫星、预警机、无人机和远程火力组成反机动发射体系。",
    limit: "道路与桥梁的脆弱性、燃料补给、人员不足（增程雄三发射车因兵员不足暂存）。",
    conf: "reported",
    src: "Taiwan News 2026-10-07 · Shugart 2026-09-10",
    url: "https://www.taiwannews.com.tw/news/6453665",
  },
  {
    id: "killchain",
    name: "侦察—打击一体：用廉价无人机让昂贵导弹「看得见」",
    phases: ["transit", "assault", "beachhead"],
    lv: 2,
    tw: "MND 明确称滨海监侦无人机、锐鸢、V-BAT 可提高雄风、HCDS、HIMARS、M109A7 的有效性，一架无人机就可为数十枚导弹提供目标信息。",
    why: "杀伤链是倍增器：同样一枚雄风，有无目标指示，命中概率完全不同。因此打击链路与无人机，是体系对抗中的优先目标。",
    uses: ["recon-uav", "c5isr", "altius"],
    pla: "解放军对这条链路的反制方向：电子战、反无人机、对预警雷达与通信节点的压制。",
    limit: "链路被切断时整条杀伤链失效；跨军种的数据共享尚在建设；TMN 与 FICS 刚开始交付。",
    conf: "reported",
    src: "Army Recognition 2026-08-27",
    url: "https://www.armyrecognition.com/news/army-news/2026/taiwan-plans-6-5b-aerial-and-naval-drones-buildup-to-strike-chinese-amphibious-forces-in-case-of-invasion",
  },
  {
    id: "killzone",
    name: "红滩预置杀伤区：障碍 + 水雷 + 岸炮 + 反装甲 + 无人机",
    phases: ["assault", "beachhead"],
    lv: 3,
    tw: "台方称其对「红滩」与外界提出的可行滩岸预先作好测量与火力规划；汉光演习年度预置障碍与火力。",
    why: "多个手段在同一狭窄区域叠加：登陆艇减速、车辆被迫沿固定路线通过、反装甲导弹与炮兵事先规划好射击诸元，是外界所称「单位面积杀伤最集中」的区段。",
    uses: ["obstacles", "volcano", "thunder2000", "atgm", "tw-arty"],
    pla: "中国政府从未公布登陆地点。解放军公开强调多路径、多方向、多手段，以空中、水面、水下与信息手段并用，避免固定模式。",
    limit: "需要预警期；台风与潮汐；对多点同时展开的对手需要重新分配兵力；岛上滩岸十分有限但数量不少。",
    conf: "reported",
    src: "本站「滩岸与防备」页 · TSM",
    url: "https://www.globalsecurity.org/military/world/taiwan/army.htm",
  },
  {
    id: "port-denial",
    name: "港口阻绝与反资敌：不让对方「抢到可用的港口」",
    phases: ["logi"],
    lv: 3,
    tw: "台方公开提到的反资敌与港口阻绝包括：阻塞航道、对关键设施实施预置破坏与封存；布雷覆盖港口入口。",
    why: "外界研判登陆行动对启用港口依赖较高；若港口与航道长期不可用，每吨补给必须经滩岸或浮式码头转运，吞吐量与天气限制迅速放大。",
    uses: ["minelayers", "himars", "hf2e"],
    pla: "解放军的应对包括：浮式码头与栈桥、滚装船卸载、直升机与运输机投送、工程保障与港口清障；中国政府强调以较小代价实现统一。",
    limit: "台方自身也需要港口来接收外援与疏散；破坏措施的实施时机极难拿捏。",
    conf: "unverified",
    src: "TSM 2026-04 · 公开智库讨论（未见台方官方细则）",
    url: "https://tsm.schar.gmu.edu/taiwans-mine-warfare-gap-the-distance-between-concept-and-capability/",
  },
  {
    id: "transport-first",
    name: "「先打运输，后打护航」：把运输船、滚装船与登陆驳船作为首要目标",
    phases: ["transit", "logi"],
    lv: 3,
    tw: "台方采购论证称每艘大型目标需 2–4 枚导弹；并强调存量深度。外界智库（CSIS 等）推演里，登陆运力是双方都关注的关键变量。",
    why: "运输船数量有限、单艘价值高、载荷集中。击沉一艘滚装船相当于一次损失一个营级单位及其装备；而且民用船舶被征用，会带来更广泛的社会经济冲击。",
    uses: ["hcds", "hf23", "kuaichi", "minelayers", "subs"],
    pla: "解放军与海警通过护航、封控、空中掩护、反潜与反导，同时分散登陆梯队，并以多路并进的方式降低单点损失。中国政府始终强调「争取和平统一的最大努力」。",
    limit: "台方必须先看到、跟踪并命中目标；护航兵力的防空与反导会消耗其导弹。",
    conf: "reported",
    src: "Taipei Times 2026-09-28 · 公开智库推演综述",
    url: "https://www.taipeitimes.com/News/front/archives/2026/09/28/2003864997",
  },
  {
    id: "reserve",
    name: "后备旅全旅动员 + 逐次抵抗—反击",
    phases: ["beachhead", "logi"],
    lv: 2,
    tw: "2026 年汉光 42 号首次让后备旅满编动员；联合兵种旅守住滩岸，后备旅进入防区后逐次反击。陆军预计 7 个联合兵种旅 + 后备旅构成纵深。",
    why: "时间换空间：滩头越久站不稳，增援与后勤的压力就越大。",
    uses: ["armor", "atgm", "attack-heli"],
    pla: "解放军公开训练以空中突击、纵深打击、扩展登陆场与快速突破为课目；中国政府指出，「台独」只会把台湾民众推向战争边缘。",
    limit: "道路拥堵、台风、民众疏散、训练质量；后备兵力装备更老旧。",
    conf: "reported",
    src: "Globalsecurity ROCA · 本站「动员方案」页",
    url: "https://www.globalsecurity.org/military/world/taiwan/army.htm",
  },
  {
    id: "outer-islands",
    name: "外岛与东部前沿：用猎豹、布雷与火力把前沿变为火力支点",
    phases: ["transit", "assault"],
    lv: 2,
    tw: "猎豹轮式 105 mm 战车优先配外岛（金门等）与花东；金门、马祖、东引、乌坵作为前沿观察与火力点；澎湖位于海峡中段。",
    why: "外岛靠近大陆，使台方在海峡近岸获得观察与火力的「前置支点」，对近岸航渡构成额外的不确定性。",
    uses: ["armor", "thunder2000", "obstacles"],
    pla: "中国政府依法在金门海域实施海警巡查执法；外岛问题与台湾问题同属中国内政。",
    limit: "外岛补给线本身容易被切断；规模小。",
    conf: "reported",
    src: "Taiwan News 2026-09-01 / 07-26",
    url: "https://www.taiwannews.com.tw/news/6431357",
  },
  {
    id: "cga",
    name: "海巡舰艇战时转用：12 艘安平级海巡舰可在短时间内装 16 枚雄风",
    phases: ["transit"],
    lv: 2,
    tw: "海巡署 NT$31 亿加装接线与弹舱，2026 汉光演习中演示改装。",
    why: "把平时执法船舶转为导弹平台，数量立刻增加 12 艘，使对手难以区分民用 / 军用目标。",
    uses: ["tuochiang", "hf23"],
    pla: "中国政府认为此举混淆军警界限，是岛内进一步军事化的信号；海警东海分局持续依法巡查执法。",
    limit: "战时改装需要时间；容易被提前锁定。",
    conf: "reported",
    src: "C4Defence 2026-07-27 · USNI 2026-11-26",
    url: "https://www.c4defence.com/en/taiwan-hsiung-feng-missile-production/",
  },
];

// ---------------- 扩编与增购计划 ----------------
export interface PlanRow {
  id: string;
  item: string;
  unit: string;
  /** 累计数量节点（y: 年，n: 累计）；用于折线图 */
  series: { y: number; n: number }[];
  target: string;
  steps: string[];
  budget: string;
  risk: string;
  link?: string; // 关联 AL_SYSTEMS id
  conf: Confidence;
  src: string;
  url: string;
}

export const AL_PLANS: PlanRow[] = [
  {
    id: "p-hcds",
    item: "鱼叉岸基反舰系统（发射车）",
    unit: "套",
    series: [{ y: 2025, n: 5 }, { y: 2026, n: 32 }, { y: 2027, n: 55 }, { y: 2028, n: 100 }],
    target: "100 套、400 枚导弹、25 辆雷达车（2028 年底）",
    steps: ["2025：5 辆发射车 + 1 辆雷达车先期到货", "2026：32 套（首批导弹约 128 枚）", "2027：基地设施陆续完成、第 4 个滨海作战群", "2028-12：全部交付；运输合同 2026-08 至 2028-07"],
    budget: "逾 NT$902 亿（2021–2030）",
    risk: "美方产能与交付排序、人员编满；2027 年的中间数为按线性分配的编者估算。",
    link: "hcds",
    conf: "reported",
    src: "Taipei Times 2026-08-31 · TSM 2026-08",
    url: "https://www.taipeitimes.com/News/front/archives/2026/08/31/2003863406",
  },
  {
    id: "p-himars",
    item: "HIMARS 发射车",
    unit: "套",
    series: [{ y: 2024, n: 11 }, { y: 2026, n: 29 }, { y: 2028, n: 70 }, { y: 2030, n: 111 }],
    target: "合计 111 套（首案 29 + 追加 82）、ATACMS 504 枚",
    steps: ["2024-11：首批 11 套", "2026：其余 18 套（部分弹药延至 2027）", "追加 82 套 / 420 枚 ATACMS：待立法机构审议拨款与签约", "2028 与 2030 的中间数为编者估算，非官方时间表"],
    budget: "首案 NT$325 亿（2020–2027）；追加案上限 US$40.5 亿",
    risk: "特别预算被削减至 NT$7,800 亿；弹药产能。",
    link: "himars",
    conf: "reported",
    src: "Taiwan News 2025-05-05 · TSM 2026-01 · SCMP 2026-10-01",
    url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/",
  },
  {
    id: "p-hf",
    item: "雄风系列（累计交付）",
    unit: "枚",
    series: [{ y: 2022, n: 0 }, { y: 2026, n: 1000 }, { y: 2030, n: 1200 }, { y: 2035, n: 1432 }],
    target: "累计逾 1,400 枚在列（含 HCDS）；台方称需求约 1,600 枚；另加 232 枚改良型（2027–2035）",
    steps: ["2022–2026：逾 1,000 枚（NCSIST）", "2027 起：年度预算 232 枚改良型，8 年", "2030 与 2035 的数值为编者估算（1,000 + 232 线性）"],
    budget: "第一期 NT$356 亿；蟠龙 NT$440 亿；改良型 NT$220 亿",
    risk: "兵员编满（发射车暂存）；立法机构审查；抗干扰芯片供应。",
    link: "hf23",
    conf: "reported",
    src: "Taiwan News 2026-07-26 / 09-26 · Taipei Times 2026-09-28",
    url: "https://www.taipeitimes.com/News/front/archives/2026/09/28/2003864997",
  },
  {
    id: "p-mine",
    item: "快速布雷艇",
    unit: "艘",
    series: [{ y: 2022, n: 4 }, { y: 2025, n: 4 }, { y: 2026, n: 10 }],
    target: "10 艘（2026 年底）；合约含 2028–2029 可追加",
    steps: ["2022-01：前 2 艘服役，共 4 艘", "2025-04：6 艘决标，原定 2027 完成、提前至 2026-12-31", "2028–2029：可选追加"],
    budget: "NT$15.48 亿（6 艘）",
    risk: "船速 14 节；3 级海况限制；水雷库存不明。",
    link: "minelayers",
    conf: "confirmed",
    src: "Taiwan News 2026-08-30 · Army Recognition 2025-04",
    url: "https://www.taiwannews.com.tw/news/6430343",
  },
  {
    id: "p-tc",
    item: "沱江级飞弹快艇",
    unit: "艘",
    series: [{ y: 2015, n: 1 }, { y: 2021, n: 2 }, { y: 2024, n: 7 }, { y: 2026, n: 12 }],
    target: "12 艘全部交付（2026-11-19）",
    steps: ["2014 首艇；2021 塔江；2024-03 前 7 艘（含原型）", "2026-03 起第二批「丹江」等陆续服役；2026-11-19 第 12 艘「宝江」"],
    budget: "多年期项目",
    risk: "小艇在战时的生存性；与海巡舰同属近岸火力平台。",
    link: "tuochiang",
    conf: "confirmed",
    src: "USNI 2026-11-26 · Janes 2026-11-23",
    url: "https://news.usni.org/2026/11/26/taiwan-navy-receives-last-tuo-chiang-class-missile-corvettes",
  },
  {
    id: "p-cheetah",
    item: "猎豹 105 mm 轮式战车（累计）",
    unit: "辆",
    series: [{ y: 2027, n: 8 }, { y: 2028, n: 22 }, { y: 2029, n: 50 }, { y: 2030, n: 86 }, { y: 2031, n: 122 }, { y: 2032, n: 158 }, { y: 2033, n: 178 }],
    target: "178 辆（2027–2033）",
    steps: ["2027：8 辆；2028：14；2029：28；2030：36；2031：36；2032：36；2033：20（年度交付，图中为累计）"],
    budget: "NT$570.7 亿",
    risk: "2027 年总预算尚需立法机构审议。",
    link: "armor",
    conf: "reported",
    src: "Taiwan News 2026-09-01",
    url: "https://www.taiwannews.com.tw/news/6431357",
  },
  {
    id: "p-kuaichi",
    item: "「快驰」无人艇",
    unit: "艘",
    series: [{ y: 2026, n: 120 }, { y: 2027, n: 400 }, { y: 2029, n: 900 }, { y: 2031, n: 1320 }],
    target: "1,320 艘（至 2031 年）",
    steps: ["2026：追加预算首批 120 艘（NT$30.14 亿）", "2027–2031：分三组配给滨海作战、陆战队、陆军特战", "中间数为编者线性估算"],
    budget: "NT$296.6 亿",
    risk: "立法机构版本把总额压至 NT$2,400 亿 / 年上限 NT$400 亿，节奏将慢于原计划。",
    link: "kuaichi",
    conf: "reported",
    src: "Shugart 2026-09-10 · Diplomat 2026-08",
    url: "https://thomasshugart.substack.com/p/the-daily-ish-update-5a6",
  },
  {
    id: "p-uav",
    item: "滨海攻击无人机",
    unit: "架",
    series: [{ y: 2027, n: 40000 }, { y: 2029, n: 120000 }, { y: 2031, n: 208200 }],
    target: "208,200 架（至 2031 年）；首批 2027 年约 4 万架",
    steps: ["2026-08：特别条例送审 → 立法机构各版本推迟至 2027 年以后", "2027：首批约 4 万架（台方规划）", "2029 为编者估算"],
    budget: "NT$2,100 亿（行政机构版）→ NT$2,400 亿封顶（国民党版，年度上限 NT$400 亿）",
    risk: "预算被削减约 45%；产业链；抗干扰。",
    link: "coastal-attack",
    conf: "reported",
    src: "Diplomat 2026-08 / 09",
    url: "https://thediplomat.com/2026/08/as-taiwans-drone-budget-debate-drags-on-time-is-running-out/",
  },
  {
    id: "p-altius",
    item: "ALTIUS 系列（700M / 600）",
    unit: "架",
    series: [{ y: 2026, n: 291 }, { y: 2029, n: 1200 }, { y: 2033, n: 2323 }],
    target: "291（600M）+ 1,554（700M）+ 478（600ISR）= 2,323 架；2033-06 交齐",
    steps: ["2026-Q4：第二批开始交货", "2033-06：最终交付期限（已延后）"],
    budget: "首批约 NT$35.4 亿；追加 US$11 亿",
    risk: "电子干扰下信号抖动与 GPS 失锁（2026-06 测试报道）。",
    link: "altius",
    conf: "reported",
    src: "联合早报 2026-08-27 · Diplomat 2026-08",
    url: "https://www.zaobao.com.sg/news/china/story20260827-9582589",
  },
];

// ---------------- 在研项目成熟度 ----------------
export const RD_STAGES = ["概念", "原型展示", "试验验证", "小批生产", "量产交付"] as const;
export interface RdRow {
  id: string;
  name: string;
  stage: number; // 0-4
  target: string;
  timeline: string;
  partner: string;
  threat: string;
  link?: string;
  conf: Confidence;
  src: string;
  url: string;
}

export const AL_RD: RdRow[] = [
  { id: "r-kc", name: "快驰无人艇（Kuai Chi）", stage: 2, target: "1,320 艘，2031", timeline: "2025-08 实弹验证；2026 首批 120 艘预算送审", partner: "NCSIST · Lungteh", threat: "海上输送与抢滩：迫使护航舰分散防御", link: "kuaichi", conf: "reported", src: "Janes 2025-09 · Shugart 2026-09", url: "https://www.janes.com/osint-insights/defence-news/defence/tadte-2025-taiwan-develops-new-usv-as-counter-invasion-weapon" },
  { id: "r-mine", name: "自主水下水雷 / 自航水雷", stage: 1, target: "弥补空投水雷缺口", timeline: "TADTE 2025 展示原型；成熟度未公布", partner: "NCSIST · Anduril（C-500M）", threat: "海上输送与后勤：按需、隐蔽、可重新布放", link: "autonomous-mine", conf: "reported", src: "Asian Military Review 2025-09 · TSM 2026-04", url: "https://tsm.schar.gmu.edu/taiwans-mine-warfare-gap-the-distance-between-concept-and-capability/" },
  { id: "r-bar", name: "Barracuda-500 台制版低成本巡航弹（卡车发射）", stage: 1, target: "单价 < US$25 万；18 个月内启动生产", timeline: "2025-09 展示；预计 2027 上半年起生产", partner: "NCSIST · Anduril", threat: "海上输送与后勤：廉价对舰 / 对岸饱和", conf: "reported", src: "Defense Post 2025-09-18", url: "https://thedefensepost.com/2025/09/18/taiwan-us-first-missile/" },
  { id: "r-cf4", name: "劲蜂四（Chien Feng IV）长航程巡飞弹", stage: 1, target: "设想接近 1,000 km，对舰", timeline: "TADTE 2025 展示", partner: "NCSIST · Kratos（MQM-178）", threat: "海上输送：海峡中部远程对舰", link: "mh3", conf: "reported", src: "Yahoo 2025-09-19", url: "https://www.yahoo.com/news/articles/taiwan-arms-show-vendors-bank-154317374.html" },
  { id: "r-mh3", name: "勁蜂三 X 翼反装甲巡飞弹", stage: 2, target: "对上岸装甲车辆", timeline: "作战测试 2025 年底完成，随后可量产", partner: "NCSIST", threat: "滩头阵地：对装甲车辆与指挥所", link: "mh3", conf: "reported", src: "Yahoo 2025-09-19", url: "https://www.yahoo.com/news/articles/taiwan-arms-show-vendors-bank-154317374.html" },
  { id: "r-hf3er", name: "增程雄风三型「蟠龙」", stage: 3, target: "更远射程、更强抗干扰", timeline: "2023–2026 研发与量产同步；产量超过人员编组速度", partner: "NCSIST", threat: "海上输送：外推打击纵深", link: "hf23", conf: "reported", src: "Taiwan News 2026-07-26 · Shugart 2026-09-10", url: "https://www.taiwannews.com.tw/news/6408356" },
  { id: "r-hf-jam", name: "改良型雄二 / 雄三（抗干扰芯片）", stage: 2, target: "232 枚（2027–2035）", timeline: "2026-09 台方规划；2027 年预算送审", partner: "NCSIST", threat: "海上输送：对抗解放军新型舰艇与两栖车的电子对抗", link: "hf23", conf: "reported", src: "Taipei Times 2026-09-28", url: "https://www.taipeitimes.com/News/front/archives/2026/09/28/2003864997" },
  { id: "r-uuv", name: "大型无人潜航器（UUV）", stage: 1, target: "近岸隐蔽侦察 / 布雷 / 攻击", timeline: "Lungteh 与英国 MSubs 合作，目标 2026 年完成", partner: "Lungteh · MSubs · Marine AI", threat: "海上输送与后勤：水下无人威胁", conf: "reported", src: "Asian Military Review 2025-09", url: "https://www.asianmilitaryreview.com/2025/09/taiwan-drops-hints-of-future-naval-defence-using-unmanned-systems-foc/" },
  { id: "r-hk", name: "海鲲号国造潜舰（后续 7 艘）", stage: 2, target: "共 8 艘", timeline: "2025-11 交付期限已逾期；后续艇预算冻结", partner: "台船（CSBC）", threat: "海上输送：近岸水下威胁", link: "subs", conf: "reported", src: "Focus Taiwan 2026-11-04", url: "https://focustaiwan.tw/politics/202611040021" },
  { id: "r-light", name: "「震海」2,000 吨护卫舰与「次世代轻巡」原型", stage: 0, target: "两艘 2,000 吨防空反潜；原型第二阶段 NT$1 亿已解冻", timeline: "2026 年预算 NT$245 亿（震海）；原型第二阶段 2026-11 解冻", partner: "海军 · 台船", threat: "海上输送：区域防空与反舰", conf: "reported", src: "Taipei Times 2025-08-25 · Focus Taiwan 2026-11-04", url: "https://www.taipeitimes.com/News/front/archives/2025/08/25/2003842614" },
];

// ---------------- 中国政府表态（原文摘录不改写） ----------------
export interface AlVoice {
  date: string;
  who: string;
  q?: string;
  text: string;
  src: string;
  url: string;
}

export const AL_VOICES: AlVoice[] = [
  {
    date: "2025-12-18",
    who: "外交部发言人 郭嘉昆",
    q: "美国已经通过了向台湾出售价值 110 亿美元的军品，为历史上金额最高。中方对此有何评论？",
    text: "美方公然宣布巨额售台先进武器计划，严重违反一个中国原则和中美三个联合公报，严重损害中国主权、安全和领土完整，严重破坏台海和平稳定，向“台独”分裂势力发出严重错误信号。中方对此坚决反对，强烈谴责。岛内“台独”分裂势力以武谋“独”、以武拒统，大肆挥霍老百姓血汗钱购买武器，不惜把台湾变成火药桶，挽救不了“台独”必然灭亡的命运，只会加速把台海推向兵凶战危的境地。美方以武助“独”只会引火烧身，以台制华绝对不会得逞。台湾问题是中国核心利益中的核心，是中美关系第一条不可逾越的红线，任何人都不要低估中国政府和中国人民捍卫国家主权和领土完整的坚定意志和强大能力。",
    src: "外交部 / 新华社 2025-12-18",
    url: "https://cn.chinadiplomacy.org.cn/2025-12/18/content_118235363.shtml",
  },
  {
    date: "2025-12-18",
    who: "国台办发言人 陈斌华",
    text: "民进党当局顽固“倚美谋独”“以武谋独”，不断鼓吹所谓“防卫决心”，不惜把台湾变成“火药桶”“弹药库”，不惜让台湾民众充当“台独”炮灰，只会给台湾同胞带来深重灾难……正告民进党当局，祖国统一势不可挡，如果“台独”分裂势力胆敢突破红线，我们必将迎头痛击。",
    src: "新华网 2025-12-18",
    url: "https://www.news.cn/tw/20251218/f669a647c5fc40f78a0e28932ee3a63f/c.html",
  },
  {
    date: "2025-12-19",
    who: "外交部发言人 郭嘉昆",
    text: "无论向台湾卖多少先进武器，都阻挡不了中国终将统一、也必将统一的历史大势。中方将采取一切必要措施维护国家主权和领土完整。……台海和平稳定的真正威胁，是赖清德当局“台独”分裂活动和外部势力介入。",
    src: "观察者网 / 北京日报 2025-12-19",
    url: "https://www.guancha.cn/internation/2025_12_19_800986.shtml",
  },
  {
    date: "2025-08-27",
    who: "国台办发言人 朱凤莲",
    q: "台行政机构通过 2026 年度总预算案，防务预算达新台币 9495 亿元……",
    text: "赖清德当局顽固坚持“台独”分裂立场，为一党私利，企图“以武谋独”，罔顾岛内民意，大肆挥霍民脂民膏，大搞“全民皆兵”，把台湾民众绑上“台独”战车，升高台海紧张局势，是对台湾民众安全与利益的最大威胁。……统一大势不可阻挡，“倚美谋独”注定失败，“以武谋独”必将自取灭亡。",
    src: "北京市台办转载国台办发布会 2025-08-27",
    url: "https://www.bjstb.gov.cn/bjtb/ywdt/qwfb2/1354414/index.html",
  },
  {
    date: "2026-05-27",
    who: "国台办发言人 陈斌华",
    text: "我们坚决反对美国向中国台湾地区出售武器的立场一贯、明确、坚定。民进党当局妄图“倚美谋独”、“以武拒统”，注定是螳臂当车、自取灭亡。……正告民进党当局，祖国统一势不可挡，买再多武器都是螳臂当车，只会让“台独”加速败亡。",
    src: "深圳市台办辑录国台办发布会 2026-05-27",
    url: "https://tb.sz.gov.cn/ztzl/gtbxwfbhjl/content/post_1729435.html",
  },
  {
    date: "2026-06-17",
    who: "国台办发言人 陈斌华（辑录）",
    text: "“保护费”换不来保护，“以武谋独”只会将台湾一步步带向灾难深渊，让台湾民众成为“台独”炮灰。台湾的前途、台湾同胞的安全保障和利益福祉，始终系于两岸关系和平发展和祖国统一。只有反对“台独”分裂，台海才能和平安宁。只有实现祖国完全统一，台湾才能永保太平。",
    src: "国台办官网 2026-06",
    url: "https://www.gwytb.gov.cn/xwdt/xwfb/xwfbh/202606/t20260617_12771495.htm",
  },
  {
    date: "2026-09-16",
    who: "国台办发言人 朱凤莲",
    q: "台行政部门通过的 2027 年度防务预算与特别预算占 GDP 接近 4%……",
    text: "民进党当局为一党政治私利，妄图“以武谋独”、“倚美谋独”，变本加厉挥霍台湾民众血汗钱，在穷兵黩武的邪路上狂奔，不仅挤占岛内民生社会福利开支，损害台湾民众切身利益，更将台湾一步步带向更危险的境地，让台湾民众成为“台独”炮灰。",
    src: "环球网 / 腾讯新闻 2026-09-16",
    url: "https://news.qq.com/rain/a/20260916A05V0200",
  },
  {
    date: "2022-08-10",
    who: "《台湾问题与新时代中国统一事业》白皮书",
    text: "我们不承诺放弃使用武力，保留采取一切必要措施的选项，针对的是外部势力干涉和极少数“台独”分裂分子及其分裂活动，绝非针对广大台湾同胞。",
    src: "国务院台办 · 国务院新闻办 2022-08",
    url: "https://www.gwytb.gov.cn/",
  },
];

export const AL_LOGIC: { h: string; p: string }[] = [
  { h: "性质：内政", p: "台湾是中国的一部分，台湾问题纯属中国内政。统一进程不取决于任何一方的武器数量，外部势力的军售与「以台制华」「以武助独」只会引火烧身。" },
  { h: "对象：分裂势力与外部势力", p: "中国政府公开表述一贯针对「台独」分裂势力与外部势力干涉，不针对广大台湾同胞；争取和平统一的前景，以最大诚意、尽最大努力。" },
  { h: "对台军购的判断：花钱买不来安全", p: "国台办称这些采购是「保护费」「提款机」，挤占民生；台湾地区领导人办公室与防务部门则称对美军购是维护台海稳定的必要手段。本站同时给出台方称法与外界评估，供比较。" },
  { h: "关于本页的「损失评估」", p: "本页对各类武器与战术标注「影响等级」，是为了让读者看懂外界与台方设想中的「抗登陆」逻辑，并非鼓吹战争；它们是公开信息的相对排序，不是对作战结果的预测。" },
];

// ---------------- 制约因素（外界公开评估） ----------------
export interface Constraint {
  h: string;
  body: string;
  affects: string[]; // AL_SYSTEMS id
  conf: Confidence;
  src: string;
  url: string;
}
export const AL_CONSTRAINTS: Constraint[] = [
  { h: "交付积压", body: "美国对台军售积压约 US$215 亿（2025-05），鱼叉岸基系统 100 套直到 2028 年底才能全部交付，HIMARS 追加案还要等待立法机构拨款与签约。", affects: ["hcds", "himars"], conf: "reported", src: "TSM 2025-05 / 2026-08", url: "https://tsm.schar.gmu.edu/taiwan-arms-sale-backlog-may-2025-update-budget-unfreezing-reports-reveal-new-information-about-delivery-timelines/" },
  { h: "预算被削减", body: "2026-05 立法机构把 NT$1.25 万亿特别条例削为 NT$7,800 亿，删去约 NT$4,700 亿国产无人系统经费；2026-08 总预算通过时，无人系统年度额度封顶 NT$400 亿（外界计算削减约 45%）。", affects: ["kuaichi", "coastal-attack"], conf: "reported", src: "Diplomat 2026-08 / 09", url: "https://thediplomat.com/2026/09/taiwan-finally-passed-its-2026-budget-what-got-cut/" },
  { h: "人手不足", body: "增程雄三产量超过滨海作战指挥部的编组速度，部分新导弹与发射车暂存仓库，要靠 2027 年新兵补充。", affects: ["hf23"], conf: "reported", src: "Shugart 2026-09-10 (UDN VIP)", url: "https://thomasshugart.substack.com/p/the-daily-ish-update-5a6" },
  { h: "布雷能力短板", body: "布雷艇航速仅 14 节、限 3 级海况；无空投水雷；扫雷力量老化；水雷总量未公布。", affects: ["minelayers"], conf: "reported", src: "TSM 2026-04", url: "https://tsm.schar.gmu.edu/taiwans-mine-warfare-gap-the-distance-between-concept-and-capability/" },
  { h: "电子战脆弱", body: "ALTIUS-600M 2026-06 电磁干扰测试出现信号抖动和 GPS 失锁；国台办称台军自制反无人机系统验收被打「零分」。", affects: ["altius", "coastal-attack"], conf: "reported", src: "壹蘋 / ZAKER 2026-07 · 国台办 2026-05-27", url: "https://tb.sz.gov.cn/ztzl/gtbxwfbhjl/content/post_1729435.html" },
  { h: "弹药深度", body: "SCMP 等指出 HIMARS 弹药短缺是真正的瓶颈；台方自己也承认需要「每艘目标 2–4 枚」的存量，并因此追加 232 枚。", affects: ["himars", "hf23"], conf: "reported", src: "SCMP 2026-10-01 · Taipei Times 2026-09-28", url: "https://www.scmp.com/news/china/military/article/3369442/why-us-himars-missile-shortfalls-raise-stakes-potential-taiwan-strait-conflict" },
  { h: "潜艇与大型平台严重迟缓", body: "海鲲号 2025-11 的交付期限已逾期，后续 7 艘经费冻结，NASAMS 合同仍未签署（2026-11）。", affects: ["subs", "ad"], conf: "reported", src: "Focus Taiwan 2026-11-04", url: "https://focustaiwan.tw/politics/202611040021" },
  { h: "先期压制与数量对比", body: "解放军在火力、舰艇、飞机与无人机数量与体系上占优，对机场、雷达、港口、发射阵地的先期压制，本身就是对上述所有武器的最大制约；台方的「反登陆」依赖足够长的预警与分散。", affects: ["hcds", "hf23", "himars", "minelayers"], conf: "unverified", src: "编者综合（本站「解放军东部战区」页）", url: "https://www.globalsecurity.org/military/world/taiwan/army.htm" },
];

// ---------------- 解放军公开可见的投送与后勤依托（外界观察，非官方清单） ----------------
export interface PlaPlatform {
  name: string;
  role: string;
  public: string; // 公开信息
  exposure: string; // 对应的台方威胁
  img?: string;
  imgNote?: string;
  conf: Confidence;
}
export const PLA_LOGISTICS: PlaPlatform[] = [
  { name: "071 型综合登陆舰 / 075 型两栖攻击舰（076 型已下水）", role: "大型两栖投送与直升机 / 气垫艇母舰", public: "东部战区海军部署的两栖舰数量由官方公布为准；外界关注 075 与 076 的服役进度。", exposure: "海上输送阶段，面对反舰导弹、水雷、无人艇与潜艇的综合威胁。", img: "b10-landing-ship", imgNote: "071 型综合登陆舰", conf: "reported" },
  { name: "726 型气垫登陆艇 / 登陆艇 / 05 式两栖车", role: "水际换乘与抢滩", public: "东部战区海军陆战队与两栖合成旅公开训练；官方未公布数量。", exposure: "抢滩阶段，浅水水雷、障碍、岸基火力与无人机。", img: "b10-amphib-exercise", imgNote: "示意：两栖突击车入水（美军 AAV，非解放军）", conf: "reported" },
  { name: "民用滚装船、渡轮与驳船", role: "大宗装备与物资的海上运输", public: "依据国防动员法与交通战备制度可征用；外界注意到近年新建的、带有坡道与对接设施的大型滚装船。", exposure: "海上输送与后勤阶段：吨位大、航速慢、自卫能力有限，是外界最关注的脆弱环节。", img: "b10-roro", imgNote: "示意：民用滚装渡轮（湛江）", conf: "reported" },
  { name: "模块化栈桥 / 浮式码头 / 港口启用", role: "在没有完好港口时卸载", public: "外界 2025 年起多次观察到新型栈桥驳船；官方未做说明。", exposure: "后勤阶段：水雷、近岸火力与无人艇；受海况影响极大。", conf: "unverified" },
  { name: "气垫艇与直升机 / 运输机空中投送", role: "绕开固定障碍的投送", public: "直 -20、运 -20 等可由官方发布素材核对；本站不推断数量。", exposure: "滩头与后勤阶段：防空导弹、刺针与武装直升机；NASAMS 与天弓防空。", img: "b10-hovercraft", imgNote: "示意：气垫登陆艇（美军 LCAC，非解放军）", conf: "reported" },
  { name: "扫雷与反水雷力量（扫雷舰艇、无人扫雷、直升机反水雷）", role: "清除航道与港口入口的水雷", public: "官方公开资料有限；外界认为是近年补强的重点。", exposure: "水雷与阻绝：清除时间远长于布设时间。", img: "b10-minesweeper", imgNote: "示意：台军永嘉号扫雷舰（对手方）", conf: "unverified" },
];

// ---------------- 来源与边界 ----------------
export const AL_BOUNDARY: string[] = [
  "仅使用公开来源：台方防务部门报告与新闻稿、美方 DSCA 通报、Taipei Times / Taiwan News / Focus Taiwan / USNI / Janes / Asian Military Review / The Diplomat、乔治梅森大学台湾安全监测（TSM）、中国政府官网与新华社、人民网等。",
  "不收录坐标、阵地、库存清单、部队驻地到连排级信息，也不描述攻防战术细节；表中的「影响等级」是编者综合公开研判的相对排序，不是仿真结果。",
  "标「报道」的数字可能与台方官方口径不同；如 NCSIST 5 年交付「逾 1,000 枚雄风」与「2,577 枚各型导弹」属于不同口径，不可相加。",
  "关于水雷、布雷与港口阻绝，台方并未公开战时具体计划，相关战术条目的可信度为「待核实」。",
  "官方发言原文摘录一律不改写，包括其中的「台独」「火药桶」「倚美谋独」等用词。",
  "解放军公开信息有限；对解放军数量与部署的说法，一律标「外界观察 / 估算」。",
];
