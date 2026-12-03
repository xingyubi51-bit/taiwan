// ============ 第九批：台军 2022 年后的编制 / 兵力 / 侧重转变（含无人化）· 中国政府视角 ============
// 口径说明：
// 1. 事实部分取自台方防务部门公开说明、台湾与国际媒体、智库报告（来源逐条列出）；中国政府的立场只引用国台办、国防部等官方发言原文。
// 2. 台方机构名称按 docs/WORDING.md 使用「台湾地区防务部门」「台湾地区立法机构」「台湾地区领导人」「台军」等表述；引用原文标题时保持原样。
// 3. 数字多为「规划」「上限」「决标」，不等于实际到位；来源冲突时标「待核实」并说明。
// 4. 不含坐标、驻地细节与作战部署，不描述任何行动方案。
import type { Confidence } from "./core";

export const REFORM_AS_OF = "2026-12";

export type RefKind = "制度" | "编制" | "装备" | "预算与立法" | "演训" | "中国政府与解放军";

export const REF_KINDS: RefKind[] = ["制度", "编制", "装备", "预算与立法", "演训", "中国政府与解放军"];
export const REF_KIND_COLOR: Record<RefKind, string> = {
  制度: "#38bdf8",
  编制: "#a78bfa",
  装备: "#22c55e",
  预算与立法: "#f59e0b",
  演训: "#14b8a6",
  中国政府与解放军: "#ef4444",
};

export interface RefEvent {
  date: string;
  kind: RefKind;
  title: string;
  body: string;
  conf: Confidence;
  src: string;
  url?: string;
}

const GTI23 = "https://globaltaiwan.org/2023/02/taiwan-military-force-restructuring-plan-and-the-extension-of-conscripted-military-service/";
const TT_REFORM = "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522";
const TT_CONSCRIPT = "https://www.taipeitimes.com/News/front/archives/2026/02/01/2003851560";
const LTN_BRIGADE = "https://def.ltn.com.tw/article/breakingnews/5311869";
const TN_DRONE_BN = "https://www.taiwannews.com.tw/news/6369916";
const TN_PLAYBOOK = "https://www.taiwannews.com.tw/news/6445235";
const GTI26 = "https://globaltaiwan.org/2026/09/taiwan-shift-course-drone-production/";
const DIPLOMAT = "https://thediplomat.com/2026/05/taiwans-special-defense-budget-cut-will-cost-its-drone-capabilities/";
const RFI = "https://www.rfi.fr/cn/%E6%94%BF%E6%B2%BB/20260119-1-25%E5%85%86%E5%85%83%E7%89%B9%E5%88%AB%E9%A2%84%E7%AE%97-%E5%8F%B0%E5%9B%BD%E9%98%B2%E9%83%A8%E5%85%AC%E5%BC%80%E7%AD%B9%E8%B4%AD7%E7%B1%BB%E6%AD%A6%E5%99%A8%E6%95%B0%E9%87%8F%E6%B6%B5%E7%9B%9620%E4%B8%87%E6%97%A0%E4%BA%BA%E6%9C%BA%E7%AD%89";
const EPOCH = "https://www.epochtimes.com/gb/26/9/3/n14842063.htm";
const MOD0626 = "http://www.mod.gov.cn/gfbw/qwfb/16469857.html";
const NEXTAPPLE = "https://news.nextapple.com/politics/20261013/F66C6F935DF4CE17D2C64FB12ECE9BBF";
const WJ = "https://worldjournal.com/wj/story/121220/9424006?zh-cn=";

