// ============ 战时生产、无人机采购与民间产业集群（公开资料整理） ============
// 来源：美国商务部 trade.gov《台湾：高度自动化与自主系统》(2025-11)、Ars Technica / The Diplomat / 19FortyFive（2026-06～08）、
// taiwandrones.com、Taiwan.md、中央社 2026-08-30、自由军武频道 2026-07-28。
// 重要说明：
// 1. 这里的「产量」多是台方或业界公开的目标与估算，不等于实际交付；凡单一媒体来源，标「媒体报道」；个别数字标「分析师估算」。
// 2. 地点只到县市/产业园区级别，只做「产业分布」说明，不含任何厂区坐标或安保信息。
// 3. 台方并未公布向平民大规模发放武器的计划。公开资料集中在：后备军人装备（205 厂）、民防与急救训练、
//    以及无人机的「廉价、可大量替换」采购。本页对「平民装备」的介绍只限于公开可见的民防与后备端内容。
// 4. 大陆方面立场见页末。
import { SRC, type Src } from "./mobilize";

export const ISRC = {
  TRADE: { label: "美国商务部 trade.gov：台湾——高度自动化与自主系统（2025-11-26）", url: "https://www.trade.gov/country-commercial-guides/taiwan-highly-automated-and-autonomous-systems" },
  STORM: { label: "Wealth Invest Weekly / 风传媒 2026-07-31：台湾 64 亿美元无人机采购", url: "https://world.storm.mg/articles/1153142" },
  ARS: { label: "Ars Technica 2026-06-18：As China looms, Taiwan makes more drones", url: "https://arstechnica.com/ai/2026/06/as-china-looms-taiwan-makes-more-drones-for-defense-and-the-us-military/" },
  DIPLOMAT: { label: "The Diplomat 2026-08-07：Taiwan's drone budget debate drags on", url: "https://thediplomat.com/2026/08/as-taiwans-drone-budget-debate-drags-on-time-is-running-out/" },
  TDRONES: { label: "taiwandrones.com 2026-09：Foreign buyers want Taiwan drone parts", url: "https://www.taiwandrones.com/news/foreign-buyers-taiwan-drone-parts-non-red-supply-gap" },
  TDCOMP: { label: "taiwandrones.com 2026-07：Who makes what in the supply chain", url: "https://www.taiwandrones.com/news/taiwan-drone-component-suppliers-who-makes-what" },
  TAIWANMD: { label: "Taiwan.md 2026-04：Taiwan's Drone Industry", url: "https://taiwan.md/en/technology/taiwan-drone-industry/" },
  FORTY5: { label: "19FortyFive 2026-08-27：替换速度才是难题", url: "https://www.19fortyfive.com/2026/08/taiwan-can-buy-200000-drones-to-stop-a-taiwan-invasion-but-replacing-them-in-a-fight-is-the-challenge-no-one-wants-to-face/" },
  CNA_205: { label: "中央社 2026-08-30：205 厂迁高雄大树", url: "https://www.cna.com.tw/news/aipl/202608300047.aspx" },
  LTN: { label: "自由军武频道 2026-07-28：动员生产转换暨疏迁", url: "https://def.ltn.com.tw/article/breakingnews/5520161" },
} satisfies Record<string, Src>;

// ---------- 1. 2026–2027 年 48,750 架采购（军备局） ----------
export interface DroneType {
  t: string;
  kind: string;
  y26: number;
  y27: number;
  spec: string;
}
export const DRONE_TYPES: DroneType[] = [
  { t: "A 型", kind: "多旋翼 VTOL", y26: 7500, y27: 26500, spec: "载荷 >2.5 公斤；控制/传输距离 >6 公里；空载续航 >30 分钟" },
  { t: "B 型", kind: "多旋翼 VTOL", y26: 1100, y27: 3200, spec: "距离 >25 公里；光电 + 10 公斤载荷续航 60 分钟以上" },
  { t: "C 型", kind: "固定翼（弹射起飞）", y26: 970, y27: 2980, spec: "模块化；数据传输 >90 公里；10 公斤载荷 2 小时以上" },
  { t: "D 型", kind: "固定翼（弹射起飞）", y26: 1350, y27: 4450, spec: "距离 >30 公里；2.5 公斤载荷约 30 分钟" },
  { t: "E 型", kind: "垂直起降固定翼", y26: 350, y27: 350, spec: "5 级风；距离 >100 公里；光电载荷 2.5 小时" },
];

