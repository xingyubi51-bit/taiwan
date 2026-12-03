// ============ 第九批：新时代的单兵与小编队（班 / 小组 / 排 / 连）武器权重变化 ============
// 口径：
// 1. 「权重指数」是编者依据公开报道做的判断性示意（0–10），不是官方数据，也不是统计结果，仅用于直观看出变化方向。
// 2. 小编队人数为类型参考，不是台方或解放军的官方编制表；公开资料中没有统一、权威的班排编制数字。
// 3. 只写组织与装备配置，不写战术动作、位置或行动方案。
import type { Confidence } from "./core";

export const SQUAD_AS_OF = "2026-12";

export interface Weight {
  cat: string;
  p1: number; // 2016–2021
  p2: number; // 2022–2024
  p3: number; // 2025–2026
  why: string;
}

export const WEIGHTS: Weight[] = [
  { cat: "步枪 / 班用机枪（传统火力）", p1: 8, p2: 6, p3: 5, why: "仍是基础，但对抗无人机、装甲与远距离目标时不再是决定因素" },
  { cat: "单兵 / 班级反装甲（标枪、红隼、AT4、TOW-2B）", p1: 4, p2: 6, p3: 8, why: "台方 2022 后把红隼、标枪列为新兵必训；特别条例原案 70 套标枪、24 套 TOW-2B；旅直属反装甲连" },
  { cat: "便携防空（刺针）", p1: 3, p2: 5, p3: 7, why: "刺针下沉到宪兵防空连、空军警卫旅、陆战队；2026 年编列 NT$110 亿购刺针（2026–2030）" },
  { cat: "营连级监侦无人机", p1: 2, p2: 5, p3: 8, why: "「国家队」民规机、红雀、ALTIUS-600ISR 478 架；监侦型规划 1,446 架" },
  { cat: "FPV / 巡飞弹（攻击型）", p1: 1, p2: 4, p3: 9, why: "Switchblade 300 685 架、ALTIUS 2,032 架、滨海攻击型规划 208,200 架" },
  { cat: "反无人机（便携、手持、车载）", p1: 1, p2: 3, p3: 8, why: "635 套便携反无人机、M-ACE 链炮车、步兵反无人机训练；但国产验收屡败" },
  { cat: "电子战 / 抗干扰与通信韧性", p1: 3, p2: 5, p3: 8, why: "汉光 42 暴露 GPS 失联、链路中断；台湾战术网络、部队觉知套件被写入追加预算" },
  { cat: "迫击炮 / 小口径火力支援", p1: 5, p2: 5, p3: 6, why: "联兵营火力支援连保留迫击炮排；与无人机观测结合" },
  { cat: "数字终端与态势共享", p1: 2, p2: 4, p3: 7, why: "TTN / TAK：把无人机、炮兵与步兵串成杀伤链" },
];

export interface LevelRow {
  level: string;
  before: string;
  after: string;
  plan: string;
  conf: Confidence;
  src: string;
  url: string;
}

const NPF = "https://www.npf.org.tw/3/21019";
const LTN = "https://def.ltn.com.tw/article/breakingnews/5311869";
const GTI23 = "https://globaltaiwan.org/2023/02/taiwan-military-force-restructuring-plan-and-the-extension-of-conscripted-military-service/";
const TT_CONS = "https://www.taipeitimes.com/News/front/archives/2026/02/01/2003851560";
const TT_REF = "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522";