export const REFORM_TIMELINE: RefEvent[] = [
  { date: "2022-01-01", kind: "制度", title: "全民防卫动员署后备指挥部成立", body: "台湾地区防务部门把原后备指挥体系与动员业务合并，统筹动员规划、管理、民防和后备潜力建设；同年春季试办延长部分后备军人的教育召集训练时间。", conf: "confirmed", src: "Global Taiwan Institute, 2023-02", url: GTI23 },
  { date: "2022-02-24", kind: "制度", title: "俄乌冲突爆发：台方把无人机、便携反装甲与防空武器、全社会动员列为研究重点", body: "此后台方公开讨论的「不对称」「韧性」「全社会防卫」，多以乌克兰战场上的无人机、刺针/标枪类单兵武器和动员体系为参照。", conf: "reported", src: "Taiwan.md 综述 / GTI", url: "https://taiwan.md/en/society/taiwan-defense-modernization/" },
  { date: "2022-08", kind: "中国政府与解放军", title: "东部战区在台岛周边海空域开展联合军事行动，围台演训此后常态化", body: "此后 2023-04「联合利剑」、2024-05「联合利剑-2024A」、2024-10「联合利剑-2024B」、2025-04「海峡雷霆-2025A」、2025-12「正义使命-2025」连续举行。中国政府的表述是：针对「台独」分裂势力和外部势力干涉，属于维护国家主权和领土完整的正当行动。", conf: "confirmed", src: "本站 #/pla?tab=evo（东部战区通报整理）" },
  { date: "2022-09", kind: "装备", title: "台湾当局宣布「无人机国家队」：采购约 3,000 架民用规格无人机交军方使用", body: "2023 年初台方防务部门公布 5 款军用民规无人机、合计约 NT$66 亿；多数预算在两年内执行完毕，已拨交部队，但很少公开露面。", conf: "reported", src: "世界新闻网 2026-04-06", url: WJ },
  { date: "2022-12-27", kind: "制度", title: "宣布义务役恢复为一年（2024 年起）并四分兵力：主战、守备、民防、后备", body: "新兵月薪提高到约 NT$26,307；新训、单位训、专长训、基地训、联合演训共约 1 年；训练内容加入刺针、标枪、红隼火箭、无人机等新型武器；守备部队以义务役为主，承担要地守备与国土防卫。", conf: "confirmed", src: "Global Taiwan Institute, 2023-02", url: GTI23 },
  { date: "2024-01-25", kind: "制度", title: "首批一年期义务役新兵入伍", body: "适用于 2005-01-01 之后出生的男性；后备军人召集训练由 7 天延长到 14 天，整训强度提高。", conf: "confirmed", src: "GlobalSecurity ROCA 页 / ASPI", url: "https://www.globalsecurity.org/military/world/taiwan/army.htm" },
  { date: "2024", kind: "装备", title: "陆军对美军购巡飞弹：Switchblade 300 共 685 架、ALTIUS-600M 共 291 架决标", body: "分别约 NT$17.4 亿与 NT$35.4 亿；「彈簧刀 300」体积小，可由前线分队快速使用，ALTIUS-600M 航程与滞空更长，用于搜索并攻击装甲、车辆等目标。", conf: "reported", src: "壹蘋新聞網 2026-10-13", url: NEXTAPPLE },
  { date: "2024-11", kind: "编制", title: "海军陆战队防空警卫群新编「戒护一营」，以义务役为主、守护飞弹发射车与固定阵地", body: "为配合新的反舰飞弹单位与滨海作战指挥部，后续还将成立更多戒护营，按地区分散部署。", conf: "reported", src: "自由时报 2025-04-12（经 Japan Defense Brief 转述）", url: "https://x.com/Jpn_Def_Brief/status/1911294514238824685" },
  { date: "2025-01", kind: "编制", title: "陆军无人机训练中心成立；2026-04 升格为「无人系统训练指挥部」（少将级）", body: "负责地面无人系统的教育训练、测评与研发，下设无人机战法研发室与测评中心，为各部队制定标准。来源对「成立」月份的表述不一，以台方后续公布为准。", conf: "reported", src: "Taiwan News 2026-05-26 / ZAKER 2026-07-02", url: TN_DRONE_BN },
  { date: "2025-02 / 2025-04", kind: "编制", title: "陆战队第 66 旅战车营、炮兵营改为无人机营与「火力营」，旅改为总参谋部直属战略预备队", body: "台方称是为了应对所谓「斩首」威胁并强化台北防务；该旅移驻松山，与宪兵共组「联合卫戍战斗队」。同期报道称陆战队将由重装甲转向机动、精准与无人机支援。", conf: "reported", src: "Taiwan News 2025-02-04 / 自由时报 2025-04-12", url: "https://www.taiwannews.com.tw/news/6029189" },
  { date: "2025-07-09", kind: "演训", title: "「汉光 41 号」实兵演习：10 天 9 夜，为历届最长；动员后备军人约 2 万余人", body: "想定假设空优仅为部分，要打持久战；后三个阶段为滨海作战、纵深防御、持久作战，承认常备部队无法守住全纵深，后备与义务役需要守第二线。", conf: "reported", src: "Taiwan.md 综述 2026-04", url: "https://taiwan.md/en/society/taiwan-defense-modernization/" },
  { date: "2025-11-27", kind: "预算与立法", title: "行政院通过 NT$1.25 万亿「强化防卫韧性及不对称战力计划采购特别条例」草案", body: "共 23 个项目，执行期 2026–2033 年；中国政府称此类军购「毫无意义」、会把台湾推入「兵凶战危」的境地（见「中国政府表态」）。", conf: "confirmed", src: "RFI 2026-01-19", url: RFI },
  { date: "2025-12", kind: "编制", title: "旅直属「反装甲连」：各联兵营分散编组的反装甲排重整为连，升格为旅直属", body: "台方检讨陆军与陆战队编装后拍板，强调强化反装甲战力；此前联兵营的火力支援连含迫击炮排、反装甲飞弹排、刺针飞弹排与狙击组。", conf: "reported", src: "自由时报 2026-01-17", url: LTN_BRIGADE },
  { date: "2026-01-01", kind: "编制", title: "陆军装甲旅、机步旅统一更衔为「联合兵种旅」", body: "各旅保留原番号，如「联合兵种 584 旅」。联兵营自 2019 年起试行，强调「一个营就能出去战斗」；岛内外评论指出后勤保修与旅级侦搜能力下降、志愿役人员流失等问题。", conf: "confirmed", src: "自由时报 2026-01-17 / 国家政策研究基金会 2019-07", url: LTN_BRIGADE },
  { date: "2026-01-01", kind: "编制", title: "海军「滨海作战指挥部」成立；反舰飞弹大队改编为区域「打击群」", body: "规划增设第 4 滨海作战群，每群设专属无人机单位，操作即将接装的垂直起降无人机；另有海军反潜航空指挥部与空军第 7 飞行训练联队等新单位。", conf: "reported", src: "自由时报 2025-04 / Taipei Times 2026-10-24", url: TT_REFORM },
  { date: "2026-01", kind: "编制", title: "宪兵 202 指挥部新编防空连，配刺针与标枪", body: "宪兵现役员额近年扩编；10 月报道称在五年兵力整建下由约 5,600 人增至约 11,000 人，转型为摩托化步兵，并设防空与无人机单位。数字口径不同，标待核实。", conf: "reported", src: "Taipei Times 2026-01-19 / The Defense Post 2026-10-12", url: "https://thedefensepost.com/2026/10/12/taiwan-military-police-overhaul/" },
  { date: "2026-01-19", kind: "预算与立法", title: "台湾地区防务部门公布特别条例公开版：7 类采购", body: "含精准火炮（60 门 M109A7）、远程精准打击（82 套 HIMARS、1,203 箱精准火箭、420 枚战术区域飞弹）、无人载具与反制（20 余万架各型无人机、1,000 余艘无人艇）、防空反装甲（70 套标枪、24 套 TOW-2B）、AI 与 C5ISR、战时产线与机动阻绝器材、台美共研等。", conf: "confirmed", src: "RFI 2026-01-19 / 联合新闻网 2026-04-21", url: RFI },
  { date: "2026-02-01", kind: "制度", title: "新兵编入联合兵种旅：训练机枪、无人机、反装甲导弹与刺针，基础训练延长到 8 周", body: "新兵分入步兵营参加「联勇」演习，强调「绑打」战术；义务役不再只做固守，将与志愿役混编作战，101、109、117、137、249 等训练旅可能转为战斗部队（报道推测）。2025 年留营率 87.2%。", conf: "reported", src: "Taipei Times 2026-02-01", url: TT_CONSCRIPT },
  { date: "2026-05-08", kind: "预算与立法", title: "台湾地区立法机构通过 NT$7,800 亿版特别条例，删除全部国产采购项目", body: "较原案缩减约 38%，只保留对美军售；国产无人机、无人艇、台湾战术网络、部队觉知套件、强弓飞弹等被排除。", conf: "confirmed", src: "The Diplomat 2026-05-19 / GTI 2026-09", url: DIPLOMAT },
  { date: "2026-05", kind: "编制", title: "陆军在三个作战区成立无人机营；台东、花莲将装骑连改编为无人机中队", body: "台东指挥部撤销装骑连改建无人机中队，其战车与侦察车转入新的联合兵种营；花莲因空军佳山基地防务需要保留装骑连并另设无人机中队。台方防务部门领导人称：不持续采购，会变成「有单位没装备」。", conf: "reported", src: "Taiwan News 2026-05-26", url: TN_DRONE_BN },
  { date: "2026-06-18", kind: "预算与立法", title: "行政院通过 NT$2,100 亿《国防自主无人载具采购特别条例》草案", body: "2026-08 至 2031-12：滨海监侦型无人机 1,446 架、滨海攻击型无人机 208,200 架、小型自杀无人艇 1,320 艘；强调「非红供应链」。", conf: "confirmed", src: "联合早报 2026-06-18 / 看中国 2026-06-18", url: "https://www.zaobao.com.sg/news/china/story20260618-9225874" },
  { date: "2026-06-22", kind: "演训", title: "台军启动为期 5 天的「立即备战操演」", body: "同期解放军福建舰通过台湾海峡，国防部发言人称「这是福建舰开展的例行训练，今后我们还会继续组织」，并称台军此类操演是「靠军演壮胆」。", conf: "confirmed", src: "国防部 2026-06 例行记者会", url: MOD0626 },
  { date: "2026-07", kind: "编制", title: "台湾地区防务部门在参谋次长层级设无人机专案小组", body: "进攻型无人机归联参 J3、监侦型归 J2，由轮值参谋次长召集；同月陆军 26 套固定式反无人机系统合约因三次验收失败而解约，现存陆军反无人机装备全部来自中科院。", conf: "reported", src: "风传媒 2026-07-21 / GTI 2026-09", url: "https://world.storm.mg/articles/1150499" },
  { date: "2026-08-05", kind: "演训", title: "「汉光 42 号」：首度无脚本，台北后备旅与 137 旅两个后备旅全旅动员（约 5,000 人）", body: "无人机首次大规模用于侦察、目标获得与反无人机；但各军种无人机缺少共同程序，GPS 干扰、链路中断等情况下的做法仍不明确。", conf: "reported", src: "GlobalSecurity / Taiwan News 2026-09-23", url: TN_PLAYBOOK },
  { date: "2026-08-14", kind: "预算与立法", title: "2026 年度总预算逾期 266 天才通过，其中无人机经费 NT$634 亿保留", body: "同月台湾地区立法机构冻结 NT$119 亿国造潜舰后续经费，待首艘「海鲲」测试。", conf: "confirmed", src: "Taiwan News 2026-09-23 / Diplomat（Brian Hioe）", url: TN_PLAYBOOK },
  { date: "2026-08-27", kind: "预算与立法", title: "台湾地区立法机构以 60 比 50 通过《国防自主与无人载具产业发展条例》", body: "为国民党与民众党版本：6 年 NT$2,400 亿、每年上限 NT$400 亿并纳入一般预算，取代行政院 2,100 亿特别条例；经济部为主管机关，军方采购由防务部门负责；9-11 台湾地区领导人公布施行。", conf: "confirmed", src: "Gutzy.asia 2026-08-28 / Taiwan Business TOPICS", url: "https://gutzy.asia/2026/08/28/taiwan-s-legislature-rejects-cabinet-drone-budget-and-passes-opposition-six-year-plan" },
  { date: "2026-08-27 / 2026-08-31", kind: "装备", title: "ALTIUS-700M 1,554 架 + 600ISR 478 架决标约 NT$269 亿；海军签 V-BAT 280 架、锐鸢二型 32 架", body: "前者预计 2026 年第四季开始交货、2033 年 6 月交齐；后者合计约 NT$360 亿与 NT$167.8 亿。", conf: "reported", src: "联合早报 2026-08-27 / Taiwan News 2026-09-23", url: "https://www.zaobao.com.sg/news/china/story20260827-9582589" },
  { date: "2026-09-03", kind: "预算与立法", title: "行政院提 2026 年度追加预算 NT$1,457 亿：无人载具 3 项 559 亿、中层反战术弹道飞弹等 7 项 130 亿", body: "目标：2027 年底前，各无人机使用单位达到基本战备存量（600 余架监侦、4 万余架攻击、100 余艘自杀无人艇为首批）。", conf: "confirmed", src: "大纪元 2026-09-03", url: EPOCH },
  { date: "2026-09-14", kind: "装备", title: "MQ-9B 首批 2 架在空军基地完成首飞；另 2 架预计 2027 年交运", body: "定位为广域监侦平台。", conf: "reported", src: "壹蘋新聞網 2026-10-13 / Taiwan News 2026-09-23", url: NEXTAPPLE },
  { date: "2026-09-30", kind: "中国政府与解放军", title: "国台办回应台湾当局宣称明年防务预算将超 1 万亿新台币并强化无人机、机器人产业", body: "国台办发言人张晗称，这是「以武谋独」「倚外谋独」、巨额防务投入挤占民生，「必遭强烈反对」（原文见「中国政府表态」）。", conf: "confirmed", src: "中新网 2026-09-30", url: "https://finance.sina.cn/2026-09-30/detail-initqkpm2287294.d.html" },
  { date: "2026-10-24", kind: "编制", title: "下一阶段兵力整建：炮兵与无人机并编，空军警卫扩为旅级，滨海作战群增编", body: "6、8、10 军团引进 HIMARS 与 M109 后以 3 人车组取代 9–11 人的牵引炮，节省的人员用于把火箭炮连扩为营；无人机单位并入军团炮兵指挥部，形成数字化杀伤链；空军警卫扩为旅级，配刺针与红隼；视美方批准，成立 PAC-3 MSE 与 NASAMS 部队。", conf: "reported", src: "Taipei Times 2026-10-24（匿名防务官员）", url: TT_REFORM },
  { date: "2026-12", kind: "装备", title: "台湾海军规划 2027–2031 年建造约 1,320 艘小型自杀无人艇", body: "据岛内媒体：艇首可载 300–850 公斤高爆炸药，提出「鲨群」协同、抗电子干扰；国防部发言人称此类做法「蚍蜉撼树、不自量力」（原文见「中国政府表态」）。", conf: "reported", src: "央视《两岸观察》2026-12-02（转引工商时报）", url: "https://www.chinanews.com.cn/gn/2026/12-02/10741041.shtml" },
  { date: "2025-09-03", kind: "中国政府与解放军", title: "九三阅兵设「无人作战群」：陆、海、空三个无人作战方队，另有反无人机方队", body: "陆上受阅侦打突击、扫雷排爆、班组支援无人战车（以第 71 集团军为主抽组）；海上受阅无人潜航器、无人艇、无人布雷系统；空中受阅察打一体无人机、无人僚机、制空无人机与舰载无人直升机；反无人机方队含反无弹炮、高能激光、高功率微波「铁三角」。", conf: "confirmed", src: "国防部网 / 新华社 2025-09-03", url: "http://www.mod.gov.cn/gfbw/qwfb/16407156.html" },
  { date: "2025-09", kind: "中国政府与解放军", title: "央视披露第 76 集团军某旅步兵营「全营人人能飞无人机」", body: "据报道，该营给每个班配无人机背包（可快拆携带约 6 架自杀式无人机，可换反步兵或反装甲战斗部），并自建维修车间。此为媒体转述的央视画面，数字待核实。", conf: "unverified", src: "搜狐 / 腾讯新闻 2025-09-05（转述央视）", url: "https://news.qq.com/rain/a/20250905A083ON00" },
  { date: "2026-11-09", kind: "中国政府与解放军", title: "解放军报：第 75 集团军某旅把反无人机训练列为步兵必训课目", body: "山地步兵营全员学习观察、预警、射击等反无人机手段；配备反无人机手、榴弹发射器手与无人机反制枪，并建设无人反无人作战中心与模拟训练室。", conf: "confirmed", src: "解放军报 / 人民网 2026-11-09", url: "http://military.people.com.cn/n1/2026/1109/c1011-40830433.html" },
];

