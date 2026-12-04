// ============ 第九批：台方无人系统清单与「新时代无人战争」准备 · 解放军无人化对照 ============
// 口径：台方数量多为「规划 / 决标 / 上限」，不等于已到位；性能为公开报道，标可信度。不含坐标与作战细节。
import type { Confidence } from "./core";

export type DroneDomain = "空中" | "水面" | "水下与地面" | "反无人机";
export type DroneStatus = "服役" | "交付中" | "决标待交" | "规划中" | "试验" | "被删减或解约";

export const DRONE_DOMAINS: DroneDomain[] = ["空中", "水面", "水下与地面", "反无人机"];
export const DRONE_STATUS: Record<DroneStatus, string> = {
  服役: "#22c55e",
  交付中: "#84cc16",
  决标待交: "#38bdf8",
  规划中: "#f59e0b",
  试验: "#a78bfa",
  被删减或解约: "#ef4444",
};

export interface DroneSys {
  id: string;
  domain: DroneDomain;
  name: string;
  owner: string;
  role: string;
  cls: string; // 美军分组或量级
  status: DroneStatus;
  qty: string;
  /** 关联到射程示意的 id（见 data/ranges.ts） */
  rangeId?: string;
  perf: string;
  note?: string;
  conf: Confidence;
  src: string;
  url: string;
  img?: string;
}

const TN = "https://www.taiwannews.com.tw/news/6445235";
const GTI = "https://globaltaiwan.org/2026/09/taiwan-shift-course-drone-production/";
const DIP = "https://thediplomat.com/2026/05/taiwans-special-defense-budget-cut-will-cost-its-drone-capabilities/";
const ZAKER = "https://app.myzaker.com/article/6a46e2ff7f780b2c69000000";
const NA = "https://news.nextapple.com/politics/20261013/F66C6F935DF4CE17D2C64FB12ECE9BBF";
const UDN = "https://udn.com/news/story/10930/9454715";
const AMCHAM = "https://topics.amcham.com.tw/2026/09/why-maritime-drones-are-crucial-for-taiwans-security/";