export const LEVEL_ROWS: LevelRow[] = [
  { level: "单兵", before: "T91 步枪、少量红隼 / AT4 / M72；刺针与标枪只在专业分队", after: "义务役一年；新训 8 周内训练机枪、无人机、反装甲导弹、刺针；红隼、标枪、刺针、无人机进入新兵训练纲要", plan: "T112 + 智能瞄具（宪兵规划）、M4A1（陆战 77 旅拟议）；新兵反无人机训练强化", conf: "reported", src: "GTI 2023-02 / Taipei Times 2026-02-01 / Defense Post 2026-10", url: GTI23 },
  { level: "班（约 8–12 人）", before: "班用机枪（T75）+ 步枪；班级无人机极少", after: "公开资料没有统一班编制数字；2026 起新兵编入联合兵种旅，班内要有会操作无人机、反装甲、刺针的人", plan: "FPV / 小型侦察机下沉到班排；手持反无人机装备", conf: "unverified", src: "编者综合", url: TT_CONS },
  { level: "排（约 25–40 人）", before: "联兵营内分散编组的反装甲排、迫击炮排、刺针排", after: "2025-12：反装甲排重整为连，升为旅直属", plan: "排级监侦无人机；数字终端", conf: "reported", src: "自由时报 2026-01-17", url: LTN },
  { level: "连（约 100–140 人）", before: "2019 起联兵营：3–4 个战车 / 机步连 + 火力支援连（迫击炮排、反装甲飞弹排、刺针飞弹排、狙击组）；营部有海空陆航联络官与 UAV 图资分析官", after: "旅直属反装甲连；台东、花莲无人机中队；陆战队戒护营", plan: "无人机中队并入营或炮指部", conf: "reported", src: "国家政策研究基金会 2019-07 / 自由时报", url: NPF },
  { level: "营（约 700–1,000 人）", before: "战车营、机械化步兵营按兵科划分", after: "联兵营（2019 起）→ 联合兵种旅（2026-01）；陆军无人机营；陆战队无人机营 / 火力营；空军警卫、宪兵防空连", plan: "火箭炮连扩营；无人机并入军团炮兵指挥部；空军警卫旅", conf: "reported", src: "自由时报 2026-01-17 / Taipei Times 2026-10-24", url: TT_REF },
];

export interface BuyRow {
  item: string;
  qty: string;
  status: string;
  conf: Confidence;
  src: string;
  url: string;
  rangeId?: string;
}