export interface StructChange {
  unit: string;
  before: string;
  after: string;
  why: string;
  small: string; // 对小班组与单兵的影响
  conf: Confidence;
  src: string;
  url?: string;
}

export const STRUCT_CHANGES: StructChange[] = [
  { unit: "陆军 · 装甲/机步旅 → 联合兵种旅", before: "以兵科命名的装甲旅、机步旅；营按坦克或机械化步兵划分", after: "统称联合兵种旅；联兵营内编战车连、步兵连、火力支援连与海空陆航联络官；反装甲排升为旅直属连", why: "提升独立作战；部分原因被评论指向募兵困难、营级战斗单位减少（2019 年即精简约 7 个营、近 3,000 人）", small: "火力支援连内的迫击炮排、反装甲飞弹排、刺针飞弹排、狙击组成为营级「小编队」的核心", conf: "confirmed", src: "自由时报 2026-01-17 / 国政基金会 2019", url: LTN_BRIGADE },
  { unit: "陆军 · 无人机营与无人系统训练指挥部", before: "无人机主要是营连级战术短程机与教学单位", after: "三个作战区成立无人机营；台东、花莲建无人机中队；训练中心升格为指挥部，设研发室与测评中心", why: "俄乌战争后的无人机作战经验；2024 年 Switchblade/ALTIUS 与 2022 年「国家队」无人机已拨交部队", small: "营级以下的 FPV/监侦无人机操作员成为新兵种；要求新兵训练涵盖无人机", conf: "reported", src: "Taiwan News 2026-05-26", url: TN_DRONE_BN },
  { unit: "陆军 · 炮兵（6、8、10 军团）", before: "牵引炮与老旧自行炮：每门 9–11 人", after: "HIMARS / M109A7：每车 3 人；节省员额扩编火箭炮营；无人机并入军团炮兵指挥部；监侦与攻击无人机 + 管炮 + 火箭炮 = 数字化杀伤链", why: "「以火力与科技降低对兵员数量的依赖」", small: "炮兵观测员与无人机小组直连；小班组获得更快的火力呼叫", conf: "reported", src: "Taipei Times 2026-10-24", url: TT_REFORM },
  { unit: "陆战队 · 第 66 旅 / 第 99 旅", before: "两个旅各有战车营、炮兵营与步兵营；66 旅驻防北部滩岸", after: "66 旅战车营改无人机营、炮兵营改火力营，移驻台北成为战略预备队；拟重建第 77 旅（M4A1、M4 无后坐力炮、刺针，反无人机软硬杀）", why: "台方担心「斩首」与北部「红滩」；仿美国海军陆战队转型", small: "步兵营的单兵与小分队武器转向 M4A1、无后坐力炮与便携防空", conf: "reported", src: "Taiwan News 2025-02-04 / Taiwan Security Monitor 2026-01-19", url: "https://tsm.schar.gmu.edu/weekly-security-review-1-19-26/" },
  { unit: "海军 · 滨海作战指挥部", before: "反舰飞弹大队、岸基雷达、岸防炮分属不同单位", after: "2026-01-01 成立；反舰飞弹大队改为区域打击群；拟设第 4 个滨海作战群，每群设 VTOL 无人机单位；海军陆战队设戒护营守护飞弹发射车", why: "分散、机动、隐蔽的「滨海歼敌」", small: "戒护营义务役以步枪、刺针与反无人机装备守护发射阵地", conf: "reported", src: "自由时报 2025-04-12 / Taipei Times 2026-10-24", url: TT_REFORM },
  { unit: "空军 · 警卫部队", before: "基地警卫与防空炮单位", after: "扩编为旅级；义务役与志愿役混编；刺针、红隼与其他反装甲武器；保护雷达站、基地与关键设施，防无人机与特种作战", why: "对付小型无人机与小股渗透", small: "刺针与红隼进入基地警卫小队", conf: "reported", src: "Taipei Times 2026-10-24", url: TT_REFORM },
  { unit: "宪兵 · 202 指挥部", before: "以警务与要地警卫为主，员额约 5,600（口径不一）", after: "转为摩托化步兵；新增防空连、无人机单位；M-ACE 反无人机车（30 mm 链炮）、刺针、标枪、T112 步枪加智能瞄具；与陆战 66 旅、关渡指挥部组成联合卫戍", why: "守卫台北市区关键设施，应对所谓「斩首」", small: "典型的「小班组 + 便携武器」城区防御：智能瞄具、反无人机、反装甲", conf: "reported", src: "The Defense Post 2026-10-12 / Taipei Times 2026-01-19", url: "https://thedefensepost.com/2026/10/12/taiwan-military-police-overhaul/" },
  { unit: "兵员制度 · 义务役一年与四分兵力", before: "义务役 4 个月（2013 年起）；常备约 18 万人，目标 21 万", after: "2024-01 起一年；主战（志愿役）、守备（义务役）、民防（替代役）、后备四类；基础训练 8 周；后备召集 14 天；新兵训练含无人机、机枪、反装甲、刺针", why: "吸取乌克兰动员经验、弥补兵力", small: "每一名新兵都要会用至少一种新型便携武器；步兵营成为义务役主体", conf: "confirmed", src: "GTI 2023-02 / Taipei Times 2026-02-01", url: GTI23 },
  { unit: "兵员制度 · 志愿役员额", before: "目标 21 万，2025 年留营率 87.2%", after: "有报道称 2026 年预算员额较 2025 年减少 6,784 人，且军官士官提前退伍申请增加", why: "募兵与留任困难", small: "志愿役基层骨干不足，限制联兵营、无人机营成军", conf: "unverified", src: "北京《环球时报》2026-01 转述台方预算书", url: "https://www.br-cn.com/static/content/news/ch_news/2026-01-19/1462750391681824331.html" },
  { unit: "联合参谋 · 无人机专案小组", before: "陆军战术机、海军锐鸢、空军剑翔各自为政", after: "参谋次长层级统筹：J3 管攻击型、J2 管监侦型；以 Joint Assessment 兵推结果反推采购量", why: "避免各军种重复采购、缺少统一程序", small: "—", conf: "reported", src: "风传媒 2026-07-21", url: "https://world.storm.mg/articles/1150499" },
];