export const DRONE_SYSTEMS: DroneSys[] = [
  // ---------- 空中 ----------
  { id: "civ-team", domain: "空中", name: "「无人机国家队」民用规格无人机（5 款）", owner: "陆海空三军", role: "战术侦察", cls: "Group 1", status: "服役", qty: "约 3,000 架（2022-09 宣布）、合计约 NT$66 亿（2023）", perf: "民用规格小型机，多为数公里级", note: "已拨交部队，但很少公开露面。", conf: "reported", src: "世界新闻网 2026-04-06", url: "https://worldjournal.com/wj/story/121220/9424006?zh-cn=", img: "b9-quadcopter" },
  { id: "plan48750", domain: "空中", name: "军备局 48,750 架无人机采购案（A–E 五型）", owner: "军备局 / 陆海空", role: "监侦与攻击", cls: "Group 1", status: "规划中", qty: "2025–2027 年 48,750 架，预算约 NT$500 亿", perf: "商规小型机", note: "决标需待预算；另见 #/industry。2026 年总预算内无人机经费 NT$634 亿保留。军备局公开征求案分型：A 型沉浸式 34,000（2026 年 7,500 + 2027 年 26,500）、B 型 4,300、C 型 3,950、D 型 5,800、E 型 700；DSET 估算现役「战斗相关」无人机约 5,000 架，详见 #/citykit?tab=小型无人机。", conf: "reported", src: "壹蘋新聞網 2026-10-13", url: NA },
  { id: "coastal-attack", domain: "空中", name: "滨海攻击型无人机（沉浸 / 投弹 / 自杀）", owner: "军备局委制 · 各作战区", role: "滩岸 0–50 km 带攻击", cls: "Group 1", status: "规划中", qty: "原规划 208,200 架；首批 2027 年「4 万余架」", rangeId: "coastal-fpv", perf: "国产机型作战距离远低于 50 km；单价约 US$800–1,000（出口小型机）", note: "2026-09-03 追加预算 559 亿含此项；立法机构版条例已纳入这三类。", conf: "reported", src: "GTI 2026-09 / 大纪元 2026-09-03", url: GTI, img: "b9-fpv" },
  { id: "coastal-recon", domain: "空中", name: "滨海监侦型无人机", owner: "军备局委制", role: "前沿侦察与目标获得", cls: "Group 1", status: "规划中", qty: "1,446 架；首批 2027 年「600 余架」", perf: "—", conf: "reported", src: "联合新闻网 2026-04-21 / 大纪元 2026-09-03", url: UDN },
  { id: "altius700", domain: "空中", name: "ALTIUS-700M（反甲型）/ ALTIUS-600ISR（监侦中继）", owner: "陆军（对美军购）", role: "反装甲 / 前端侦察与目标定位", cls: "Group 2–3", status: "决标待交", qty: "1,554 + 478 架；约 NT$269 亿；2026 年第四季起交货，2033-06 交齐", rangeId: "altius600m", perf: "600ISR 滞空约 3.5–4 小时；700M 带重型反装甲弹头", note: "600ISR 负责侦察定位、700M 接续攻击，意在连接「侦察—火力」。", conf: "reported", src: "联合早报 2026-08-27 / 壹蘋 2026-10-13", url: "https://www.zaobao.com.sg/news/china/story20260827-9582589", img: "altius" },
  { id: "altius600m", domain: "空中", name: "ALTIUS-600M 巡飞弹", owner: "陆军", role: "搜索并攻击装甲、车辆等高价值目标", cls: "Group 2", status: "交付中", qty: "291 架（2024 年决标，约 NT$35.4 亿）", rangeId: "altius600m", perf: "2026-06 实弹测试：无干扰下命中固定靶；电磁干扰课目出现信号抖动与 GPS 失锁（报道）", note: "台方尚未收到全部 ALTIUS-600、滨海侦察/攻击与 ALTIUS-700（2026-05 防务部门说明）。", conf: "reported", src: "壹蘋 2026-10-13 / ZAKER 2026-07-02 / Taiwan News 2026-05-26", url: "https://www.taiwannews.com.tw/news/6369916", img: "altius" },
  { id: "switchblade", domain: "空中", name: "神风-300（Switchblade 300）巡飞弹", owner: "陆军（对美军购）", role: "人员杀伤型，班排级可携行", cls: "Group 1", status: "交付中", qty: "685 架（2024 年决标，约 NT$17.4 亿）", rangeId: "switchblade300", perf: "单兵便携筒式发射；公开约 10 km 级", conf: "reported", src: "壹蘋 2026-10-13", url: NA, img: "arms-switchblade" },
  { id: "vbat", domain: "空中", name: "V-BAT 垂直起降无人机", owner: "海军（滨海作战指挥部）", role: "舰用 / 岸基监侦", cls: "Group 3", status: "决标待交", qty: "280 架，约 NT$360 亿（2026-08-31 签约）", rangeId: "vbat", perf: "垂直起降，无需跑道", note: "拟配属各滨海作战群的专属无人机单位。", conf: "reported", src: "Taiwan News 2026-09-23", url: TN, img: "b9-vbat" },
  { id: "albatross2", domain: "空中", name: "锐鸢二型（Albatross II）海搜战术型无人机", owner: "海军 / 中科院", role: "海上侦察与引导", cls: "Group 4", status: "决标待交", qty: "32 架，约 NT$167.8 亿（2026-08-31）；ZAKER 称原计划交付 36 架", rangeId: "albatross2", perf: "翼展约 12 m、滞空约 16 小时、海面合成孔径雷达（报道）；通过战评", note: "2026-05 立法机构删除国产订购，后经海军合同恢复部分。", conf: "reported", src: "GTI 2026-09 / Taiwan News 2026-09-23 / ZAKER", url: GTI },
  { id: "albatross1", domain: "空中", name: "锐鸢一型 / 红雀二型 / 「Mighty Hornet I」等在役机型", owner: "海军 / 陆战队", role: "战术侦察与攻击", cls: "Group 1–2", status: "服役", qty: "锐鸢一型初购 32 架，因事故缩减，可用约 26 架（报道）", perf: "DSET 称在役平台仅限于陆军 Capricorn、海军锐鸢一型、红雀二型与「Mighty Hornet I」及空军剑翔", conf: "unverified", src: "The Diplomat 2026-05-19 / ZAKER", url: DIP },
  { id: "chien-hsiang", domain: "空中", name: "剑翔（Chien Hsiang）反辐射无人机", owner: "空军", role: "压制防空雷达的巡飞攻击", cls: "Group 3", status: "服役", qty: "「飞戢三号」专案采购约 104 架，编专属连队（ZAKER）", rangeId: "chien-hsiang", perf: "仿以色列哈比；抗干扰与抗诱骗能力有限（评论）", conf: "unverified", src: "ZAKER 2026-07-02 / Diplomat", url: ZAKER },
  { id: "mq9b", domain: "空中", name: "MQ-9B 海上卫士", owner: "空军", role: "广域监侦", cls: "Group 5", status: "交付中", qty: "4 架；2 架 2026-09-14 首飞，另 2 架 2027 年交运", perf: "长航时；无武装；美方管控任务空域与数据链（评论）", conf: "reported", src: "壹蘋 2026-10-13 / ZAKER", url: NA, img: "mq9b" },
  { id: "tengyun2", domain: "空中", name: "腾云二型大型察打一体无人机", owner: "中科院", role: "高端察打（规划）", cls: "Group 5", status: "试验", qty: "原型", perf: "2021-02、2023-02、2026-02 多次试飞异常；核心元件依赖进口（评论）", note: "国产原型生产经费被立法机构删除。", conf: "unverified", src: "GTI 2026-09 / ZAKER", url: GTI },

  // ---------- 水面 ----------
  { id: "usv1320", domain: "水面", name: "小型自杀无人艇（「鲨群」协同）", owner: "海军 / 国内造船厂", role: "近岸攻击大型舰艇", cls: "艇首约 300–850 kg 炸药（媒体）", status: "规划中", qty: "1,320 艘（2027–2031 年）；首批 100 余艘（2027）", perf: "强调低成本、高匿踪、饱和攻击、抗电子干扰", note: "岛内媒体称台船、龙德、中信三家船厂将是主要承造方。国防部发言人回应见 #/reform?tab=voice。", conf: "reported", src: "央视《两岸观察》2026-12-02 / 追加预算案", url: "https://www.chinanews.com.cn/gn/2026/12-02/10741041.shtml", img: "b9-usv" },
  { id: "usv-proto", domain: "水面", name: "雷虎 Sea Shark 600/800、「快吉」攻击艇原型", owner: "民间 / 试验", role: "原型与测试", cls: "原型", status: "试验", qty: "仅少量原型", perf: "—", conf: "reported", src: "Taiwan Business TOPICS 2026-09", url: AMCHAM },
  { id: "cga-usv", domain: "水面", name: "海巡署 25 艘无人艇 + 2 艘水下无人载具", owner: "海巡署", role: "海域执法与监侦", cls: "—", status: "规划中", qty: "25 USV + 2 AUV；中科院与美国 Maritime Tactical Systems 合作，原型 2027 年初测试", perf: "—", conf: "reported", src: "Taiwan Business TOPICS 2026-09", url: AMCHAM },

  // ---------- 水下与地面 ----------
  { id: "ugv", domain: "水下与地面", name: "水下 / 地面无人载具", owner: "—", role: "后续规划", cls: "—", status: "规划中", qty: "尚无规模列装", perf: "台湾智库建议在滨海监侦、滨海攻击和自杀无人艇之后，再建水面、水下、地面无人载具体系", conf: "reported", src: "壹蘋 2026-10-13（国防安全研究院苏紫云）", url: NA, img: "b9-ugv" },

  // ---------- 反无人机 ----------
  { id: "cuas-portable", domain: "反无人机", name: "人攜式反无人机系统", owner: "四军种", role: "保护指挥所、雷达站、港内舰艇与野战步兵", cls: "—", status: "被删减或解约", qty: "635 套；侦测约 4 km、干扰约 2 km、可多架同步干扰", perf: "两人 15 分钟可架设", note: "国产/商购项目被立法机构 2026-05 排除；台方防务部门称将另行检讨。", conf: "reported", src: "GTI 2026-09 / 联合新闻网 2026-04-21", url: GTI, img: "b9-counterdrone" },
  { id: "cuas-fixed", domain: "反无人机", name: "陆军 26 套固定式反无人机系统", owner: "陆军", role: "要点防护", cls: "—", status: "被删减或解约", qty: "NT$9.88 亿，创未来科技承制", perf: "规格：侦测 6 km、干扰 4 km；三次验收失败（验收机为跳频的 DJI Mavic 4）", note: "2026-07 解约、不付款，拟以 2027 年追加预算提高单价重新招标。", conf: "reported", src: "GTI 2026-09 / 风传媒 2026-07-21", url: GTI },
  { id: "cuas-af", domain: "反无人机", name: "空军中科院反无人机系统", owner: "空军", role: "基地防护", cls: "—", status: "服役", qty: "NT$35.5 亿", perf: "审计部指出：5.1 GHz 信号侦测有缺口；对光纤与 AI 制导无人机无有效对策", conf: "reported", src: "Taiwan News 2026-09-23", url: TN },
  { id: "cuas-ncsist", domain: "反无人机", name: "中科院干扰枪与遥控防空平台；刺针与 M-ACE 链炮车（宪兵规划）", owner: "陆军 / 宪兵", role: "分队级反无人机", cls: "—", status: "服役", qty: "陆军现役反无人机装备已全部来自中科院", perf: "—", conf: "reported", src: "风传媒 2026-07-21 / The Defense Post 2026-10-12", url: "https://world.storm.mg/articles/1150499", img: "b9-stinger-team" },
];