export const BUY_ROWS: BuyRow[] = [
  { item: "刺针（Stinger）便携防空导弹", qty: "NT$110.3 亿，原计划分 6 年（至 2031），缩为 5 年（至 2030）", status: "采购中；2028–2030 年可能再获数千枚（Taipei Times 推测）", conf: "reported", src: "Taipei Times 2026-10-01", url: "https://www.taipeitimes.com/News/taiwan/archives/2026/10/01/2003865190", rangeId: "stinger" },
  { item: "标枪（Javelin）", qty: "70 套 / 1,050 枚（特别条例原案）", status: "美方已知会国会", conf: "confirmed", src: "RFI 2026-01-19", url: "https://www.rfi.fr/cn/%E6%94%BF%E6%B2%BB/20260119-1-25%E5%85%86%E5%85%83%E7%89%B9%E5%88%AB%E9%A2%84%E7%AE%97-%E5%8F%B0%E5%9B%BD%E9%98%B2%E9%83%A8%E5%85%AC%E5%BC%80%E7%AD%B9%E8%B4%AD7%E7%B1%BB%E6%AD%A6%E5%99%A8%E6%95%B0%E9%87%8F%E6%B6%B5%E7%9B%9620%E4%B8%87%E6%97%A0%E4%BA%BA%E6%9C%BA%E7%AD%89", rangeId: "javelin" },
  { item: "拖式 2B（TOW-2B）", qty: "24 套 / 1,545 枚", status: "美方已知会国会", conf: "confirmed", src: "RFI 2026-01-19", url: "https://www.rfi.fr/cn/%E6%94%BF%E6%B2%BB/20260119-1-25%E5%85%86%E5%85%83%E7%89%B9%E5%88%AB%E9%A2%84%E7%AE%97-%E5%8F%B0%E5%9B%BD%E9%98%B2%E9%83%A8%E5%85%AC%E5%BC%80%E7%AD%B9%E8%B4%AD7%E7%B1%BB%E6%AD%A6%E5%99%A8%E6%95%B0%E9%87%8F%E6%B6%B5%E7%9B%9620%E4%B8%87%E6%97%A0%E4%BA%BA%E6%9C%BA%E7%AD%89", rangeId: "tow2b" },
  { item: "Switchblade 300 巡飞弹", qty: "685 架（2024 年决标）", status: "交付中", conf: "reported", src: "壹蘋 2026-10-13", url: "https://news.nextapple.com/politics/20261013/F66C6F935DF4CE17D2C64FB12ECE9BBF", rangeId: "switchblade300" },
  { item: "ALTIUS-600M", qty: "291 架", status: "已有部分交付；2026-06 实弹测试", conf: "reported", src: "壹蘋 2026-10-13 / ZAKER", url: "https://app.myzaker.com/article/6a46e2ff7f780b2c69000000", rangeId: "altius600m" },
  { item: "ALTIUS-700M / 600ISR", qty: "1,554 + 478 架（约 NT$269 亿）", status: "2026 年第四季起交货，2033-06 交齐", conf: "reported", src: "联合早报 2026-08-27", url: "https://www.zaobao.com.sg/news/china/story20260827-9582589", rangeId: "altius600m" },
  { item: "滨海攻击型 / 监侦型无人机", qty: "208,200 / 1,446 架（原规划）；首批 2027 年 4 万余 / 600 余架", status: "条例与追加预算博弈中", conf: "reported", src: "大纪元 2026-09-03", url: "https://www.epochtimes.com/gb/26/9/3/n14842063.htm", rangeId: "coastal-fpv" },
  { item: "便携式反无人机系统", qty: "635 套（侦测 4 km / 干扰 2 km）", status: "原案被删，防务部门称将检讨", conf: "reported", src: "GTI 2026-09", url: "https://globaltaiwan.org/2026/09/taiwan-shift-course-drone-production/" },
  { item: "自杀无人艇", qty: "1,320 艘（2027–2031）", status: "规划中", conf: "reported", src: "央视《两岸观察》2026-12-02", url: "https://www.chinanews.com.cn/gn/2026/12-02/10741041.shtml" },
  { item: "T112 步枪加智能瞄具、遥控武器站、巡飞弹（宪兵）", qty: "数量未公布", status: "宪兵五年计划", conf: "reported", src: "The Defense Post 2026-10-12", url: "https://thedefensepost.com/2026/10/12/taiwan-military-police-overhaul/" },
  { item: "M4A1、M4 无后坐力炮、刺针（陆战 77 旅拟议）", qty: "数量未公布", status: "拟议重建", conf: "unverified", src: "Taiwan Security Monitor 2026-01-19", url: "https://tsm.schar.gmu.edu/weekly-security-review-1-19-26/" },
];

export interface TeamType {
  name: string;
  size: string;
  gear: string;
  role: string;
  tw: string;
  pla: string;
  img?: string;
  rangeId?: string;
}