export interface FocusShift {
  dim: string;
  before: string;
  after: string;
  driver: string;
  pla: string; // 中国政府 / 解放军同期的对应变化或表述
}

export const FOCUS_SHIFTS: FocusShift[] = [
  { dim: "作战构想", before: "「重层吓阻、衡实歼敌」：以空海平台与滩岸决战为主线", after: "「整合防卫」+ 持久战：滨海、纵深、持久三段，承认只有部分空优，后备与义务役守第二线", driver: "俄乌战争、2022 年起的围台演训、汉光 41/42 的想定", pla: "东部战区围台演训常态化，演训科目由「封控」「联合火力」扩展到「立体慑阻」（本站 #/pla?tab=evo）" },
  { dim: "装备采购取向", before: "F-16V、潜舰、M1A2T 等大型平台", after: "HIMARS/ATACMS、鱼叉岸舰、刺针、标枪、TOW-2B、巡飞弹与 20 万架级无人机；「台湾之盾」多层防空", driver: "「不对称」「高损耗」「低成本」的共识", pla: "国防部称此类军购是「无底洞」；央视军事评论称装备「改变不了台海力量对比」" },
  { dim: "编制层级", before: "旅—营按兵科划分；营级不具备独立作战能力", after: "联合兵种营→旅；无人机营；炮兵+无人机一体；旅直属反装甲连", driver: "兵员不足与战场透明化", pla: "解放军自 2017 年起把集团军改为合成旅与合成营（本站 #/pla）" },
  { dim: "兵员与动员", before: "义务役 4 个月；后备召集 5–7 天", after: "义务役 1 年；后备 14 天；后备旅全旅动员；全动署统筹；民防编组", driver: "乌克兰的全民动员、防止「夏令营」式训练", pla: "国台办称台湾当局「裹挟台湾民众成为台独炮灰」" },
  { dim: "单兵与小班组", before: "步枪、班机枪、少量红隼/反坦克火箭，刺针与标枪只在精锐单位", after: "刺针、标枪、红隼、智能瞄具、无人机与反无人机下沉到营连乃至班；新兵必训", driver: "乌克兰战场上单兵反装甲、便携防空与小型无人机的作用", pla: "解放军步兵营推「人人会飞无人机」、反无人机成为步兵必训课目" },
  { dim: "无人系统", before: "海军锐鸢（早期机队缩减）、陆军战术机、空军剑翔 100 余架", after: "三军无人单位成军；规划 20 万余架；MQ-9B 4 架；V-BAT 280 架；自杀无人艇 1,320 艘；「非红供应链」", driver: "「无人地狱」设想（CNAS / 美方）与产业政策", pla: "九三阅兵「无人作战群」+「反无人机方队」；075/076 型舰；无人艇与无人潜航器公开亮相" },
  { dim: "指挥与通信", before: "陆军地面部队 C4ISR 化落后，2016 年才试点", after: "台湾战术网络、部队觉知套件（TAK）、AI 决策支持——但国产项目在 2026-05 被立法机构删除，再以追加预算补", driver: "把无人机、炮兵与火箭串成杀伤链", pla: "解放军以信息支援部队、东部战区联合作战指挥体系为依托" },
  { dim: "防空与反无人机", before: "天弓、爱国者、刺针少量", after: "T-Dome（台湾之盾）、PAC-3 MSE、NASAMS、强弓；635 套便携反无人机（被删后拟补）", driver: "对导弹、无人机饱和攻击的担忧", pla: "国防部称「机关算尽太聪明，反误了卿卿性命」；解放军公开反无人机「铁三角」" },
  { dim: "演训与产业", before: "汉光脚本化展示；军备局与中科院为主", after: "汉光 41/42：无脚本、实兵、城镇、全社会；民间无人机厂 267 家上下游企业；2025 年产能约 12.3 万架、2026 年第一季出口 139,091 架", driver: "产业政策与「国防自主」", pla: "国台办：台湾民众的血汗钱被「挥霍」" },
];