export interface DroneUnit {
  unit: string;
  detail: string;
  when: string;
  conf: Confidence;
  src: string;
  url: string;
}

export const DRONE_UNITS: DroneUnit[] = [
  { unit: "陆军无人机营（北、中、南三个作战区）", detail: "ZAKER 称为第 21、58、43 无人机大队；Taiwan News 称「三个作战区无人机营」。装备：中科院 FPV 与侦察机、ALTIUS-600M、ALTIUS-700M/600ISR（待交）。规划并入军团炮兵指挥部，与炮兵形成数字化杀伤链。", when: "2026-04/05 成立；2025 年起陆续成编", conf: "reported", src: "Taiwan News 2026-05-26 / ZAKER / Taipei Times 2026-10-24", url: "https://www.taiwannews.com.tw/news/6369916" },
  { unit: "陆军台东、花莲无人机中队", detail: "台东撤销装骑连改无人机中队；花莲保留装骑连并另设无人机中队，用于东部。", when: "2026-05", conf: "reported", src: "Taiwan News 2026-05-26", url: "https://www.taiwannews.com.tw/news/6369916" },
  { unit: "陆军无人系统训练指挥部", detail: "少将级；负责地面无人系统教育训练、测评、研发；下设无人机战法研发室与测评中心；2026-09-11 台湾地区领导人到该处视察并公布条例。", when: "2025-01 训练中心 → 2026-04 升格", conf: "reported", src: "Taiwan News 2026-05-26 / 2026-09-23", url: TN },
  { unit: "海军陆战队无人机营 / 火力营", detail: "第 66 旅战车营、炮兵营改制；旅改为总参直属战略预备队，驻台北。", when: "2025-02 起", conf: "reported", src: "Taiwan News 2025-02-04 / 自由时报 2025-04-12", url: "https://www.taiwannews.com.tw/news/6029189" },
  { unit: "海军滨海作战指挥部与各滨海作战群的无人机单位", detail: "拟设第 4 个滨海作战群，每群设专属无人机单位操作 VTOL 机；反舰飞弹大队改区域打击群。", when: "2026-01-01 起", conf: "reported", src: "Taipei Times 2026-10-24", url: "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522" },
  { unit: "海军「海上战术侦搜大队」与空军「剑翔」无人机连", detail: "ZAKER 综述称三军均有无人单位，但缺乏统一协调机制。", when: "2024–2026", conf: "unverified", src: "ZAKER 2026-07-02", url: ZAKER },
  { unit: "宪兵 202 指挥部防空连与无人机单位", detail: "配刺针、标枪与反无人机软件；规划采购巡飞弹与遥控武器站。", when: "2026-01 / 2026-10", conf: "reported", src: "Taipei Times 2026-01-19 / The Defense Post 2026-10-12", url: "https://thedefensepost.com/2026/10/12/taiwan-military-police-overhaul/" },
  { unit: "台湾地区防务部门无人机专案小组", detail: "参谋次长层级；J3 攻击型、J2 监侦型；以联合评估兵推反推各阶段需要的无人机类型与数量。", when: "2026-07 披露", conf: "reported", src: "风传媒 2026-07-21", url: "https://world.storm.mg/articles/1150499" },
  { unit: "汉光 42 号的无人机科目", detail: "首次无脚本、规模最大的无人机侦察、目标获得与反无人机科目；仍缺跨军种共同程序。", when: "2026-08-05 起", conf: "reported", src: "Taiwan News 2026-09-23", url: TN },
];