export const TEAM_TYPES: TeamType[] = [
  { name: "反装甲小组", size: "2–3 人（类型参考）", gear: "标枪 / TOW-2B / 红隼 / AT4", role: "对装甲车辆、登陆车辆与火力点", tw: "联兵营火力支援连反装甲飞弹排 → 2025-12 旅直属反装甲连；宪兵配标枪；空军警卫配红隼；新兵必训", pla: "营连配 HJ-12 / HJ-8、PF-98A、PF-97/89；新型单兵火箭筒与 QJZ 系列", img: "b9-javelin-team", rangeId: "javelin" },
  { name: "便携防空小组", size: "2–3 人", gear: "刺针 / QW、FN 系列便携防空", role: "对低空飞机、直升机与大型无人机", tw: "联兵营刺针飞弹排；宪兵 228 营防空连；空军警卫旅；陆战 66 旅双联装刺针；新兵必训", pla: "营连配便携防空导弹，班组携带；PGZ-09 / 95 自行高炮伴随", img: "b9-stinger-team", rangeId: "stinger" },
  { name: "FPV / 巡飞弹小组", size: "2–3 人（操作员 + 副手 + 观察）", gear: "FPV、Switchblade 300、ALTIUS-600M；中科院 FPV", role: "近距攻击装甲、车辆、火力点或人员", tw: "陆军无人机营、陆战队无人机营、滨海作战群无人机单位", pla: "班排级自杀无人机；媒体称第 76 集团军步兵营班配无人机背包（转述）", img: "b9-fpv", rangeId: "switchblade300" },
  { name: "监侦无人机班", size: "3–5 人", gear: "ALTIUS-600ISR、红雀、民规机", role: "侦察、目标获得、校射", tw: "营侦察单位、炮兵指挥部、滨海作战群", pla: "营侦察排无人机班；第 73 集团军合成营无人装备训练", img: "b9-quadcopter" },
  { name: "反无人机班", size: "3–6 人", gear: "手持干扰枪、便携侦测+干扰套件、链炮车、刺针", role: "对小型无人机与巡飞弹", tw: "宪兵 M-ACE 规划、空军警卫、新兵训练；固定式反无人机验收失败", pla: "第 75 集团军山地步兵营：反无人机手 + 榴弹发射器手 + 反制枪；九三阅兵「铁三角」", img: "b9-counterdrone" },
  { name: "迫击炮组 / 狙击组", size: "3–4 人", gear: "60/81/120 mm 迫击炮、狙击与反器材步枪", role: "火力支援、精确打击点目标", tw: "联兵营火力支援连迫击炮排、狙击组", pla: "连营迫击炮；QBU-191/88 精确射手" },
  { name: "戒护 / 守护小队", size: "类型参考", gear: "步枪、刺针、反无人机装备", role: "守护导弹发射车、雷达站、关键设施", tw: "陆战队防空警卫群戒护营（义务役）、空军警卫旅、宪兵", pla: "—" },
  { name: "班组支援无人车", size: "与步兵班合编", gear: "弹药给养无人车、伤员后送", role: "伴随保障、减少班组暴露", tw: "尚无公开规模列装", pla: "2025 阅兵：班组支援无人车与步兵共同构成班组作战单元" },
];

export interface Evidence {
  title: string;
  fact: string;
  src: string;
  url: string;
  conf: Confidence;
}

/** 说明「权重提升」的公开例证（外军与战场报道），非台海预测 */
export const EVIDENCE: Evidence[] = [
  { title: "乌克兰：3 名士兵 + 地面无人车 + 重型轰炸无人机 + FPV", fact: "2026-08 维什涅韦附近，乌军第 5 独立突击基辅旅仅 3 名士兵，结合 UGV、重型轰炸无人机与 FPV，与约 40 名俄军交战约 45 分钟并守住阵地（报道）。", src: "自由时报自由军武频道 2026-08-25", url: "https://def.ltn.com.tw/article/breakingnews/5551799", conf: "reported" },
  { title: "俄乌两军都把无人机单位升格为成建制部队", fact: "乌克兰已成立独立「无人系统部队」；俄罗斯计划 2026 年底前建 7.88 万人的无人系统部队，下辖 7 个旅、15 个团、70 个营（报道）。", src: "自由时报自由军武频道 2026-08-25", url: "https://def.ltn.com.tw/article/breakingnews/5551799", conf: "reported" },
  { title: "美陆军 504 团 3 营：集中无人机的实验营被取消", fact: "约 600 人的专门无人机营在德国完成演习后结束实验，改把无人机排、侦察、电子战分散进各部队——说明「集中」与「下沉」仍在试验，不同军队做法不同。", src: "自由时报自由军武频道 2026-08-25", url: "https://def.ltn.com.tw/article/breakingnews/5551799", conf: "reported" },
  { title: "新加坡「新一代步兵营」：连设无人系统分队、班缩为 6 人战斗小组", fact: "每个步枪连 5 个排、每排 2 个 6 人战斗小组，每连设 2 个专门操作侦察与攻击无人机的「钢网」分队。", src: "联合早报 2026-10-27", url: "https://www.zaobao.com.sg/news/singapore/story20261027-9901349", conf: "reported" },
  { title: "美军步兵班：把步枪 / 机枪变成「步兵动能反无人机」", fact: "媒体综述称，AI 瞄准镜使步枪在 200 m 内、机枪在 400 m 内可拦截速度低于 50 m/s 的小型无人机；第 82 空降师旅战斗队配 30–48 架侦察无人机与 12 套巡飞弹系统（评论综述，数字待核实）。", src: "腾讯新闻 2026-04-18", url: "https://news.qq.com/rain/a/20260417A095HN00", conf: "unverified" },
  { title: "台方：新兵不再只做固守", fact: "新兵编入联合兵种旅，学习机枪、无人机、反装甲导弹、刺针；义务役步兵营与志愿役混编，用作「绑」的力量，志愿役用坦克和装步攻击——也就是说，小分队新武器和新训练直接决定义务役能不能参与作战。", src: "Taipei Times 2026-02-01", url: TT_CONS, conf: "reported" },
];