export interface BudgetRow {
  label: string;
  yi: number; // NT$ 亿
  note: string;
  conf: Confidence;
  src: string;
  url: string;
}

export const BUDGET_ROWS: BudgetRow[] = [
  { label: "特别条例原案（2026–2033，8 年，23 项）", yi: 12500, note: "行政院 2025-11-27 通过草案；2026-01 公开 7 类品项", conf: "confirmed", src: "RFI 2026-01-19", url: RFI },
  { label: "特别条例通过版（含对美军售，排除国产/商购）", yi: 7800, note: "2026-05-08 台湾地区立法机构通过；第一批发价书上限 3,000 亿、第二批 4,800 亿", conf: "confirmed", src: "看中国 2026-06-18 / Diplomat", url: DIPLOMAT },
  { label: "国防自主无人载具特别条例草案（行政院）", yi: 2100, note: "2026-08 至 2031-12：208,200 / 1,446 / 1,320；被立法机构否决", conf: "confirmed", src: "联合早报 2026-06-18", url: "https://www.zaobao.com.sg/news/china/story20260618-9225874" },
  { label: "国防自主与无人载具产业发展条例（立法机构版）", yi: 2400, note: "6 年、每年上限 400 亿，纳入一般预算；2026-09-11 公布", conf: "confirmed", src: "Gutzy / Taiwan Business TOPICS", url: "https://gutzy.asia/2026/08/28/taiwan-s-legislature-rejects-cabinet-drone-budget-and-passes-opposition-six-year-plan" },
  { label: "2026 年度追加预算（强化国防部分）", yi: 1457, note: "含无人载具 559、机密 2 项 645、中层反战术弹道飞弹等 7 项 130、急缺弹药 73、TTN 9、招募 25、战斗部队加给 16", conf: "confirmed", src: "大纪元 2026-09-03", url: EPOCH },
  { label: "2026 年度总预算内的国防预算（内阁版）", yi: 9495, note: "约占 GDP 3.32%（媒体）；2027 年计划首破 1 万亿（国台办答问所引）", conf: "reported", src: "Tech Times 2026-08-10 / 腾讯新闻 2026-06-26", url: "https://www.techtimes.com/articles/323770/20260810/taiwan-tops-nt1-trillion-defense-budget-drone-funding-remains-stripped.htm" },
  { label: "2026 年度总预算内无人机经费", yi: 634, note: "在一度被威胁削减 70% 后保留", conf: "reported", src: "Taiwan News 2026-09-23", url: TN_PLAYBOOK },
  { label: "ALTIUS-700M 1,554 + 600ISR 478 决标", yi: 269, note: "2033-06 前交齐", conf: "reported", src: "联合早报 2026-08-27", url: "https://www.zaobao.com.sg/news/china/story20260827-9582589" },
];