// ---------- 2. 特别条例与预算博弈（时间线） ----------
export const DRONE_TIMELINE: { d: string; t: string; src: Src }[] = [
  { d: "2022-11", t: "台湾地区经济部门启动商用无人机转国防用途试点；2022-12 遴选 9 家厂商做原型（微型：雷虎、经纬航太、中光电智能机器人 CIRC；侦照：神通、CIRC、佳世达 等）", src: ISRC.TRADE },
  { d: "2024-09", t: "「台湾卓越无人机海外商机联盟」（TEDIBOA）成立，由汉翔（AIDC）主导，会员 200+ 家", src: ISRC.TRADE },
  { d: "2024 / 2025-08", t: "军方先后采购约 3,037 架（约 68.87 亿新台币）与第二批（约 69.51 亿新台币），均由 4 家业者得标（Taiwan.md 引述）", src: ISRC.TAIWANMD },
  { d: "2025-07-23", t: "台湾地区防务部门宣布：2026–2027 年采购近 5 万架（共 48,750 架：2026 年 11,270 架、2027 年 37,480 架），全部须台湾组装且禁用大陆零件；首批约 3,600 架（约 70 亿新台币）已决标，得标者含 CIRC、长荣航太、JettWings、神通", src: ISRC.TRADE },
  { d: "2025-11", t: "台方提出约 1.25 兆新台币特别国防预算，含首次大规模采购逾 21 万架无人机", src: ISRC.DIPLOMAT },
  { d: "2026-01", t: "台方把军用无人机目标提高到 20 万架；48,750 架订单成为第一批", src: ISRC.TDRONES },
  { d: "2026-05", t: "台湾地区立法机构通过特别条例，但砍掉约 4,700 亿新台币国产无人系统经费，总额降至 7,800 亿", src: ISRC.DIPLOMAT },
  { d: "2026-06-18", t: "台湾地区防务部门另提 2,100 亿新台币特别条例（2026-08～2031-12，共 65 个月）：沿海攻击无人机 208,200 架、沿海侦察无人机 1,446 架、小型无人艇 1,320 艘，合计 210,966 件", src: ISRC.STORM },
  { d: "2026-08-27", t: "国民党与民众党主导的立法机构通过自己版本：最高 2,400 亿新台币、六个年度、走年度预算并由台湾地区经济部门主导；9-03 行政机构再提 559 亿新台币补充预算纳入滨海无人机/艇项目；均尚未形成合约", src: ISRC.TDRONES },
];

// ---------- 3. 产量、目标与对照 ----------
export interface Metric {
  k: string;
  v: string;
  note: string;
  conf: "confirmed" | "reported" | "unverified";
  src: Src;
}
export const OUTPUT: Metric[] = [
  { k: "目前整机月产能", v: "约 1.5 万架/月", note: "台湾地区经济部门 2026-05 说法：岛内业者已能组装约 15,000 架/月（和平时期电力、港口、零件正常条件下）", conf: "reported", src: ISRC.ARS },
  { k: "2030 年目标", v: "10 万架/月", note: "台湾地区经济部门预期产业月产能 2030 年超过 100,000 架；同时把出口占比由约 20% 提到 50%", conf: "reported", src: ISRC.STORM },
  { k: "特别条例平均交付要求", v: "约 3,246 架/月", note: "210,966 件 ÷ 65 个月；来源称以目前产能「理论上可以消化」，难点在于后续替换与零件供应", conf: "reported", src: ISRC.STORM },
  { k: "年产量变化", v: "约 1 万 → 12.3 万", note: "2024 年约 10,000 架，2025 年估计约 123,000 架（单一分析师估算，且偏重整机）", conf: "unverified", src: ISRC.DIPLOMAT },
  { k: "2026 年一季度出口", v: "139,091 架", note: "超过 2025 年全年；多销往乌克兰（经波兰、捷克）；一季度出口额约 1.15 亿美元，上半年约 2.12 亿美元", conf: "reported", src: ISRC.ARS },
  { k: "台军现有无人机", v: "不足 5,000 架", note: "含美制攻击型与国产；第二批 2,032 架 ALTIUS 已获美方行政与国会批准，仍在合约谈判", conf: "reported", src: ISRC.DIPLOMAT },
  { k: "军购中攻击型占比", v: "98.7%", note: "208,200 / 210,966：强调大量部署、快速补充、持续迭代的小型消耗性平台", conf: "reported", src: ISRC.STORM },
  { k: "参照：乌克兰", v: "约 20 万架/月", note: "Taiwan.md 引述的乌方月产量，用以说明台湾业者目前仍是「工坊级」", conf: "unverified", src: ISRC.TAIWANMD },
];