export interface Layer {
  name: string;
  from: number;
  to: number;
  color: string;
  desc: string;
  tools: string;
}

/** 美方「无人地狱」设想与台方公开讨论中的分层（概念示意，非部署） */
export const LAYERS: Layer[] = [
  { name: "第 4 层 · 滩头与近岸", from: 0, to: 5, color: "#ef4444", desc: "0–5 km：FPV 与小型自杀无人机、单兵反装甲、班组火力；也是班排级无人机操作员发挥作用的区域。", tools: "FPV、Switchblade 300（约 10 km）、标枪/TOW-2B/红隼、刺针" },
  { name: "第 3 层 · 近海", from: 5, to: 40, color: "#f59e0b", desc: "5–40 km：水雷、中近程巡飞弹、自杀无人艇、滨海攻击型无人机。", tools: "滨海攻击型无人机（<50 km）、自杀无人艇（1,320 艘规划）、水雷" },
  { name: "第 2 层 · 外海", from: 40, to: 80, color: "#38bdf8", desc: "40–80 km：CNAS 设想的外层——对尚集中、远离滩头的运输船队开始消耗。", tools: "ALTIUS-600M/700M、V-BAT、锐鸢二型引导、雄风反舰、HIMARS" },
  { name: "第 1 层 · 远程", from: 80, to: 180, color: "#a78bfa", desc: "80–180 km：跨海峡的纵深；需要 Group 3 以上无人机、远程火箭与导弹。", tools: "锐鸢二型、剑翔、ATACMS（约 300 km）、雄风三/雄二E" },
];