export const SQUAD_VIEW: { t: string; b: string }[] = [
  { t: "为什么权重上升", b: "第一，单兵武器在射程内可以击杀装甲与飞机：标枪、TOW-2B、刺针让一个 2–3 人小组就能对付高价值目标。第二，小型无人机把侦察与攻击送到班排：FPV 与巡飞弹单价低、可大量下发，把过去只有炮兵和航空兵才有的「精确打击」下沉到最小编队。第三，战场透明：无人机持续侦察使大编队难以隐蔽，分散的小编队生存率更高，因此台方强调机动、分散、隐蔽。" },
  { t: "权重上升 ≠ 一定决定战争走向", b: "单兵与小编队武器的作用，取决于通信、电子对抗、后勤、训练与指挥。台方自己公开的短板（训练合格率、GPS 失联、反无人机验收失败、志愿役员额）说明，纸面数量不等于战斗力；解放军同样把反无人机列为步兵必训，并公开软杀伤+硬摧毁「铁三角」，说明无人机对抗在两岸都是双向的。" },
  { t: "中国政府的表述", b: "官方不否认无人机对战争形态的影响：阅兵设无人作战群，同时强调「无人作战不是无人战争，决定打赢的最终因素还是人」；对台方，官方的判断是台军「靠几件装备以武拒统」改变不了力量对比，并反对美方「武装台湾」。原文见 #/reform?tab=voice。" },
];

export const PLA_SQUAD: { topic: string; fact: string; src: string; url: string; conf: Confidence }[] = [
  { topic: "轻型合成营的班排连营配置（本站 #/arms?tab=toe）", fact: "班约 9 人、排约 29 人、连约 134 人、营 750–850 人；营侦察排设无人机班，连营配 PF-98A、HJ-12、QW 便携防空等。", src: "本站 armsMisc 数据（外界分析整理）", url: "", conf: "reported" },
  { topic: "无人机背包与班级自杀无人机", fact: "媒体转述央视：第 76 集团军步兵营「全营人人能飞无人机」，班配可快拆携带约 6 架自杀无人机的背包，营自建维修车间。", src: "腾讯新闻 2025-09-05", url: "https://news.qq.com/rain/a/20250905A083ON00", conf: "unverified" },
  { topic: "反无人机成为步兵必修课", fact: "解放军报 2026-11-09：第 75 集团军某旅山地步兵营将反无人机训练纳入必训课目，配反无人机手、榴弹发射器手与无人机反制枪，催生多项有人无人协同战法。", src: "解放军报 / 人民网 2026-11-09", url: "http://military.people.com.cn/n1/2026/1109/c1011-40830433.html", conf: "confirmed" },
  { topic: "班组支援无人车", fact: "2025 阅兵：班组支援无人车与步兵共同构成班组作战单元，遂行弹药给养、物资器材伴随保障，必要时执行伤员输送；由陆军第 71 集团军为主抽组。", src: "新华社 / 国防部网 2025-09-03", url: "http://www.mod.gov.cn/gfbw/qwfb/16407156.html", conf: "confirmed" },
];