// ---------- 4. 兵工厂：战时增产的「老底子」 ----------
export interface Arsenal {
  id: string;
  name: string;
  place: string;
  makes: string;
  mob: string;
  oob: string;
  src: Src;
}
export const ARSENALS: Arsenal[] = [
  { id: "a202", name: "军备局生产制造中心第 202 厂", place: "台北市南港区", makes: "40 毫米以上枪炮弹药", mob: "汉光 42 号首度演练遭敌火后转移生产地点；2026-08-12 增产演练产出 155 毫米弹体、装填高爆药、组装无人机弹药", oob: "tw-i-202", src: ISRC.LTN },
  { id: "a205", name: "第 205 厂", place: "高雄市大树区（2025-09 起自前镇搬迁，全面自动化）", makes: "40 毫米以下弹药、轻兵器、战斗个人装备；T112 新式步枪", mob: "预计 5 年交付数万把 T112；增产演练改 24 小时生产；搬迁出让 57 公顷光中营区给高雄市府", oob: "tw-i-205", src: ISRC.CNA_205 },
  { id: "a209", name: "第 209 厂", place: "南投县集集镇", makes: "战甲车研制", mob: "公开信息有限", oob: "tw-i-209", src: ISRC.CNA_205 },
  { id: "a401", name: "第 401 厂", place: "台中市东区", makes: "光电设备、测绘图资；TS112 瞄准具", mob: "增产演练期间继续生产瞄准具等光学件", oob: "tw-i-401", src: ISRC.CNA_205 },
  { id: "ncsist", name: "中山科学研究院", place: "桃园市龙潭区", makes: "导弹系统（雄风、天弓等）、无人机、雷达", mob: "与兵工厂分工：兵工厂偏传统武器弹药，中科院偏导弹", oob: "tw-i-ncsist", src: ISRC.CNA_205 },
];

// ---------- 5. 民间产业集群：谁在生产「廉价、易损耗」平台 ----------
export interface Cluster {
  id: string;
  area: string;
  place: string;
  who: string[];
  note: string;
  src: Src;
  conf: "confirmed" | "reported" | "unverified";
}
export const CLUSTERS: Cluster[] = [
  { id: "central", area: "中部", place: "台中（精密机械与航太基地）", who: ["汉翔航空工业（AIDC，TEDIBOA 主席单位，总部台中）", "雷虎科技（Thunder Tiger）：无刷马达线月产能约 4 万具；2025-09-21 其 Overkill FPV 巡飞弹成为台湾首个进入美国国防部 Blue UAS 清单的产品", "经纬航太 / 汉翔 / 精密加工、碳纤维、射出成型等中小企业", "Align（亚拓）：自产马达、CNC、碳纤维到整机的垂直整合"], note: "中部是整机与动力系统的核心，源自台中长期的遥控模型与自行车/工具机产业。MOEA 称其供应链 267 家，分区域集群。", src: ISRC.TDCOMP, conf: "reported" },
  { id: "south", area: "南部", place: "台南 / 高雄（验证与整合集群）", who: ["亚洲无人机 AI 创新应用研发中心（带动约 45 家厂商的验证整合集群）", "Avilon Intelligence（台南）：飞控到云端自研，宣称无大陆敏感零组件"], note: "南部侧重验证、整合与软件；是 MOEA 描述的第二个区域集群。", src: ISRC.TDCOMP, conf: "reported" },
  { id: "north", area: "北部", place: "新北 / 桃园 / 台北", who: ["Locosys（新北）：GNSS/RTK 模块、IMU，自 2005 年起生产", "Phihong（桃园）：电源与充电设备，列为「国家队」6 家之一，MOEA 称其牵头「东部」集群的系统整合", "佳世达旗下 Data Image（桃园）：坚固型无人机控制显示屏，计划 2026 年第四季量产出货", "神通 MiTAC、经纬航太 GEOSAT、长荣航太、JettWings 等（得标者与原型厂）"], note: "北部集中电子与通讯组件，并有军备局 202 厂（南港）、中科院（龙潭）的军工底子。", src: ISRC.TDCOMP, conf: "reported" },
  { id: "circ", area: "中部/北部", place: "中光电智能机器人（CIRC）", who: ["2025 年出货逾 3,000 架（台湾单一业者最大规模），客户含 Teledyne FLIR；光电吊舱与地面控制站 ODM/OEM"], note: "首批 2024 年与第二批 2025-08 订单的得标者之一。", src: ISRC.TAIWANMD, conf: "reported" },
  { id: "export", area: "海外", place: "美国俄亥俄（雷虎合资/设厂）", who: ["雷虎 2026-03 在俄亥俄设厂：无人机马达年产能 6 万至 12 万具（不同报道数字不一）"], note: "为符合美国「购买美国货」要求；同时也让台湾厂商进入美国国防供应链。", src: ISRC.ARS, conf: "reported" },
];