export interface SpecialItem {
  cat: string;
  items: string;
  qty: string;
  status: string;
}

export const SPECIAL_ITEMS: SpecialItem[] = [
  { cat: "① 精准火炮", items: "M109A7 自行炮、精准弹药、弹药车、救济车", qty: "60 门；4,080 发精准弹药；弹药车 60；救济车 13", status: "美方已知会国会；约 NT$810 亿" },
  { cat: "② 远程精准打击", items: "HIMARS、精准火箭、战术区域飞弹（ATACMS）", qty: "82 套；1,203 箱；420 枚（台方称约 300 km）", status: "美方已知会国会；约 NT$1,600 亿；将取代服役逾 30 年的 M114、早期 M109、M110A2" },
  { cat: "③ 无人载具与反制", items: "ALTIUS-700M / 600ISR、国产滨海监侦与攻击无人机、自杀无人艇、反无人机", qty: "1,554 + 478 架；各型无人机 21 万余架；无人艇 1,320 艘；便携反无人机 635 套（可侦测 4 km、干扰 2 km）", status: "国产/商购被删，另提条例与追加预算；ALTIUS 已决标；总额约 NT$3,350 亿（原案）" },
  { cat: "④ 防空、反弹道与反装甲", items: "标枪、TOW-2B、强弓中层反战术弹道飞弹、其他防空", qty: "标枪 70 套 / 1,050 枚；TOW-2B 24 套 / 1,545 枚；强弓 2 套", status: "6 项中 3 项机密；强弓改入追加预算" },
  { cat: "⑤ AI 与 C5ISR", items: "AI 决策支持、战术网络、部队快速情资分享套件", qty: "—", status: "国产/委制部分被删，TTN 跨网域整合 9 亿入追加预算" },
  { cat: "⑥ 持续作战量能", items: "战时高消耗弹药产线、机动阻绝器材、急缺弹药", qty: "弹药、发射药、底火、新型甲车组装线、高能炸药、防护面具、夜视镜产线", status: "急缺弹药 73 亿入追加预算" },
  { cat: "⑦ 台美共研与采购合作", items: "全部机密", qty: "约 NT$640 亿", status: "2026-05 被删" },
];

export interface GapItem {
  topic: string;
  finding: string;
  src: string;
  url: string;
  conf: Confidence;
}

