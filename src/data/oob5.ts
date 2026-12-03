// ============ 部队番号库·第五批扩充（台军旅/大队/中队、军备局工厂、日本自卫队与美军补充） ============
// 来源：台方军种官网与公开报道（《台北时报》、自由军武频道、中央社、联合报 2025–2026）、
// 英文/中文/日文维基（ROC Army / ROCAF / ROCN 组织表，第9航空团、第15旅团条目）、日本防卫省公开页面。
// 说明：
// 1. 台军番号层级多次改编，维基组织表来自较早的 IISS 资料，「驻地」栏凡写「责任区近似」的，只表示该单位所属军团/空军联队的活动范围，
//    不是具体营区位置；使用前请以台方/日方最新公布为准。
// 2. 本文件只写公开来源能核对的番号、层级、装备与任务，不收录坐标级信息，也不描述任何作战安排。
// 3. 中国政府立场：台湾问题纯属中国内政；本库只做公开信息的整理，不代表中国政府的任何行动安排。
import type { Confidence } from "./core";
import type { OobUnit } from "./oob";

const WP_ARMY = "https://en.wikipedia.org/wiki/Republic_of_China_Army";
const WP_AF = "https://en.wikipedia.org/wiki/Republic_of_China_Air_Force";
const WP_NAVY = "https://en.wikipedia.org/wiki/Republic_of_China_Navy";
const JA_W9 = "https://ja.wikipedia.org/wiki/第9航空団";
const JA_B15 = "https://ja.wikipedia.org/wiki/第15旅団";
const JA_MSDF = "https://ja.wikipedia.org/wiki/海上自衛隊";
const LTN_HK42 = "https://def.ltn.com.tw/article/breakingnews/5520161";
const CNA_AUG30 = "https://www.cna.com.tw/news/aipl/202608300047.aspx";
const CNA_HK42 = "https://www.cna.com.tw/news/aipl/202608020132.aspx";
const NEXTAPPLE = "https://news.nextapple.com/politics/20260805/F9DC2116CEBB1628F10C20125AE96FAE";
const TT_ADMA = "https://www.taipeitimes.com/News/front/archives/2026/07/27/2003861436";

type P = Partial<OobUnit> & Pick<OobUnit, "id" | "side" | "branch" | "name" | "echelon" | "base" | "role">;
const mk = (src: string, url: string, conf: Confidence = "reported") => (p: P): OobUnit => ({ asOf: "2026", conf, src, url, ...p });
const army = mk("Wikipedia · ROC Army", WP_ARMY);
const af = mk("Wikipedia · ROCAF", WP_AF);
const navy = mk("Wikipedia · ROCN", WP_NAVY);
const jaw9 = mk("日文维基 · 第9航空团", JA_W9, "confirmed");
const jab15 = mk("日文维基 · 第15旅团", JA_B15);
const msdf = mk("日文维基 · 海上自卫队", JA_MSDF);
const cna = mk("中央社 2026-08-30", CNA_AUG30, "confirmed");
const ltn = mk("自由军武频道 2026-07-28", LTN_HK42);