export interface PlaDrone {
  topic: string;
  fact: string;
  conf: Confidence;
  src: string;
  url: string;
  img?: string;
}

export const PLA_DRONES: PlaDrone[] = [
  { topic: "九三阅兵：无人作战群", fact: "陆上无人作战方队（侦打突击、扫雷排爆、班组支援无人车，以第 71 集团军为主）；海上无人作战方队（新型无人潜航器、无人艇、无人布雷系统）；空中无人作战方队（5 型 7 种：攻击无人机、察打一体、无人僚机、制空无人机、舰载无人直升机，10 架）。官方称：「无人作战不是无人战争，装备再智能，决定打赢的最终因素还是人。」", conf: "confirmed", src: "国防部网 / 解放军报 2025-09-04", url: "http://www.mod.gov.cn/gfbw/wzll/yw_214068/16407653.html", img: "b9-gj11" },
  { topic: "班组支援无人车：无人化直接进入班", fact: "官方对「班组支援无人车」的描述：与步兵共同构成班组作战单元，遂行弹药给养、物资器材伴随保障，必要时执行伤员输送。", conf: "confirmed", src: "新华社 / 国防部网 2025-09-03", url: "http://www.mod.gov.cn/gfbw/qwfb/16407156.html", img: "b9-ugv" },
  { topic: "反无人机方队：软杀伤 + 硬摧毁「铁三角」", fact: "反无弹炮系统、高能激光武器、高功率微波武器成体系建设，可拦截无人机、巡飞弹；由陆军某合成旅与空军地空导弹某旅混编。", conf: "confirmed", src: "新华社 / 国防部网 2025-09-03", url: "http://www.mod.gov.cn/gfbw/qwfb/16407156.html", img: "b9-hq22" },
  { topic: "步兵营：人人飞无人机 / 反无人机成为必修课", fact: "央视画面（媒体转述）：第 76 集团军步兵营「全营人人能飞无人机」，班配可携带约 6 架自杀无人机的背包、营级自建维修车间；解放军报 2026-11-09：第 75 集团军山地步兵营把反无人机训练纳入步兵必训课目，并建无人反无人作战中心。", conf: "reported", src: "腾讯新闻 2025-09-05 / 解放军报 2026-11-09", url: "http://military.people.com.cn/n1/2026/1109/c1011-40830433.html", img: "b9-quadcopter" },
  { topic: "东部战区：无人侦察与攻击力量", fact: "外界分析指东部战区陆军有无人侦察机旅、福建沿海「前沿环」场站有无人机攻击旅（歼-6W 改装，外界估计 200 架以上）；演训中常出现察打一体无人机绕台飞行（国防部称演训「合理合法」）。", conf: "unverified", src: "本站 #/pla?tab=bases", url: "" },
  { topic: "076 型两栖攻击舰（四川舰）", fact: "外界称其为可搭载并起降无人机的两栖舰，预计 2026 年服役；具体能力以官方发布为准。", conf: "unverified", src: "GTI 2026-09 / 本站 #/pla?tab=weapons", url: GTI },
  { topic: "高端无人平台", fact: "公开亮相或展出的平台包括攻击-11（GJ-11）、无侦-7（WZ-7）、腾盾 TB-001 等，射程与滞空数据无权威官方数值，本站不入射程表。", conf: "reported", src: "Wikimedia Commons 图片说明", url: "https://commons.wikimedia.org/wiki/File:Gongji-11_20221020.jpg", img: "b9-wz7" },
];