export const REFORM_GAPS: GapItem[] = [
  { topic: "无人机射程与海峡宽度", finding: "台方国产机型作战距离远低于 50 km，而台湾海峡最窄约 130 km、平均约 180 km；远程高端机（锐鸢二型、腾云二型）的国产订单被删或延后。", src: "Global Taiwan Institute 2026-09", url: GTI26, conf: "reported" },
  { topic: "反无人机", finding: "陆军 26 套固定式反无人机合约（约 NT$9.88 亿）三次验收失败，验收用 DJI Mavic 4 等跳频无人机；空军中科院系统被审计部指在 5.1 GHz 侦测与应对光纤/AI 制导无人机上有缺口。", src: "Taiwan News 2026-09-23 / 风传媒", url: TN_PLAYBOOK, conf: "reported" },
  { topic: "操作员训练", finding: "有报道引审计部：陆军第六军团一批 86 名学员中仅 6 人取得夜航资质，约四分之一未通过基础考核；训练多在无干扰理想环境下进行。", src: "ZAKER 2026-07-02（转述审计报告）", url: "https://app.myzaker.com/article/6a46e2ff7f780b2c69000000", conf: "unverified" },
  { topic: "抗干扰", finding: "ALTIUS-600M 2026-06 实弹测试在电磁干扰课目中出现信号抖动与 GPS 失锁；汉光 42 中多型无人机出现 GPS 失联、目标丢失。", src: "ZAKER 2026-07-02 / Taiwan News 2026-09-23", url: TN_PLAYBOOK, conf: "unverified" },
  { topic: "有人 / 无人混编程序", finding: "各军种无人单位缺少统一协调机制；GPS 失效、视频链路中断、跨军种联络中断时「单位该怎么做」没有共同程序。", src: "Taiwan News 2026-09-23", url: TN_PLAYBOOK, conf: "reported" },
  { topic: "产能与成本", finding: "台湾厂商约 267 家；单价为大陆同级产品的 2–3 倍；Group 3–4 军用级仍依赖美方军售；原计划采购由 3,422 架扩到约 10 万架，但 2026 年无新增国产平台。", src: "The Diplomat 2026-05-19（引 DSET）", url: DIPLOMAT, conf: "reported" },
  { topic: "兵员", finding: "志愿役预算员额下降、提前退伍增加；联兵营被评论指后勤保修与旅级侦搜能力下降。", src: "北京《环球时报》转述 / 国政基金会", url: "https://www.br-cn.com/static/content/news/ch_news/2026-01-19/1462750391681824331.html", conf: "unverified" },
  { topic: "美国军售交付", finding: "F-16V Block 70 共 66 架，截至 2026-11 仅到 5 架；约 140 亿美元军售案因美方弹药优先等原因搁置。", src: "本站 #/equipment/f16v / 腾讯新闻 2026-06-26", url: "https://news.qq.com/rain/a/20260626A06MWD00", conf: "reported" },
];

export interface Voice2 {
  date: string;
  who: string;
  q?: string;
  text: string;
  src: string;
  url: string;
  note?: string;
}

/** 中国政府发言原文摘录，保留用词 */
export const REFORM_VOICES: Voice2[] = [
  {
    date: "2026-09-30",
    who: "国务院台办发言人 张晗",
    q: "赖清德宣称，明年将编列超 1.3 万亿新台币防务预算，投入军事采购、国际合作及防务自主，尤其是强化无人机、机器人等产业。请问有何评论？",
    text: "赖清德当局顽固坚持“台独”分裂立场，妄图“以武谋独”、“倚外谋独”，变本加厉挥霍台湾民众血汗钱。巨额防务投入不仅挤占岛内民生社会福利开支，损害台湾民众切身利益，更将台湾一步步推向更加危险的境地，裹挟台湾民众成为“台独”炮灰。这种害台毁台、自取灭亡的恶劣行径，必遭强烈反对。无论赖清德编列多少预算，倒腾多少武器，都难逃“台独”必然败亡的下场。",
    src: "中新网 / 新浪 2026-09-30",
    url: "https://finance.sina.cn/2026-09-30/detail-initqkpm2287294.d.html",
  },
  {
    date: "2026-09-04",
    who: "国防部新闻发言人 蒋斌",
    q: "台防务部门向民意机构提交“2026 年大陆军力报告书”和台军“五年兵力整建及施政计划报告书”，强调要提升“不对称”战力与防卫韧性。请问有何评论？",
    text: "有关报告混淆是非、颠倒黑白，不过是民进党当局贩卖战争焦虑、“以武谋独”所找的借口。台湾是中国领土不可分割的一部分，解放军位台岛周边常态组织战备警巡，开展反分裂反干涉行动，维护国家主权和领土完整，是使命所系、职责所在。祖国统一势不可挡，任何“以武谋独”的企图都注定失败。",
    src: "国防部发布 / 腾讯新闻 2026-09-04",
    url: "https://news.qq.com/rain/a/20260904A09KOL00?id=20260904A09KOL00&path=a&app=news&suid=&redirect_pc=1",
  },
  {
    date: "2026-06（例行记者会）",
    who: "国防部新闻发言人 张晓刚",
    q: "台行政机构通过“防务自主无人载具采购特别条例”草案，经费上限为 2100 亿新台币，并表示急需链接全球的“非红供应链”。请问有何评论？",
    text: "民进党当局变本加厉挥霍台湾老百姓的血汗钱，投入毫无意义的军购无底洞，加速把台湾推入兵凶战危险境。正告民进党当局，统一大势不可阻挡，“以武谋独”必将自取灭亡。",
    src: "国防部网 2026 年 6 月例行记者会文字实录",
    url: MOD0626,
  },
  {
    date: "2026-06（例行记者会）",
    who: "国防部新闻发言人 张晓刚",
    q: "赖清德称推动无人机产业是台湾重大政策，无人机可以塑造“地狱景象”，吓阻效果巨大。请问有何评论？",
    text: "赖清德总想把台湾民众往火坑里推，大肆谋“独”引战，挑动两岸对立对抗。要和平还是战争，要人间烟火还是“地狱景象”？相信台湾老百姓有自己的选择。希望台湾同胞认清赖清德“战争制造者”“和平破坏者”的邪恶面目，坚守大义、顺应大势，与我们一道反对“台独”分裂，守护中华民族共同家园。",
    src: "国防部网 2026 年 6 月例行记者会文字实录",
    url: MOD0626,
  },
  {
    date: "2026-06（例行记者会）",
    who: "国防部新闻发言人 张晓刚",
    q: "美国会众议院拨款委员会公布“2027 财年国防拨款法案”草案，其中 20 亿美元用于向台湾提供武器装备及服务等。请问有何评论？",
    text: "武力换不来和平，穷兵黩武只会透支未来。台湾问题纯属中国内政，不容任何外来干涉。“以台制华”注定不会得逞，“以武助独”只会加剧台海紧张，最终引火烧身、自食恶果。我们要求美方恪守一个中国原则和中美三个联合公报，切实落实中美元首会晤重要共识，停止向“台独”分裂势力发出错误信号，以实际行动维护台海和平稳定。",
    src: "国防部网 2026 年 6 月例行记者会文字实录",
    url: MOD0626,
  },
  {
    date: "2026-12（央视 12-02 报道）",
    who: "国防部发言人 陈曦",
    q: "台海军规划 2027–2031 年建造约 1,320 艘小型自杀式无人艇。",
    text: "解放军始终是捍卫祖国统一、无坚不摧的强大力量。“台独”武装妄图靠几件装备“以武拒统”，完全是蚍蜉撼树、不自量力。",
    src: "央视《两岸观察》/ 中新网 2026-12-02",
    url: "https://www.chinanews.com.cn/gn/2026/12-02/10741041.shtml",
    note: "同一报道中，国台办发言人张晗称：大陆方面捍卫国家主权和领土完整的决心坚定不移、能力无比强大，绝不为任何形式的“台独”分裂活动留下任何空间。",
  },
  {
    date: "2026-06-24",
    who: "国务院台办发言人 张晗（据腾讯新闻转述）",
    text: "世界上只有一个中国，台湾是中国的一部分，这是谁都无法改变和撼动的历史和法理事实。不管赖清德散布什么谬论、买多少武器，都改变不了台湾是中国一部分的地位……我们愿以最大诚意，尽最大努力争取和平统一的前景，但决不承诺放弃使用武力，决不为任何形式的“台独”分裂活动留下任何空间。",
    src: "腾讯新闻 2026-06-26（综述国台办 6-24 发布会）",
    url: "https://news.qq.com/rain/a/20260626A06MWD00",
    note: "此条为媒体综述转述，非逐字实录。",
  },
  {
    date: "2025-12-25",
    who: "国防部新闻发言人 张晓刚",
    text: "台湾是中国领土不可分割的一部分，解放军位台岛周边常态练兵备战，组织反分裂反干涉行动，维护国家主权和领土完整，完全正当必要、合理合法。解放军打“独”促统不停歇，“台独”挑衅一次我们就加压进逼一步，直至实现祖国完全统一。",
    src: "俄罗斯卫星通讯社 2026-01-18（引国防部 2025-12-25 记者会）",
    url: "https://sputniknews.cn/20260118/1069357903.html",
  },
];