export const OOB5: OobUnit[] = [
  // ======================= 台军·陆军：军团所属旅/指挥部 =======================
  army({ id: "tw-a-269", side: "TW", branch: "陆军", name: "机械化步兵第269旅", num: "269旅", echelon: "旅", parent: "tw-a-6c", base: "北部（第六军团责任区近似）", lat: 24.95, lng: 121.2, equip: "CM-32/CM-33 云豹轮甲车（据公开资料）", role: "北部机动反应；滩岸后方机动预备队", note: "维基组织表列为第六军团所属机步旅，驻地以台方公布为准。" }),
  army({ id: "tw-a-542", side: "TW", branch: "陆军", name: "装甲第542旅", num: "542旅", echelon: "旅", parent: "tw-a-6c", base: "北部（第六军团责任区近似）", lat: 24.85, lng: 121.05, equip: "M60A3 / CM-11 勇虎战车（升级中；M1A2T 交付见装备页）", role: "北部装甲机动打击", note: "台军 M1A2T 108 辆已交付完毕（见装备页），具体配属旅以台方公布为准。", img: "cm11" }),
  army({ id: "tw-a-584", side: "TW", branch: "陆军", name: "装甲第584旅", num: "584旅", echelon: "旅", parent: "tw-a-6c", base: "北部（第六军团责任区近似）", lat: 25.0, lng: 121.15, equip: "M60A3 / CM-11 / 部分 M1A2T（据报道）", role: "北部装甲机动打击" }),
  army({ id: "tw-a-21art", side: "TW", branch: "陆军", name: "第21炮兵指挥部", num: "21炮指部", echelon: "指挥部", parent: "tw-a-6c", base: "北部（责任区近似）", lat: 24.9, lng: 121.1, equip: "M109 系列自走炮、海马斯与雷霆二千等（联合运用）", role: "军团级火力支援；滩岸火力", note: "汉光 42 号桃园方向的滩岸火力演练见 #/landing。" }),
  army({ id: "tw-a-grp6", side: "TW", branch: "陆军", name: "第六军团直属：第53工兵群、第73通信群、第33化学兵群", num: "53 / 73 / 33", echelon: "群", parent: "tw-a-6c", base: "北部（责任区近似）", lat: 24.95, lng: 121.25, role: "阻绝与设障（工兵）、指管通信、核生化防护", note: "工兵群负责阻绝/障碍预置，与汉光 41/42 号的消波块、废车阻绝演练相关。" }),
  army({ id: "tw-a-333", side: "TW", branch: "陆军", name: "机械化步兵第333旅", num: "333旅", echelon: "旅", parent: "tw-a-8c", base: "南部（第八军团责任区近似）", lat: 22.95, lng: 120.4, equip: "CM-32/CM-33 云豹轮甲车", role: "南部机动反应；喜树/南部滩岸后方预备队" }),
  army({ id: "tw-a-564", side: "TW", branch: "陆军", name: "装甲第564旅", num: "564旅", echelon: "旅", parent: "tw-a-8c", base: "南部（第八军团责任区近似）", lat: 22.85, lng: 120.45, equip: "M60A3 / CM-11（M1A2T 配属见装备页）", role: "南部装甲机动打击" }),
  army({ id: "tw-a-43art", side: "TW", branch: "陆军", name: "第43炮兵指挥部", num: "43炮指部", echelon: "指挥部", parent: "tw-a-8c", base: "南部（责任区近似）", lat: 22.9, lng: 120.35, equip: "M109 系列自走炮、海马斯/雷霆二千", role: "军团级火力支援", note: "2026 年第八军团与炮兵训练指挥部在喜树海滩举行大规模火炮演习（《台北时报》）。" }),
  army({ id: "tw-a-grp8", side: "TW", branch: "陆军", name: "第八军团直属：第54工兵群、第75通信群、第39化学兵群", num: "54 / 75 / 39", echelon: "群", parent: "tw-a-8c", base: "南部（责任区近似）", lat: 22.9, lng: 120.3, role: "阻绝、指管通信、核生化防护" }),
  army({ id: "tw-a-234", side: "TW", branch: "陆军", name: "机械化步兵第234旅", num: "234旅", echelon: "旅", parent: "tw-a-10c", base: "中部（第十军团责任区近似）", lat: 24.2, lng: 120.7, equip: "CM-32/CM-33 云豹轮甲车", role: "中部机动反应；甲南/台中港方向后方预备队" }),
  army({ id: "tw-a-586", side: "TW", branch: "陆军", name: "装甲第586旅", num: "586旅", echelon: "旅", parent: "tw-a-10c", base: "中部（第十军团责任区近似）", lat: 24.1, lng: 120.65, equip: "M60A3 / CM-11 / M1A2T（据报道）", role: "中部装甲机动打击" }),
  army({ id: "tw-a-58art", side: "TW", branch: "陆军", name: "第58炮兵指挥部", num: "58炮指部", echelon: "指挥部", parent: "tw-a-10c", base: "中部（责任区近似）", lat: 24.2, lng: 120.6, equip: "M109 系列、雷霆二千、海马斯", role: "军团级火力支援" }),
  army({ id: "tw-a-grp10", side: "TW", branch: "陆军", name: "第十军团直属：第52工兵群、第74通信群、第36化学兵群", num: "52 / 74 / 36", echelon: "群", parent: "tw-a-10c", base: "中部（责任区近似）", lat: 24.25, lng: 120.7, role: "阻绝、指管通信、核生化防护" }),
  ltn({ id: "tw-a-137", side: "TW", branch: "陆军", name: "陆军步兵第137旅「南威部队」", num: "137旅", echelon: "旅", parent: "tw-a-8c", base: "台南市大内区", lat: 23.12, lng: 120.35, role: "常备新训步兵旅；战时担任南部滩岸守备与城乡防卫", note: "编制约 4000 人；汉光 42 号（2026-08-05～14）与台北后备旅同步「全旅编实动员」，合计动员逾 5000 人。", conf: "confirmed" }),
  mk("中央社 2026-08-02", CNA_HK42, "confirmed")({ id: "tw-a-206", side: "TW", branch: "陆军", name: "陆军步兵第206旅", num: "206旅", echelon: "旅", parent: "tw-a-6c", base: "北部（第六军团所属）", lat: 24.95, lng: 121.3, role: "汉光 41 号（2025-07）首度「全旅动员」，召集后备军人逾 3000 人", note: "2025 年首次打破过往营连级规模，2026 年扩大为两个旅。" }),
  ltn({ id: "tw-a-tpres", side: "TW", branch: "陆军", name: "台北市后备旅（台北后备旅）", num: "台北后备旅", echelon: "旅", parent: "tw-a-res", base: "台北市", lat: 25.04, lng: 121.52, role: "「就地动员、就地防卫」：战时负责台北城乡守备、夜间行军、警戒应处、重要基础设施防护", note: "隶属后备指挥部，为全台县市后备旅之一；平时仅基干人力，战时满编约 2400–3000 人；汉光 42 号首度编实全旅动员。" }),
  army({ id: "tw-a-res-n", side: "TW", branch: "陆军", name: "后备旅序列·北部（基隆、台北、新北、桃园、新竹、宜兰、花莲、连江）", num: "县市后备旅", echelon: "旅（序列）", parent: "tw-a-res", base: "各县市", lat: 24.95, lng: 121.4, role: "战时动员的县市后备旅；平时仅基干编组", note: "维基组织表按军团责任区列出；实际旅数与名称以后备指挥部公布为准（联合报称全台县市后备旅 18 个）。" }),
  army({ id: "tw-a-res-c", side: "TW", branch: "陆军", name: "后备旅序列·中部（苗栗、台中第1/第2、彰化、南投、云林、嘉义）", num: "县市后备旅", echelon: "旅（序列）", parent: "tw-a-res", base: "各县市", lat: 24.1, lng: 120.7, role: "战时动员的县市后备旅" }),
  army({ id: "tw-a-res-s", side: "TW", branch: "陆军", name: "后备旅序列·南部与离岛（台南、高雄第1/第2、屏东、台东、澎湖、金门）", num: "县市后备旅", echelon: "旅（序列）", parent: "tw-a-res", base: "各县市", lat: 22.8, lng: 120.5, role: "战时动员的县市后备旅" }),
  army({ id: "tw-a-inf-lists", side: "TW", branch: "陆军", name: "常备步兵旅序列（旧资料）：101/104/257/302（十军团）、109/153/206/249（六军团）、117/137/203（八军团）", num: "11 个步兵旅", echelon: "旅（序列）", base: "三个军团责任区", lat: 24.0, lng: 120.9, role: "滩岸守备、城乡防卫", note: "来自较早的维基组织表；近年多次整编，仅供对照。137 与 206 旅的动员情况见各自条目。", conf: "unverified" }),
  army({ id: "tw-a-101rec", side: "TW", branch: "陆军", name: "第101两栖侦搜营（海龙蛙兵）", num: "101营", echelon: "营", parent: "tw-a-asc", base: "金门、马祖、澎湖等外岛均设连级分遣", lat: 24.43, lng: 118.32, role: "水下爆破、两栖侦搜、外岛防务", note: "维基称在金门、马祖、澎湖各有分遣连。" }),
  army({ id: "tw-a-dt-hl", side: "TW", branch: "陆军", name: "花东防卫指挥部：花莲守备队 / 台东地区指挥部（含无人机中队）", num: "花莲/台东", echelon: "守备队/地区指挥部", parent: "tw-a-hdc", base: "花莲、台东", lat: 23.5, lng: 121.3, equip: "混合炮兵营、联合兵种营、无人机中队（据维基）", role: "东部守备；佳山/志航基地与东岸港口周边防护" }),
  army({ id: "tw-a-dt-kin", side: "TW", branch: "陆军", name: "金门防卫指挥部：金门守备队、烈屿守备队", num: "—", echelon: "守备队", parent: "tw-a-kdc", base: "金门", lat: 24.45, lng: 118.38, equip: "战车营、机步营、北碇/草屿/后屿守备据点、M60A3", role: "离岛防务", note: "烈屿（小金门）已缩编为守备队（公开报道）。" }),
  mk("苹果新闻网 2026-08-05", NEXTAPPLE)({ id: "tw-a-3zone", side: "TW", branch: "陆军", name: "第三作战区（北部方向）", num: "第三作战区", echelon: "作战区", base: "北部", lat: 24.95, lng: 121.2, role: "汉光 42 号期间负责桃园方向滩岸火力演练（雷霆二千）", note: "台方将全岛划分为若干作战区；本条仅记录公开报道中出现的信息。" }),
  mk("中央社 2026-08-02", CNA_HK42)({ id: "tw-a-4zone", side: "TW", branch: "陆军", name: "第四作战区（南部方向）", num: "第四作战区", echelon: "作战区", base: "南部", lat: 22.9, lng: 120.4, role: "负责南部地区救灾及防务；汉光 42 号期间 8 月 2 日起组织 137 旅召员训练", note: "《中央社》2026-08-02 报道称第四作战区负责南部防务。" }),
  mk("《台北时报》2026-07-27 / GTI 2025-08", TT_ADMA, "confirmed")({ id: "tw-a-adma", side: "TW", branch: "动员", name: "台湾地区防务部门全民防卫动员署（全动署）", num: "全动署", echelon: "署", base: "台北", lat: 25.04, lng: 121.52, role: "规划、督导与执行全民防卫动员：后备/民力登录、动员召集、与地方政府及部会协调", note: "2021 年立法设立，2021 年底起运作；主要任务是改善后备军人组织，民防为次要任务。已登录民防人员逾 326 万（审计报告，截至 2026-04）；2025 年发行《当危机来临时》手册。" }),

  // ======================= 台军·军备局生产制造中心（动员生产） =======================
  cna({ id: "tw-i-202", side: "TW", branch: "军备局工厂", name: "军备局生产制造中心第202厂", num: "202厂", echelon: "兵工厂", base: "台北市南港区（昆阳街）", lat: 25.04, lng: 121.61, role: "40 毫米口径以上枪炮弹药；汉光 42 号演练遇敌火攻击后转换生产地点", note: "2026-08-12 战时增产演练：生产 155 毫米炮弹弹体、装填高爆药并组装无人机弹药（台湾安全观测站转述）；汉光 42 号首度演练 202 厂与民间工厂「动员生产转换暨疏迁」。", conf: "reported" }),
  cna({ id: "tw-i-205", side: "TW", branch: "军备局工厂", name: "军备局生产制造中心第205厂", num: "205厂", echelon: "兵工厂", base: "高雄市大树区（2025-09 起自前镇光中营区搬迁）", lat: 22.76, lng: 120.43, equip: "T112 新式步枪、40 毫米以下弹药、战斗个人装备", role: "轻兵器与弹药、战斗个装；全面自动化改建", note: "预计未来 5 年交付数万把 T112 步枪；2026-08-12 战时增产演练中改为 24 小时生产。" }),
  cna({ id: "tw-i-209", side: "TW", branch: "军备局工厂", name: "军备局生产制造中心第209厂", num: "209厂", echelon: "兵工厂", base: "南投县集集镇", lat: 23.83, lng: 120.78, role: "战斗车辆（战甲车）研制" }),
  cna({ id: "tw-i-401", side: "TW", branch: "军备局工厂", name: "军备局生产制造中心第401厂", num: "401厂", echelon: "兵工厂", base: "台中市东区（精武路）", lat: 24.14, lng: 120.69, role: "光电设备、测绘图资；TS112 瞄准具等" }),
  cna({ id: "tw-i-ncsist", side: "TW", branch: "军备局工厂", name: "中山科学研究院（中科院）", num: "中科院", echelon: "研究院", base: "桃园市龙潭区", lat: 24.86, lng: 121.22, role: "导弹系统、无人机与雷达研制；与兵工厂分工（兵工厂偏传统武器弹药，中科院偏导弹）", img: "s-ncsist" }),
  ltn({ id: "tw-cg", side: "TW", branch: "海巡", name: "海洋委员会海巡署（海岸巡防署）", num: "海巡署", echelon: "署", base: "台北（各地港口分署）", lat: 25.05, lng: 121.52, equip: "巡防舰艇、巡防艇；第二代无人机与无人艇采购计划", role: "汉光 42 号首度依「平战转换规范」纳入指管机制，演练「增强海巡舰艇艤装、可执行滨海打击」与反封锁护航" }),

  // ======================= 台军·空军：大队 =======================
  af({ id: "tw-af-g1", side: "TW", branch: "空军", name: "第1战术战斗机大队", num: "1大队", echelon: "大队", parent: "tw-af-w1", base: "台南基地", lat: 22.95, lng: 120.21, equip: "IDF 经国号", role: "西南空域防空", note: "与第3、第9大队同属 443 联队（维基组织表）。" }),
  af({ id: "tw-af-g3", side: "TW", branch: "空军", name: "第3战术战斗机大队", num: "3大队", echelon: "大队", parent: "tw-af-w1", base: "台南基地", lat: 22.95, lng: 120.19, equip: "IDF 经国号", role: "西南空域防空" }),
  af({ id: "tw-af-g9", side: "TW", branch: "空军", name: "第9战术战斗机大队", num: "9大队", echelon: "大队", parent: "tw-af-w1", base: "台南基地（澎湖有分遣）", lat: 22.94, lng: 120.2, equip: "IDF 经国号", role: "西南空域防空；澎湖马公分遣" }),
  af({ id: "tw-af-g41", side: "TW", branch: "空军", name: "第41战术战斗机大队", num: "41大队", echelon: "大队", parent: "tw-af-w2", base: "新竹基地", lat: 24.82, lng: 120.93, equip: "幻象2000-5", role: "北部要域防空" }),
  af({ id: "tw-af-g42", side: "TW", branch: "空军", name: "第42战术战斗机大队", num: "42大队", echelon: "大队", parent: "tw-af-w2", base: "新竹基地", lat: 24.83, lng: 120.95, equip: "幻象2000-5", role: "北部要域防空" }),
  af({ id: "tw-af-g48", side: "TW", branch: "空军", name: "第48训练大队", num: "48大队", echelon: "大队", parent: "tw-af-w2", base: "新竹基地", lat: 24.81, lng: 120.94, role: "机种转换与战术训练" }),
  af({ id: "tw-af-g28", side: "TW", branch: "空军", name: "第28战术战斗机大队", num: "28大队", echelon: "大队", parent: "tw-af-w3", base: "清泉岗基地（台中）", lat: 24.26, lng: 120.63, equip: "IDF 经国号", role: "中部防空；中部滩岸上空空优", note: "维基称 7 与 28 大队属 427 联队，另一处资料将 7 大队列入 737 联队，大队归属以台方为准。" }),
  af({ id: "tw-af-g21", side: "TW", branch: "空军", name: "第21战术战斗机大队", num: "21大队", echelon: "大队", parent: "tw-af-w4", base: "嘉义基地", lat: 23.46, lng: 120.4, equip: "F-16V（AM/BM 升级型）", role: "中南部防空与对地打击" }),
  af({ id: "tw-af-g22", side: "TW", branch: "空军", name: "第22战术战斗机大队", num: "22大队", echelon: "大队", parent: "tw-af-w4", base: "嘉义基地", lat: 23.47, lng: 120.38, equip: "F-16V", role: "中南部防空与对地打击" }),
  af({ id: "tw-af-g23", side: "TW", branch: "空军", name: "第23战术战斗机大队", num: "23大队", echelon: "大队", parent: "tw-af-w4", base: "嘉义基地", lat: 23.45, lng: 120.39, equip: "F-16V", role: "中南部防空与对地打击" }),
  af({ id: "tw-af-garc", side: "TW", branch: "空军", name: "空军救难大队", num: "救难大队", echelon: "大队", parent: "tw-af-w4", base: "嘉义基地", lat: 23.46, lng: 120.39, equip: "UH-60M、S-70、EC-225", role: "战斗搜救与灾害救援" }),
  af({ id: "tw-af-g17", side: "TW", branch: "空军", name: "第17战术战斗机大队", num: "17大队", echelon: "大队", parent: "tw-af-w5", base: "花莲基地", lat: 24.02, lng: 121.62, equip: "F-16AM/BM", role: "东部战力保存；佳山地下机库" }),
  af({ id: "tw-af-g26", side: "TW", branch: "空军", name: "第26战术战斗机大队", num: "26大队", echelon: "大队", parent: "tw-af-w5", base: "花莲基地", lat: 24.03, lng: 121.61, equip: "F-16AM/BM", role: "东部防空" }),
  af({ id: "tw-af-g27", side: "TW", branch: "空军", name: "第27战术战斗机大队", num: "27大队", echelon: "大队", parent: "tw-af-w5", base: "花莲基地", lat: 24.01, lng: 121.63, equip: "F-16AM/BM", role: "东部防空" }),
  af({ id: "tw-af-g12", side: "TW", branch: "空军", name: "第12战术侦察中队「Leo Gazer」", num: "12中队", echelon: "中队", parent: "tw-af-w5", base: "花莲基地", lat: 24.02, lng: 121.6, equip: "RF-16", role: "战术侦察", note: "维基列有 12SQ 队徽。" }),
  af({ id: "tw-af-g10", side: "TW", branch: "空军", name: "第10战术运输大队", num: "10大队", echelon: "大队", parent: "tw-af-w6", base: "屏东基地", lat: 22.7, lng: 120.46, equip: "C-130H", role: "空运；金门、东沙、太平岛运补" }),
  af({ id: "tw-af-g20", side: "TW", branch: "空军", name: "第20电战大队（含第2、第6电战中队）", num: "20大队", echelon: "大队", parent: "tw-af-w6", base: "屏东基地", lat: 22.7, lng: 120.45, equip: "电子战机", role: "电子战与电子侦察" }),

  // ======================= 台军·海军：大队 =======================
  navy({ id: "tw-n-242", side: "TW", branch: "海军", name: "第242、第262战斗舰大队（124舰队）", num: "242 / 262", echelon: "大队", parent: "tw-n-124", base: "左营", lat: 22.7, lng: 120.28, equip: "各型战斗舰（具体舰型以台方公布为准）", role: "南部水面战斗舰兵力" }),
  navy({ id: "tw-n-212", side: "TW", branch: "海军", name: "第212、第232、第252大队（131舰队）", num: "212 / 232 / 252", echelon: "大队", parent: "tw-n-131", base: "基隆", lat: 25.14, lng: 121.74, equip: "巡防、飞弹快艇", role: "北部水面兵力；台北出海口防务" }),
  navy({ id: "tw-n-226", side: "TW", branch: "海军", name: "第226、第268大队（146舰队）", num: "226 / 268", echelon: "大队", parent: "tw-n-146", base: "马公（澎湖）", lat: 23.56, lng: 119.58, equip: "快速布雷艇、飞弹快艇", role: "海峡中段；澎湖防务；布雷", note: "台方称判明敌意后将在 4 处红滩布雷，美售「火山」布雷系统 14 套（2023）。" }),
  navy({ id: "tw-n-231", side: "TW", branch: "海军", name: "第231、第251大队（168舰队）", num: "231 / 251", echelon: "大队", parent: "tw-n-168", base: "苏澳", lat: 24.59, lng: 121.86, equip: "巡防、飞弹快艇", role: "东部海域；东岸港口防务" }),
  navy({ id: "tw-n-216", side: "TW", branch: "海军", name: "第216、第236、第248猎扫雷大队（192舰队）", num: "216 / 236 / 248", echelon: "大队", parent: "tw-n-192", base: "左营", lat: 22.68, lng: 120.27, equip: "猎雷舰、沿岸扫雷艇", role: "港口水雷对抗；反登陆阶段的水道清扫" }),
  navy({ id: "tw-n-amph", side: "TW", branch: "海军", name: "两栖舰队：登陆艇大队与小艇大队", num: "151舰队下属", echelon: "大队", parent: "tw-n-151", base: "左营", lat: 22.68, lng: 120.26, equip: "登陆舰、玉山号两栖船坞运输舰、小艇", role: "两栖运输、离岛补给与外岛运补" }),
  navy({ id: "tw-n-hf7", side: "TW", branch: "海军", name: "海锋大队第7中队", num: "海锋第7中队", echelon: "中队", parent: "tw-n-hf", base: "花莲（位置为大致）", lat: 23.98, lng: 121.6, equip: "雄风二/三型岸基反舰导弹", role: "东部滨海打击", note: "公开报道称部署在不起眼的民用设施附近，此处只给县市级位置。" }),
  navy({ id: "tw-n-701", side: "TW", branch: "海军", name: "第701直升机中队（轻型）", num: "701中队", echelon: "中队", parent: "tw-n-air", base: "花莲", lat: 24.0, lng: 121.58, equip: "S-70C(M)-1", role: "反潜与海上搜索（东部）" }),
  navy({ id: "tw-n-702", side: "TW", branch: "海军", name: "第702、第501直升机中队", num: "702 / 501", echelon: "中队", parent: "tw-n-air", base: "左营", lat: 22.7, lng: 120.3, equip: "S-70C(M)-2、500MD 反潜型", role: "反潜与海上搜索（西南）" }),

  // ======================= 日本自卫队补充 =======================
  jaw9({ id: "jp-a-204", side: "JP", branch: "航空自卫队", name: "第9航空团·第204飞行队", num: "204SQ", echelon: "飞行队", parent: "jp-a-9w", base: "那霸基地（冲绳）", lat: 26.2, lng: 127.65, equip: "F-15J/DJ、T-4", role: "南西诸岛全域防空；日本最南端的 F-15 飞行队", note: "2009-01 自百里移驻那霸（原属第83航空队）。", img: "jp-naha" }),
  jaw9({ id: "jp-a-304", side: "JP", branch: "航空自卫队", name: "第9航空团·第304飞行队", num: "304SQ", echelon: "飞行队", parent: "jp-a-9w", base: "那霸基地（冲绳）", lat: 26.19, lng: 127.64, equip: "F-15J/DJ、T-4", role: "南西诸岛空域防空", note: "2016-01-31 自筑城移驻那霸；第83航空队同日改编为第9航空团，战斗机增至约 40 架（两个飞行队），人员约 1500 人。" }),
  jaw9({ id: "jp-a-9bd", side: "JP", branch: "航空自卫队", name: "第9航空团·第9基地防空队 / 南西支援飞行班", num: "9基防", echelon: "队", parent: "jp-a-9w", base: "那霸基地", lat: 26.2, lng: 127.66, equip: "基地防空用地对空导弹、91 式携带地对空导弹；T-4 联络机", role: "基地防空与南西地区支援飞行", conf: "reported" }),
  jab15({ id: "jp-g-51", side: "JP", branch: "陆上自卫队", name: "第15旅团·第51普通科连队", num: "51连队", echelon: "连队", parent: "jp-g-15", base: "那霸驻屯地", lat: 26.2, lng: 127.66, role: "冲绳本岛主力步兵；升格为师团后拟增至两个普通科连队" }),
  jab15({ id: "jp-g-15art", side: "JP", branch: "陆上自卫队", name: "第15旅团·第15特科队 / 第15高射特科队", num: "15特科队 / 15高射", echelon: "队", parent: "jp-g-15", base: "那霸驻屯地", lat: 26.19, lng: 127.67, role: "野战炮兵与防空" }),
  jab15({ id: "jp-g-15fl", side: "JP", branch: "陆上自卫队", name: "第15旅团·第15飞行队 / 第15侦察队", num: "15飞行队 / 15侦察队", echelon: "队", parent: "jp-g-15", base: "那霸驻屯地", lat: 26.2, lng: 127.68, equip: "UH-60JA 等", role: "机动与侦察", note: "升格为师团后，侦察队拟改编为侦察战斗队。", img: "jp-camp-naha" }),
  mk("日文维基 · 第1空挺团", "https://ja.wikipedia.org/wiki/第1空挺団")({ id: "jp-g-1ab", side: "JP", branch: "陆上自卫队", name: "第1空降团", num: "1空", echelon: "团", base: "习志野驻屯地（千叶）", lat: 35.69, lng: 140.04, role: "空降与特殊作战；南西方向增援预备" }),
  mk("日文维基 · 第1直升机团", "https://ja.wikipedia.org/wiki/第1ヘリコプター団")({ id: "jp-g-1hel", side: "JP", branch: "陆上自卫队", name: "第1直升机团", num: "1ヘリ団", echelon: "团", base: "木更津驻屯地（千叶）", lat: 35.4, lng: 139.9, equip: "CH-47JA、UH-60JA 等", role: "陆自机动运输；离岛增援" }),
  msdf({ id: "jp-m-fleet", side: "JP", branch: "海上自卫队", name: "护卫舰队（自卫舰队下辖，横须贺）", num: "护卫舰队", echelon: "舰队", base: "横须贺", lat: 35.29, lng: 139.67, role: "统辖护卫队群（第1横须贺、第2佐世保、第3舞鹤、第4吴）" }),
  msdf({ id: "jp-m-3esc", side: "JP", branch: "海上自卫队", name: "第3护卫队群（舞鹤）", num: "3护群", echelon: "护卫队群", parent: "jp-m-fleet", base: "舞鹤", lat: 35.47, lng: 135.38, role: "日本海侧护卫队群" }),
  msdf({ id: "jp-m-4esc", side: "JP", branch: "海上自卫队", name: "第4护卫队群（吴）", num: "4护群", echelon: "护卫队群", parent: "jp-m-fleet", base: "吴", lat: 34.24, lng: 132.56, role: "濑户内海侧护卫队群" }),

  // ======================= 美军驻日/西太补充 =======================
  mk("Wikipedia", "https://en.wikipedia.org/wiki/United_States_Forces_Japan")({ id: "us-usfj", side: "US", branch: "美军", name: "驻日美军司令部（USFJ）", num: "USFJ", echelon: "司令部", base: "横田基地（东京）", lat: 35.75, lng: 139.35, role: "驻日美军联合协调；与自卫队统合作战司令部对接", note: "美日 2025 年起推进指挥架构调整（见时间线）。" }),
  mk("Wikipedia", "https://en.wikipedia.org/wiki/III_Marine_Expeditionary_Force")({ id: "us-3mef", side: "US", branch: "美海军陆战队", name: "第3海军陆战远征军（III MEF）", num: "III MEF", echelon: "远征军", base: "冲绳", lat: 26.38, lng: 127.85, role: "美军在日本的主要陆战力量；下辖第3海军陆战师、第1海军陆战航空联队与第12濒海团" }),
  mk("Wikipedia", "https://en.wikipedia.org/wiki/353rd_Special_Operations_Group")({ id: "us-353sog", side: "US", branch: "美空军", name: "第353特种作战大队", num: "353 SOG", echelon: "大队", base: "嘉手纳基地", lat: 26.36, lng: 127.77, role: "印太特种作战空中支援" }),
  mk("Wikipedia", "https://en.wikipedia.org/wiki/Destroyer_Squadron_15")({ id: "us-desron15", side: "US", branch: "美海军", name: "第15驱逐舰分舰队（DESRON 15）", num: "DESRON 15", echelon: "分舰队", parent: "us-7f", base: "横须贺", lat: 35.29, lng: 139.65, role: "前沿部署的水面作战兵力", img: "us-desron15" }),
  mk("Wikipedia", "https://en.wikipedia.org/wiki/Carrier_Air_Wing_Five")({ id: "us-cvw5", side: "US", branch: "美海军", name: "第5舰载机联队（CVW-5）", num: "CVW-5", echelon: "联队", parent: "us-7f", base: "岩国（山口）", lat: 34.15, lng: 132.24, role: "前沿部署的航母舰载机联队（随「乔治·华盛顿」号）" }),
  mk("Wikipedia", "https://en.wikipedia.org/wiki/36th_Wing")({ id: "us-36w", side: "US", branch: "美空军", name: "第36联队", num: "36 Wing", echelon: "联队", base: "关岛·安德森基地", lat: 13.58, lng: 144.93, role: "第二岛链空军力量投送（轮换部署轰炸机等）" }),
];