export const DRONE_VIEW: { t: string; b: string }[] = [
  { t: "台方的路径：先编制，再装备，最后补程序", b: "从 2022 年「无人机国家队」到 2025–2026 年的无人机营、训练指挥部、专案小组，台军先把「单位」搭起来；但 2026 年中，立法机构在朝野博弈中删掉国产采购，使得「有单位、没装备」成为防务部门自己的说法。" },
  { t: "射程与海峡宽度的矛盾", b: "台方国产的 Group 1 级攻击无人机作战距离远低于 50 km，而海峡最窄约 130 km；这意味着它们主要用于滩头至近海这最后一层，远距离侦察、引导与打击仍要靠美制 ALTIUS、锐鸢二型、V-BAT、火箭与导弹。" },
  { t: "无人机放在谁手里：权重向小分队下沉", b: "FPV、巡飞弹与监侦无人机的操作者是营连乃至班排的士兵；反无人机、刺针、标枪也同样下沉。无人机与单兵武器已经不只是「辅助」，而是决定小分队生存与杀伤的关键。见 #/arms?tab=squad。" },
  { t: "反无人机是最薄弱的一环", b: "固定式反无人机合约三次验收失败，便携式 635 套被删，空军系统被审计指出有缺口；解放军则公开了软杀伤、激光、微波「铁三角」以及步兵反无人机必训。" },
  { t: "中国政府的立场", b: "官方不否认无人化是趋势：九三阅兵展示无人作战群，同时强调「无人作战不是无人战争」。对台方，官方的判断是：用几件装备「以武拒统」是蚍蜉撼树；对「地狱景象」，则用「要人间烟火还是地狱景象」回应。见 #/reform?tab=voice。" },
];

export const DRONE_SOURCES: { name: string; url: string; note: string }[] = [
  { name: "The Diplomat · Taiwan's Special Defense Budget Cut Will Cost Its Drone Capabilities（2026-05-19）", url: DIP, note: "DSET 产业与库存数据" },
  { name: "Global Taiwan Institute · Taiwan Must Shift Course in its Domestic Drone Warfare Production Strategy（2026-09）", url: GTI, note: "射程缺口、反无人机、分层" },
  { name: "Taiwan News · Taiwan's drone defense takes shape but needs a playbook（2026-09-23）", url: TN, note: "汉光 42、反无人机审计、V-BAT/锐鸢二型合同" },
  { name: "Taiwan News · Taiwan Army forms drone battalions（2026-05-26）", url: "https://www.taiwannews.com.tw/news/6369916", note: "无人机营、训练指挥部" },
  { name: "风传媒 · 国防部高层无人机小组与 20 万架目标（2026-07-21）", url: "https://world.storm.mg/articles/1150499", note: "J2/J3 分工、反无人机合约失败" },
  { name: "壹蘋新聞網 · 无人机砸 3 千亿（2026-10-13）", url: NA, note: "采购数量与价格" },
  { name: "ZAKER · 台军无人机作战能力如何（2026-07-02）", url: ZAKER, note: "综述，数字待核实" },
  { name: "联合新闻网 · 公开版 1.25 兆军购项目（2026-04-21）", url: UDN, note: "无人载具 21 万余架、无人艇 1,320 艘、635 套反制" },
  { name: "Taiwan Business TOPICS · Why Maritime Drones Are Crucial for Taiwan's Security（2026-09）", url: AMCHAM, note: "无人艇原型、海巡署计划" },
  { name: "国防部网 / 新华社 · 九三阅兵无人作战群与反无人机方队（2025-09）", url: "http://www.mod.gov.cn/gfbw/qwfb/16407156.html", note: "解放军无人化与反无人化" },
];