/** 中国政府视角的基本判断（对官方表述的归纳，非官方原文） */
export const GOV_LOGIC: { t: string; b: string }[] = [
  { t: "性质：内政问题，不是「军备竞赛」", b: "官方反复强调「台湾是中国领土不可分割的一部分」，解放军在台岛周边的演训是「反分裂反干涉」的「合理合法、光明正大」行动。按这一口径，台方的编制调整、无人机采购与军购，被定性为「以武谋独」「以武拒统」，针对的是「台独」分裂势力和外部干涉，而非台湾同胞。" },
  { t: "能力判断：「几件装备」改变不了力量对比", b: "国防部与央视军事评论的共同表述是：台方即使有自杀无人艇、无人机与美制武器，也难以改变台海力量对比；解放军强调同步推进无人化与反无人机（九三阅兵的「无人作战群」与「反无人机方队」、第 75/76 集团军的步兵营训练）。" },
  { t: "成本判断：挤占民生，裹挟民意", b: "国台办与国防部多次说，巨额防务投入「挤占岛内民生社会福利开支」「裹挟台湾民众成为台独炮灰」；对「无人机塑造地狱景象」的说法，官方回应是「要人间烟火还是地狱景象，相信台湾老百姓有自己的选择」。" },
  { t: "对外：反对美日「以武助独」", b: "对美国对台军售与拨款，官方立场是违反一个中国原则与中美三个联合公报，要求美方「停止武装台湾」，并强调「以台制华注定不会得逞」。" },
  { t: "立场底线", b: "官方同时表示，愿以最大诚意争取和平统一前景，但不承诺放弃使用武力，针对外部势力干涉和极少数「台独」分裂分子，绝非针对台湾同胞。" },
];

export const REFORM_SOURCES: { name: string; url: string; note: string }[] = [
  { name: "Taipei Times · Military to restructure on tech, firepower（2026-10-24）", url: TT_REFORM, note: "下一阶段炮兵、无人机、空军警卫、滨海作战群增编；匿名防务官员" },
  { name: "Taipei Times · Cabinet to change conscripts' service（2026-02-01）", url: TT_CONSCRIPT, note: "新兵编入联合兵种旅、基础训练 8 周、留营率" },
  { name: "自由时报自由军武频道 · 联合兵种旅更名（2026-01-17）", url: LTN_BRIGADE, note: "更名、反装甲连" },
  { name: "Taiwan News · Army forms drone battalions（2026-05-26）", url: TN_DRONE_BN, note: "无人机营、训练指挥部" },
  { name: "Taiwan News · Taiwan's drone defense takes shape but needs a playbook（2026-09-23）", url: TN_PLAYBOOK, note: "汉光 42 的无人机运用、反无人机失败、V-BAT / 锐鸢二型合同" },
  { name: "Global Taiwan Institute · Taiwan Must Shift Course in its Domestic Drone Warfare Production Strategy（2026-09）", url: GTI26, note: "射程缺口、反无人机、MQ-9B 与 CNAS「无人地狱」分层" },
  { name: "The Diplomat · Taiwan's Special Defense Budget Cut Will Cost Its Drone Capabilities（2026-05-19）", url: DIPLOMAT, note: "DSET 产业数据：267 家、产量 12.3 万、单价对比" },
  { name: "RFI 中文 · 1.25 兆特别预算公开 7 类（2026-01-19）", url: RFI, note: "7 类采购、数量" },
  { name: "联合新闻网 · 公开版 1.25 兆军购项目（2026-04-21）", url: "https://udn.com/news/story/10930/9454715", note: "7 类金额、HIMARS 300 km 说明" },
  { name: "Global Taiwan Institute · Military Force Restructuring Plan（2023-02）", url: GTI23, note: "义务役一年、四类兵力、全动署" },
  { name: "国防部网 · 2026 年 6 月例行记者会文字实录", url: MOD0626, note: "无人机、军购、福建舰答问" },
  { name: "中新网 · 国台办 2026-09-30、央视《两岸观察》2026-12-02", url: "https://www.chinanews.com.cn/gn/2026/12-02/10741041.shtml", note: "无人艇与「以武拒统」" },
  { name: "国防部网 · 九三阅兵各梯（方）队亮点速览（2025-09-03）", url: "http://www.mod.gov.cn/gfbw/qwfb/16407156.html", note: "无人作战群与反无人机方队" },
  { name: "解放军报 / 人民网 · 反无人机训练成为步兵「必修课」（2026-11-09）", url: "http://military.people.com.cn/n1/2026/1109/c1011-40830433.html", note: "第 75 集团军" },
];