// ---------- 6. 公开可见的「后备与民防端」装备与训练 ----------
export const CIVIL_GEAR: { item: string; what: string; scale: string; src: Src }[] = [
  { item: "T112 新式步枪（205 厂）", what: "替换 T65/T91 系列的主力单兵武器；205 厂搬迁至大树后全面自动化", scale: "预计未来 5 年交付数万把", src: ISRC.CNA_205 },
  { item: "战斗个人装备", what: "205 厂在 2026 年「全力加班」生产轻兵器与战斗个装，支撑后备教召与实战化训练", scale: "未公布数量", src: ISRC.CNA_205 },
  { item: "后备教召的建制武器训练", what: "汉光 42 号期间第四作战区召员复习建制武器（分解结合、射击预习）；教召由 5–7 天统一为 14 天", scale: "5000+ 人（两旅）", src: ISRC.LTN },
  { item: "民防手册《当危机来临时》", what: "全动署 2025 年发行；急救、物资短缺、空袭警报反应", scale: "全社会发放（电子与纸本）", src: SRC.GTI26 },
  { item: "T-CERT 紧急应变训练", what: "民间自主紧急应变队：搜救、医疗分类、灭火基础训练；台湾地区内政部门消防署支持，Forward Alliance 与 Spirit of America 参与", scale: "未公布", src: SRC.GTI26 },
  { item: "战场医疗与止血急救", what: "400 人完成外科专科训练；备援手术室与现场灾难医疗单元；美方 FY26 NDAA 也把战场医疗纳入 TSCI", scale: "400 人（外科）", src: SRC.TT_AUDIT },
];

// ---------- 7. 公开讨论中的风险 ----------
export const INDUSTRY_RISKS: { t: string; d: string; src: Src }[] = [
  { t: "预算与合约空窗", d: "The Diplomat：国产作战无人机的大额合约可能要到 2027 年中才能决标；2026 年可能没有新的大型合约；台湾地区经济部门警告订单不稳将加重 274 家供应链企业的财务压力。", src: ISRC.DIPLOMAT },
  { t: "「粉红」供应链", d: "整机在台设计组装，但上游材料或次级组件仍可能来自大陆；中国占全球烧结稀土磁铁约 90%，小型马达大多依赖，这是「非红供应链」的瓶颈。", src: ISRC.TDRONES },
  { t: "和平时期产能 ≠ 战时产能", d: "15,000 架/月是在电力不断、港口开放、零件按时到货前提下的数字；战时能否维持，业者也没有答案。台方因此在汉光 42 号演练产线疏迁与民间工厂转换。", src: ISRC.FORTY5 },
  { t: "替换速度", d: "乌克兰经验表明无人机战争是「持续消耗」：被干扰、击落或磨损，频率与软件都要不断改。外界关心的是新机升空速度能否超过对方击落速度，而不是仓库里的存量。", src: ISRC.FORTY5 },
];

export const INDUSTRY_MAINLAND_VIEW = [
  "民进党当局把大量财政资源投向无人机、「以武拒统」，岛内业界自己也在批评订单不稳、预算被政治化；所谓「非红供应链」在稀土磁铁等关键环节上，恰恰离不开大陆的产业基础。",
  "无人机、兵工厂「疏迁」与「战时增产」改变不了台湾问题的本质：台湾是中国的一部分，两岸同胞血脉相连，真正的出路在于和平发展与融合，而不是备战和对抗。",
  "外部势力向台湾输送武器、与台湾联合研发生产无人系统（见美方 FY26 NDAA 相关条款），严重违反一个中国原则和中美三个联合公报，只会损害台湾同胞福祉。",
  "本页的产量与目标均为台方或媒体公布的数字，存在不确定性；大陆方面不就此作任何军事评估，仅作公开信息归集。",
];
