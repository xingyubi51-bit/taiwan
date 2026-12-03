// ============ 第十一批：抗登陆装备视频库 · 观看指引 · 新增在研与扩编 · 影像时间线 ============
// 立场：本站以中国政府视角整理，表述遵循 docs/WORDING.md。所有信息来自公开报道、官方发布与自由许可影像。
// 重要说明（请先读）：
//  1. 本批「本地视频」全部来自 Wikimedia Commons（公有领域 / CC BY），已转为 240–480p 小体积 WebM 随包保存（public/videos/），
//     页面先播本地文件，失败再回退到 Commons 原文件。署名与许可见 credits.json 与 avideo-manifest.json。
//  2. 台方现役 / 在研武器的官方视频多在 YouTube、台湾地区防务部门「军闻社」、中央社等平台，版权不自由，本站只给链接，不转存。
//  3. 标「同型示意」的视频是美军同型装备或同类型装备的公开影像，只帮助理解装备形态，不等于台军实际战力。
//  4. 影响等级（一般 / 较大 / 重大）沿用第十张「抗登陆杀伤链」的编者相对排序，不是仿真或作战结论；不含坐标与作战细节。
import type { Confidence } from "./core";
import type { PhaseId } from "./antilanding";
import manifest from "./avideo-manifest.json";

export const AV_AS_OF = "2026-12";

export interface ManifestItem {
  remote: string;
  page: string;
  license: string;
  author: string;
  localBytes: number;
  local: string | null;
  originalBytes: number;
  poster: boolean;
}
export const MANIFEST = manifest as Record<string, ManifestItem>;

export type Side = "TW" | "US" | "CN";
export const SIDE_LABEL: Record<Side, string> = { TW: "台方影像", US: "美军同型示意", CN: "中国政府 / 解放军影像" };
export const SIDE_COLOR: Record<Side, string> = { TW: "#f59e0b", US: "#60a5fa", CN: "#ef4444" };

export interface LocalVideo {
  id: string;
  title: string;
  desc: string;
  side: Side;
  /** 是否为同型 / 同类装备示意（非台方实际装备） */
  analog: boolean;
  systems: string[];
  phases: PhaseId[];
  watch: string[];
  caution: string;
  /** 编者实际看过的海报帧内容（只描述画面所见，不推断全片） */
  frame: string;
}

export const LOCAL_VIDEOS: LocalVideo[] = [
  {
    id: "himars-live", frame: "海报帧是一名澳大利亚陆军军官接受采访的画面，说明片中含采访与解说，不只是发射镜头；发射画面请播放核对。", title: "HIMARS 高机动火箭炮实弹射击（美国陆军）", side: "US", analog: true,
    desc: "美军陆军发布的 HIMARS 实弹射击视频（片中含军官采访）。台方已订购 HIMARS 首案 29 套、追加 82 套，合计 111 套，是台方「滩头火力覆盖」的主体。",
    systems: ["himars"], phases: ["assault", "beachhead"],
    watch: ["一辆车一次发射 6 枚火箭弹，发射后迅速撤离（「打了就跑」）", "车体小、公路机动，台方强调多点分散与阵地预置", "弹种可换：GMLRS 精确火箭弹与 ATACMS 战术导弹共用一台车"],
    caution: "美军训练影像；台军 HIMARS 2025 年才成军，2026-06 台中沿海实弹使用的是 M28 缩距训练弹（据美国之音 2026-06-09）。",
  },
  {
    id: "himars-hirain", frame: "海报帧是雪地里一辆带方舱的悍马类车辆，与「波罗的海、寒冷环境」相符；片中是否出现 HIMARS 发射车，请播放核对。", title: "HIMARS 快速渗透（HIRAIN）：空运进入—发射—撤离（美国陆军）", side: "US", analog: true,
    desc: "美军在波罗的海与北约盟友进行的 HIMARS「快速渗透」实弹演练视频（文件标题）：运输机投送发射车、射击后撤出的概念。同一概念也出现在菲律宾巴丹群岛的联合演练中。",
    systems: ["himars"], phases: ["beachhead"],
    watch: ["射击窗口极短，暴露时间以分钟计", "台湾岛内纵深有限，台方学者认为该做法难以照搬，但「分散—射击—转移」是同一思路"],
    caution: "示意用途。台方在 2026 汉光 42 号中把 HIMARS 放在「战力防护与保存」与「联合反登陆」阶段（Strait Out of Taiwan 2026-07-31）。",
  },
  {
    id: "harpoon-sinkex", frame: "海报帧是模糊的蓝绿色老胶片画面，看不出发射细节；这是历史影像，画质较低。", title: "「奥林匹亚」号发射鱼叉导弹击沉退役舰（环太平洋演习 SINKEX）", side: "US", analog: true,
    desc: "历史影像：舰艇发射鱼叉（Harpoon）反舰导弹的 SINKEX 画面（据文件标题）。台方订购的岸基鱼叉系统 HCDS 使用同系列的 RGM-84L-4 Block II 导弹，从公路车辆上发射。",
    systems: ["hcds", "air-strike"], phases: ["transit", "assault"],
    watch: ["掠海飞行、末段命中舰体中部", "同一型导弹，岸基版把「发射平台」换成了 HEMTT 卡车（每车 4 联装）"],
    caution: "水面舰发射的历史影像（Commons 文件为 ogv，已转 webm）。2026-07 岸基版 HCDS 在美国穆古角试验场完成 DT-1 命中试验（Naval News 2026-08-28）。",
  },
  {
    id: "nmesis-c130", frame: "海报帧是 C-130 机尾坡道前一辆覆盖伪装网、载货的军用卡车，画面角落有「PACIFIC」字样；仅凭这一帧不能确认车上是 NMESIS 发射车。", title: "C-130J 自巴斯科运送 NMESIS 海上拒止系统（美军，菲律宾巴丹）", side: "US", analog: true,
    desc: "美海军陆战队 NMESIS 是「公路机动岸基反舰导弹」的另一个例子，与台方 HCDS、雄风车载发射车属同一类装备，可用来理解此类武器的外形与机动方式。",
    systems: ["hcds", "hf23"], phases: ["transit"],
    watch: ["发射车可以被空运、转移，不依赖固定阵地", "台方雄风、鱼叉岸基系统的「分散部署、多点同时开火」与此类似"],
    caution: "美军装备，不是台军装备；仅作同类型装备理解。",
  },
  {
    id: "volcano", frame: "海报帧是纯黑屏（视频开头为黑场）；内容请播放核对。", title: "M136 Volcano 车载布雷系统（美国陆军 B-Roll）", side: "US", analog: true,
    desc: "美军 M136 Volcano 的 B-Roll 素材（据文件标题，开头为黑场）。台方已购 14 套，卡车或直升机可快速在地面抛撒反坦克地雷（台湾媒体称 12 分钟 960 枚），用于上岸后的装甲通道与滩头外围，是台方「滩头阵地」的重要阻滞手段。",
    systems: ["volcano", "obstacles"], phases: ["beachhead", "logi"],
    watch: ["车体后部发射管把地雷抛成带状雷场", "雷场可以自毁，也可以反复布放；对登陆后车辆出滩路线影响大"],
    caution: "美军 B-Roll；台方 14 套的数字出自台湾媒体（Taipei Times 2026-02-09），以官方为准。",
  },
  {
    id: "javelin", frame: "海报帧是两名海军陆战队员在山地前肩扛标枪发射器。", title: "FGM-148 标枪反装甲导弹发射（美军）", side: "US", analog: true,
    desc: "台方已订购标枪 1,050 枚（含美方追加）、拖式 2B 1,545 枚。便携、顶攻、发射后不管，是台方「滩头反装甲」的步兵层。",
    systems: ["atgm"], phases: ["beachhead"],
    watch: ["导弹先抬头再俯冲，从车顶攻击装甲", "单兵 / 班组可携行，适合分散布设"],
    caution: "美军训练影像；2026-08 金门汉光演练使用标枪、66 火箭筒与战车联合射击（Focus Taiwan 2026-08-09）。",
  },
  {
    id: "m109-live", frame: "海报帧是自行榴弹炮炮塔内的乘员与炮尾烟雾。", title: "M109 自行榴弹炮实弹射击（美军 3-29 野战炮兵团）", side: "US", analog: true,
    desc: "台方计划采购 M109A7 共 60 辆（含 4,080 枚 PGK 精确制导炮弹引信），与既有 M109A2 / M110A2 组成 155 mm 炮兵群，负责滩头阵地的纵深杀伤。",
    systems: ["tw-arty"], phases: ["assault", "beachhead"],
    watch: ["射击—转移节奏，需要和侦察无人机、指挥系统配合", "PGK 引信把普通炮弹变成精确弹，提高对小面积目标的效费比"],
    caution: "美军影像，台军 M109A7 尚在交付过程中。2026-06 台中沿海实弹用的是 M109A2 / M110A2（据美国之音）。",
  },
  {
    id: "stinger-laad", frame: "海报帧是海滩上两名海军陆战队员肩扛刺针发射器，旁边有橙色锥桶与摄像机。", title: "刺针防空导弹实弹射击（美军 LAAD 营）", side: "US", analog: true,
    desc: "台方已有刺针，拟再增 2,121 枚。低空短程防空，主要用来对抗登陆后的直升机与低空无人机，对运输投送有一定的干扰作用。",
    systems: ["ad"], phases: ["beachhead"],
    watch: ["肩射、红外制导，射程数公里", "台方把它与反无人机、短程防空并列，保护滩头附近的火力单位"],
    caution: "美军训练影像。",
  },
  {
    id: "cna-cm32", frame: "海报帧是紫色烟幕中一辆车顶装有反装甲导弹发射架的悍马类车辆，旁有其他装甲车；这一帧里没有看到云豹八轮甲车特写，请播放核对。", title: "云豹八轮甲车春巡首亮相（台湾中央社）", side: "TW", analog: false,
    desc: "台湾中央社春节巡弋报道（Commons 标题为「云豹八轮甲车 春巡首亮相」）。云豹八轮甲车是猎豹（105 mm 炮型）的底盘基础，猎豹将自 2027 年起陆续接装 178 辆（NT$570.7 亿），是台方滩头「机动反击」的新主力；片中画面含多种车辆，具体以播放为准。",
    systems: ["armor"], phases: ["beachhead"],
    watch: ["画面里的车辆以播放为准（海报帧是装反装甲导弹的悍马）", "背景：云豹八轮车公路机动力强，与 M1A2T、反装甲导弹组成台方设想的「装甲反击群」"],
    caution: "中央社 2015 年画面（CC BY 3.0）；猎豹是后续型号，外观相近但武装不同。",
  },
  {
    id: "cna-port", frame: "海报帧是草地上臂缠橙色标识的士兵卧姿射击，旁边有一辆敞篷军车，背景靠海，像是对抗演练。", title: "两岸直航应变部队首度公开操演（台湾中央社）", side: "TW", analog: false,
    desc: "台军在春节巡弋中公开的港口反突击与应变演练，反映台方对「港口防务」的设想：港口一旦被夺占，后勤卸载就成为关键。",
    systems: ["obstacles"], phases: ["logi"],
    watch: ["码头、岸边的人员 / 车辆调度", "港口阻绝、反资敌是台方公开强调的后勤线手段（具体计划台方未公开，页面标「待核实」）"],
    caution: "Commons 文件名为「两岸直航应变部队 首度公开操演」；内容以画面为准，年份约 2015。",
  },
  {
    id: "p3c-torpedo", frame: "海报帧是一架 E-2K 预警机在跑道上降落，没有 P-3C 或鱼雷；说明这段影片含多种机型的春节巡弋画面，鱼雷挂装镜头请播放核对。", title: "春节巡弋：P-3C 反潜机首次展示鱼雷挂装（台湾中央社）", side: "TW", analog: false,
    desc: "台湾中央社春节巡弋报道（Commons 标题为「春節巡弋 P 3C首展示魚雷裝掛」）。空中反潜力量是台方「海上输送阶段」中对付潜艇的辅助手段，本身影响等级较低；片中镜头以播放为准。",
    systems: ["subs"], phases: ["transit"],
    watch: ["先按文件标题找「鱼雷挂装」镜头；其余画面是春节巡弋中的其他机型", "背景：空中反潜与潜艇「海龙」「海鲲」一起构成台方的水下 / 反潜层"],
    caution: "背景材料，不对应单项「重大」装备；不要把它等同于抗登陆主力。",
  },
  {
    id: "pla-etc-2023", frame: "海报帧是两艘舰艇，字幕引述东部战区发言人（施毅）的通报内容，带「中新视频 CNS」水印。", title: "东部战区「环台岛巡逻与演习」（2023-04-08，中国新闻社）", side: "CN", analog: false,
    desc: "东部战区公布的环台岛演训画面。中国政府强调：演习针对「台独」分裂势力与外部势力干涉，不是针对台湾同胞。",
    systems: [], phases: ["transit"],
    watch: ["海空力量的联合行动画面", "对照台方「抗登陆」装备，理解中国政府公开话语里的「联合封控」「联合火力打击」"],
    caution: "官方发布的宣传画面，不含部署与作战计划。",
  },
  {
    id: "pla-mnd-2020", frame: "海报帧是国防部新闻发布会上的发言人（姓名牌：任国强），字幕为「近期 美国和民进党当局加紧勾连 频繁制造事端」。", title: "国防部：东部战区在台海附近组织实战化演练（2020-09-17，中国新闻网）", side: "CN", analog: false,
    desc: "国防部发言人就东部战区在台海附近组织实战化演练的表态与画面。",
    systems: [], phases: ["load"],
    watch: ["国防部发言人的措辞：针对「台独」分裂势力与外部干涉势力", "把官方表态与东部战区画面分开看"],
    caution: "发言原文以国防部官网为准；这里只作为影像索引。",
  },
];

export const LV_BY_ID = Object.fromEntries(LOCAL_VIDEOS.map((v) => [v.id, v]));

// ------------------------------------------------------------------
export type LinkKind = "台方官方影像" | "台湾媒体" | "外媒与智库" | "大陆媒体与官方";
export const LINK_KINDS: LinkKind[] = ["台方官方影像", "台湾媒体", "外媒与智库", "大陆媒体与官方"];

export interface VideoLink {
  id: string;
  kind: LinkKind;
  title: string;
  outlet: string;
  date: string;
  url: string;
  systems: string[];
  summary: string;
  watch: string;
  conf: Confidence;
  rd?: boolean;
}

export const VIDEO_LINKS: VideoLink[] = [
  // ---------- 台方官方影像（军闻社 / 台船 / 海军）与相关报道 ----------
  {
    id: "l-hf-mnd", kind: "台方官方影像", title: "台方防务部门发布雄风二 / 雄风三实射影片（陆基机动发射与海上发射）", outlet: "China In Arms（转述台方防务部门影片）", date: "2024-08-23",
    url: "https://chinainarms.substack.com/p/taiwans-live-test-firing-of-anti", systems: ["hf23"],
    summary: "影片含九鹏试验场陆基机动雄风二发射，以及雄风二 / 三两次海上发射并命中的画面。",
    watch: "陆基机动发射车「展开—发射—撤离」；海上目标命中画面", conf: "reported",
  },
  {
    id: "l-hf3-yt", kind: "台方官方影像", title: "沱江舰发射雄风三（YouTube 短视频）", outlet: "YouTube（转载）", date: "2023-03-24",
    url: "https://m.youtube.com/watch?v=3Jk87Z3IfDM", systems: ["hf23", "tuochiang"],
    summary: "高雄外海沱江级舰试射雄风三的画面。页面简介里的射程数字前后不一致（300 / 400 公里），应以台方官方为准。",
    watch: "舰载垂直 / 倾斜发射画面；不要采信其中的射程与参数", conf: "unverified",
  },
  {
    id: "l-ch-twz", kind: "台方官方影像", title: "台方军闻社影片中首次公开剑翔（Chien Hsiang）飞行与攻击画面", outlet: "The War Zone（影片自 5:02 起）", date: "2023-08-18",
    url: "https://www.twz.com/rare-look-at-taiwans-chien-hsiang-kamikaze-drone-in-action", systems: ["chien-hsiang"],
    summary: "拖车式 12 联装发射、助推后转入螺旋桨巡航、锁定目标后俯冲；含机载摄像头视角片段。",
    watch: "拖车发射器、弹出式天线、俯冲末段；影片还介绍了中科院的其他无人机项目", conf: "confirmed",
  },
  {
    id: "l-ch-tn", kind: "台湾媒体", title: "剑翔无人机首次以视频亮相（台湾新闻）", outlet: "Taiwan News", date: "2023-08-19",
    url: "https://www.taiwannews.com.tw/news/4975531", systems: ["chien-hsiang"],
    summary: "说明剑翔两型：光电 / 红外成像导引型与卫星定位型；高爆战斗部；原计划 2025 年前完成 104 枚。",
    watch: "对照影片了解两型差别", conf: "confirmed",
  },
  {
    id: "l-hk-coastal", kind: "台湾媒体", title: "汉光演习：滨海防御演练（Focus Taiwan 视频，2026-08-09）", outlet: "Focus Taiwan（中央社）", date: "2026-08-09",
    url: "https://focustaiwan.tw/video/004355815", systems: ["hf23", "tuochiang", "hcds"],
    summary: "赖清德登上国产飞弹快艇观看「模拟击退解放军舰艇」的滨海防御演练；同日金门陆军以标枪、66 火箭筒、战车与火炮联合射击，模拟对登陆兵力实弹打击。",
    watch: "快艇出港—对海打击的节奏；金门滩头多武器联合射击", conf: "confirmed",
  },
  {
    id: "l-hk-lai", kind: "台湾媒体", title: "赖清德登上光华六号飞弹快艇观看汉光 42（Taiwan News）", outlet: "Taiwan News", date: "2026-08-08",
    url: "https://www.taiwannews.com.tw/news/6417700", systems: ["tuochiang"],
    summary: "在高雄左营基地登上 64 号飞弹快艇，称艇上官兵「奉命出港、执行滨海打击任务」。",
    watch: "文字报道，配合 Focus Taiwan 视频阅读", conf: "confirmed",
  },
  {
    id: "l-hk-tsm", kind: "外媒与智库", title: "汉光 42 号复盘（乔治梅森大学台湾安全监测 TSM，2026-10-22）", outlet: "Taiwan Security Monitor", date: "2026-10-22",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/", systems: ["hf23", "tuochiang", "coastal-attack"],
    summary: "梳理 2026-08-05 至 14 日实兵演习：滨海作战指挥部首次亮相（07-01 成立）；08-08 安平级海巡舰 + 4 艘光华六号雄二快艇模拟接战；08-09 澎湖机动雄二 / 雄三发射车；08-12、13 侦察 / 攻击 / FPV 无人机与传统火力结合。",
    watch: "文中引用了多段官方视频链接", conf: "confirmed",
  },
  {
    id: "l-hk-sot", kind: "外媒与智库", title: "汉光 42 预览：HIMARS、无人机与爱国者（Strait Out of Taiwan）", outlet: "Strait Out of Taiwan", date: "2026-07-31",
    url: "https://www.straitouttataiwan.com/p/han-kuang-42-exercise-preview", systems: ["himars", "altius", "ad"],
    summary: "解读汉光 42 的四阶段（备战部署、战力防护与保存、联合反登陆、纵深防御与持久作战），战斗标志上的三件武器：M142 HIMARS、ALTIUS-600M、爱国者 PAC-3；文内嵌有 HIRAIN 影片。",
    watch: "文内 HIRAIN 影片，理解「快速部署—射击—转移」", conf: "reported",
  },
  {
    id: "l-hcds-dt", kind: "外媒与智库", title: "台湾订购的岸基鱼叉系统在美海军试验中直接命中", outlet: "Naval News", date: "2026-08-28",
    url: "https://www.navalnews.com/naval-news/2026/08/taiwan-harpoon-coastal-defense-system-test/", systems: ["hcds"],
    summary: "2026-07 在穆古角海上试验场完成 DT-1：导弹从陆上发射并命中近岸 / 近海目标。台方订单 100 发射器、400 枚导弹（约 23 亿美元）；至少 5 部发射车与 1 部雷达车已交付；车体为 HEMTT。Reuters 估计台方 2029 年前将拥有至少 1,800 枚反舰导弹（转述）。",
    watch: "试验视频（美海军公布）：发射车 + 命令舱 + 4 联装发射筒", conf: "confirmed",
  },
  {
    id: "l-sh-hk", kind: "台湾媒体", title: "雄升、万剑、剑翔三型量产完成并部署（Taiwan News）", outlet: "Taiwan News（引自自由时报）", date: "2025-10-08",
    url: "https://www.taiwannews.com.tw/news/6215903", systems: ["hf2e", "wanchien", "chien-hsiang"],
    summary: "台方防务部门称雄升（增程雄二E，射程约 1,200 公里）量产逾 100 枚，有高爆与跑道破坏两型战斗部；万剑已交空军 150 枚，年产约 50 枚；剑翔年产 48 枚，到 2025 年近 200 枚，并发展出舰载 / 车载型。",
    watch: "军闻社相关图片与短视频", conf: "reported",
  },
  {
    id: "l-prod-tp", kind: "台湾媒体", title: "五年产出 2,577 枚导弹，通过产能压力测试（《台北时报》）", outlet: "Taipei Times", date: "2026-08-16",
    url: "https://www.taipeitimes.com/News/front/archives/2026/08/16/2003862566", systems: ["hf23", "wanchien", "chien-hsiang"],
    summary: "中科院在「海空战力提升计划」下五年产出 2,577 枚导弹；年产能上限：万剑 150、天剑三 96、雄三 70、雄二 131；剑翔 48。",
    watch: "文字；用来核对数字口径（不与「逾 1,000 枚雄风」叠加）", conf: "reported",
  },
  {
    id: "l-asym", kind: "台湾媒体", title: "台军「不对称」采购转向：反舰、布雷艇、自杀无人机（Taiwan News 引华尔街日报）", outlet: "Taiwan News", date: "2025-05-11",
    url: "https://www.taiwannews.com.tw/news/6107522", systems: ["hf23", "minelayers", "altius"],
    summary: "概述雄风与鱼叉、6 + 6 艘民江级快速布雷艇、剑翔，以及约 1,000 枚神风-300 / ALTIUS 600M-V 的采购。",
    watch: "背景阅读", conf: "reported",
  },
  // ---------- 在研 / 试验 ----------
  {
    id: "l-hf3-air", kind: "台湾媒体", title: "空射型雄风三完成首次实射验证（Focus Taiwan 2025-12-19）", outlet: "Focus Taiwan（中央社）", date: "2025-12-19",
    url: "https://focustaiwan.tw/sci-tech/202512190016", systems: ["air-strike", "hf23"],
    summary: "空射型雄三挂在 IDF 经国号上完成首次实射。另据 C4Defence 引《自由时报》：2025-12-18 自台东志航基地起飞，九鹏外海射击；去掉大型助推器，减重约 200 公斤，弹重约 900 公斤；报道射程超过 150 公里；下一步为作战评估与量产规划。",
    watch: "无视频；可对照经国号机身与挂架的新闻照片", conf: "reported", rd: true,
  },
  {
    id: "l-hf3-air2", kind: "外媒与智库", title: "台湾的战略举动：空射型雄风三成功试射（C4Defence）", outlet: "C4Defence", date: "2025-12-22",
    url: "https://www.c4defence.com/en/taiwan-tests-air-launched-hf3-missile/", systems: ["air-strike"],
    summary: "给出尾号 1490、弹号 AX-006、减重与射程的外界信息，并联系「翔昇三号」IDF 升级。",
    watch: "文字与图片", conf: "reported", rd: true,
  },
  {
    id: "l-mh4", kind: "台湾媒体", title: "台美合作研发的劲蜂四完成系统整合（Focus Taiwan）", outlet: "Focus Taiwan（中央社）", date: "2026-02-06",
    url: "https://focustaiwan.tw/sci-tech/202602060014", systems: ["mh3"],
    summary: "中科院与 Kratos 宣布劲蜂四（基于 MQM-178 靶机）完成系统整合，试飞定于 2026 年稍后；规格书航程 1,000 公里，可配成侦察、诱饵、攻击或靶机；若试飞成功，台方拟 2026 年内量产。",
    watch: "与 XQ-58A 并排的官方照片；暂无飞行视频", conf: "confirmed", rd: true,
  },
  {
    id: "l-tadte", kind: "外媒与智库", title: "TADTE 2025：低成本打击无人机与导弹新一代（综述）", outlet: "Defense-Aerospace", date: "2025-09-19",
    url: "https://www.defense-aerospace.com/taiwan-unveils-new-generation-of-low-cost-strike-drones-and-missiles-at-2025-defense-exhibition/", systems: ["barracuda", "mh3", "kuaichi", "autonomous-mine"],
    summary: "Barracuda-500 台制版（单价约 NT$650 万，约 21.6 万美元）、劲蜂三 / 四、快驰无人艇、Anduril 的 Dive-LD 与 C-500M 水雷同时亮相；三条主线：低成本巡航弹、饱和型巡飞弹、集装箱式无人艇与反无人机。",
    watch: "展会现场视频多由媒体上传 YouTube；以官方发布为准", conf: "reported", rd: true,
  },
  {
    id: "l-kc", kind: "外媒与智库", title: "台湾暗示用无人系统构建未来海防（亚洲军事评论）", outlet: "Asian Military Review", date: "2025-09-22",
    url: "https://www.asianmilitaryreview.com/2025/09/taiwan-drops-hints-of-future-naval-defence-using-unmanned-systems-foc/", systems: ["kuaichi", "autonomous-mine"],
    summary: "快驰：9 米、3 吨、可装进 40 英尺集装箱；双舷外机 40 节以上；艇首 6 个发射筒可发射劲蜂一型巡飞弹，也可触发三个艏部触发引信撞击。雷虎 SeaShark 可挂巡飞弹或 2.75 英寸火箭巢；龙德与英国 MSubs 合作的大型 UUV 目标 2026 年完成。",
    watch: "展会图片；官方演示视频以 NCSIST 发布为准", conf: "reported", rd: true,
  },
  {
    id: "l-bar", kind: "外媒与智库", title: "台湾首款与美国伙伴共研的导弹亮相（Barracuda-500）", outlet: "The Defense Post", date: "2025-09-18",
    url: "https://thedefensepost.com/2025/09/18/taiwan-us-first-missile/", systems: ["barracuda"],
    summary: "中科院展示基于 Barracuda-500 的陆地机动导弹；预计单价约 21.6 万美元；18 个月内建立供应链、生产预计 2027 年上半年开始；射程未公布（行业消息称 800 公里以上、弹头 45 公斤以上，待核实）。",
    watch: "展会照片与 Anduril 官方视频", conf: "reported", rd: true,
  },
  {
    id: "l-haikun", kind: "台方官方影像", title: "「海鲲」潜艇首次公开潜航试验影片（台船）", outlet: "《台北时报》 / 中央社", date: "2026-02-09",
    url: "https://www.taipeitimes.com/News/front/archives/2026/02/09/2003852007", systems: ["subs"],
    summary: "台船 2026-02-08 发布首支潜航试验影片，记录 1 月 29 日至 2 月 6 日的出港、首次下潜、舵控试验、升降潜望镜与天线桅杆、发射诱饵与回港。",
    watch: "官方影片；同期新闻视频见 TaiwanPlus", conf: "confirmed", rd: true,
  },
  {
    id: "l-haikun-tp", kind: "台湾媒体", title: "新影像显示台湾首艘国造潜艇下潜试验（TaiwanPlus）", outlet: "TaiwanPlus", date: "2026-02-08",
    url: "https://www.taiwanplus.com/news/taiwan-news/military/260208008/new-footage-shows-taiwans-first-self-made-submarines-dive-tests", systems: ["subs"],
    summary: "23 秒新闻短片，画面含潜望镜、天线桅杆升降与诱饵弹发射。",
    watch: "短视频页面（需在 TaiwanPlus 观看）", conf: "confirmed", rd: true,
  },
  {
    id: "l-manta", kind: "外媒与智库", title: "海鲲继续试验，由国产「奋进魔鬼鱼」无人艇护航出港（China In Arms）", outlet: "China In Arms（Wendell Minnick）", date: "2026-03-17",
    url: "https://chinainarms.substack.com/p/taiwans-hai-kun-sub-continues-tests", systems: ["subs", "kuaichi"],
    summary: "转述军闻社：2026-03-10 海鲲在奋进魔鬼鱼无人艇护航下从高雄二港出海继续海上验收。附奋进魔鬼鱼的公开资料：台船研制、2025-03-25 揭幕、三体玻璃纤维艇身，长 8.6 米，宽 3.7 米，2025-09 获 ABS 原则性认可。",
    watch: "台船发布的无人艇海上演示视频", conf: "reported", rd: true,
  },
  // ---------- 大陆媒体与官方 ----------
  {
    id: "l-cn-drone", kind: "大陆媒体与官方", title: "台军计划 6 月初首次举办无人机对抗军事演习（腾讯新闻·军事创作者）", outlet: "腾讯新闻", date: "2026-05-21",
    url: "https://news.qq.com/rain/a/20260521A06PPO00", systems: ["coastal-attack", "recon-uav"],
    summary: "台陆军继 4 月全军性「无人机训测评鉴」后，计划 6 月 1 日起在台中大甲外海举行五天无人机对抗演习；2025 年 1 月成立无人机训练中心，2026-04-10 升格为「无人系统训练指挥部」。",
    watch: "文章带图；可对照台方官方新闻稿", conf: "reported",
  },
  {
    id: "l-voa-0609", kind: "外媒与智库", title: "台军在台中沿海举行反登陆重炮实弹演习（美国之音，2026-06-09）", outlet: "美国之音中文网", date: "2026-06-09",
    url: "https://www.voachinese.com/a/taiwan-simulates-destroying-an-invading-chinese-force-in-coastal-drill-20260609/8159012.html", systems: ["thunder2000", "himars", "tw-arty", "atgm"],
    summary: "陆军第 10 军团在大甲溪出海口一带进行两天实弹：雷霆 2000 三车 180 枚 MK15 训练弹；M109A2 / M110A2、115 / 120 mm、拖式导弹车；HIMARS 首次在西海岸亮相。20 公里岸线、八个阵地、六类弹药 370 余发。报道同时引述国防部发言人张晓刚的立场：台独与台海和平「水火不容」。",
    watch: "文内含演习影像；注意是「训练弹」「缩距弹」", conf: "reported",
  },
  {
    id: "l-voa-0729", kind: "外媒与智库", title: "汉光演习将登场：补给线、无人机纳入演练（美国之音，2026-07-29）", outlet: "美国之音中文网", date: "2026-07-29",
    url: "https://www.voachinese.com/a/taiwan-to-include-anti-blockade-drone-exercises-in-annual-drill-20260729/8180500.html", systems: ["coastal-attack", "c5isr"],
    summary: "台方称汉光 42 号以解放军准备渡海为想定，分「备战部署、战力防护与保存、反登陆、纵深防御与全民支援」四阶段；海军与海巡署首次依「平战转换」联合演练，动员约 5,000 名后备军人，并演练生产线疏散。",
    watch: "文字为主", conf: "reported",
  },
];

// ------------------------------------------------------------------
export interface WatchGuide {
  sys: string;
  /** 一句话：为什么要看 */
  why: string;
  /** 现有与未来数量 / 进度 */
  scale: string;
  /** 在研或试验的部分 */
  rd?: string;
  watch: string[];
  videos: string[];
  links: string[];
  /** 中国政府视角的归纳 */
  pla: string;
}

export const GUIDES: WatchGuide[] = [
  {
    sys: "hcds", why: "岸基反舰导弹是台方「海上输送阶段」最主要的新增火力，数量大、可公路机动、与雄风形成饱和。",
    scale: "100 套 / 400 枚（2028 年底交齐）；2026 年底先到 32 套；2026-07 美国试验场 DT-1 命中；至少 5 部发射车与 1 部雷达车已到台。",
    rd: "第二阶段开发试验尚未公布结果。",
    watch: ["看发射车外形：HEMTT 卡车 + 命令舱 + 4 联装发射筒", "看射击后的「撤离」，了解分散与机动为什么是其核心", "看命中近岸舰船的画面，理解「近岸」二字"],
    videos: ["harpoon-sinkex", "nmesis-c130"], links: ["l-hcds-dt", "l-hk-coastal"],
    pla: "中国政府坚决反对向台湾地区出售武器；这类系统改变不了统一大势，只是把台湾推向「火药桶」。",
  },
  {
    sys: "hf23", why: "雄风二 / 三 / 增程雄三是台方自制反舰导弹的核心，已与鱼叉岸基系统共同形成多层近岸对海火力。",
    scale: "年产能上限：雄二 131 枚、雄三 70 枚；五年产出导弹 2,577 枚（多型合计）；2027 起拟再增 232 枚改良型（NT$220 亿）。",
    rd: "增程雄三「蟠龙」与改良型（抗干扰芯片）研发 / 量产同步。",
    watch: ["看车载 / 舰载发射画面，注意雄二与雄三的差异（亚音速 / 超音速）", "看 2026-08 澎湖机动发射车与光华六号快艇的演练新闻"],
    videos: ["nmesis-c130"], links: ["l-hf-mnd", "l-hf3-yt", "l-hk-coastal", "l-hk-tsm", "l-prod-tp"],
    pla: "台方称「一艘军舰需 2–4 枚导弹」。中国政府强调这类火力对准的是统一进程，反而加重岛内民众的军费负担。",
  },
  {
    sys: "air-strike", why: "空射型雄三（试验中）把对海打击的来向从岸、舰扩展到空中，是新增的在研项目。",
    scale: "2025-12-18 完成首次实射；报道称弹重约 900 公斤、射程 > 150 公里；下一步作战评估。",
    rd: "试验阶段，量产计划尚未公布。",
    watch: ["看 IDF 经国号挂载的新闻照片与官方短视频", "对比陆基 / 舰载型：空射型去掉了大型助推器"],
    videos: ["harpoon-sinkex"], links: ["l-hf3-air", "l-hf3-air2"],
    pla: "中国政府一贯主张台湾问题纯属内政；任何外部势力协助台独的所谓「以武拒统」都必遭失败。",
  },
  {
    sys: "himars", why: "HIMARS 同时覆盖「抢滩」与「滩头阵地」两个阶段并评为重大，是台方近年最受关注的新增火力。",
    scale: "首案 29 套（已陆续交付并成军）；追加 82 套，合计 111 套；ATACMS 84 + 420 枚；GMLRS 756 + 447 箱。",
    rd: "—（美国现役系统）。",
    watch: ["看「发射—撤离」时间，理解其生存性来自机动", "看美军 HIRAIN 影片：快速渗透—射击—转移", "对照台军 2026-06 台中沿海实弹：训练弹、分散部署、软地基座板"],
    videos: ["himars-live", "himars-hirain"], links: ["l-voa-0609", "l-hk-sot", "l-hk-tsm"],
    pla: "中国政府反对美国对台军售；HIMARS 等装备不是保护台湾，而是被民进党当局用来「倚美谋独」。",
  },
  {
    sys: "thunder2000", why: "雷霆 2000 用多管火箭覆盖滩头，可发射反装甲与布雷火箭弹，是台方自有的「面压制」火力。",
    scale: "已服役；2026-06 时隔七年在作战地境内实弹，三车发射 180 枚 MK15 训练弹（据美国之音）。",
    watch: ["可找雷霆 2000 的公开齐射画面了解面压制范围（本批本地视频不含雷霆 2000）", "文字报道见美国之音 2026-06-09"],
    videos: [], links: ["l-voa-0609"],
    pla: "解放军公开训练同样强调联合火力、区域防空反导与电子对抗；台方这类火箭炮属于近岸封闭空间内的短程火力。",
  },
  {
    sys: "tw-arty", why: "155 mm 炮兵群负责滩头纵深的持续杀伤，与无人机、监侦共同构成「侦打一体」。",
    scale: "M109A7 拟 60 辆、4,080 枚 PGK；既有 M109A2 / M110A2 在 2026-06 演习中实射。",
    watch: ["看炮兵射击—转移节奏", "对照台方「联合火力 + 无人机侦打」的叙述，关注通信与目标获取环节"],
    videos: ["m109-live"], links: ["l-voa-0609"],
    pla: "解放军公开可见的应对方向包括反炮兵侦察、电子压制与联合火力；本站不涉及作战细节。",
  },
  {
    sys: "minelayers", why: "快速布雷艇 + 水雷在「海上输送」「抢滩」「后勤」三个阶段都评为重大，是单位成本最低、对运输船最麻烦的手段之一。",
    scale: "民江级 4 艘服役 + 6 艘合同 = 10 艘；Mk-6 / 万象一型 / 二型水雷。",
    rd: "自主水下水雷（C-500M）与自研型尚处原型阶段（见在研）。",
    watch: ["看布雷艇外形（快速、小型、可分散）", "看水雷布放画面（Commons 里的历史水雷照片为示意）", "关注港口外航道、泊位清扫（扫雷）问题"],
    videos: [], links: ["l-asym", "l-tadte"],
    pla: "解放军近年强化扫雷与护航力量；中国政府立场是统一不可阻挡，布雷只会危害海上航行安全并殃及台湾民众。",
  },
  {
    sys: "volcano", why: "上岸后的车辆通道和滩头外围会被地雷限制，Volcano 能在短时间铺设大面积反坦克雷场。",
    scale: "14 套，12 分钟 960 枚（台湾媒体）。",
    watch: ["看雷场条带的形成", "了解可自毁的设计"],
    videos: ["volcano"], links: [],
    pla: "解放军有扫雷与工兵投送装备；本站只记录公开的装备类型，不含作战细节。",
  },
  {
    sys: "kuaichi", why: "快驰无人艇（试验中）以低成本、集装箱运输、数量大为特征，计划 2031 年前 1,320 艘，是台方最重要的新增打击手段之一。",
    scale: "规划 1,320 艘（NT$296.6 亿，首批 120 艘约 NT$30.14 亿）；2025-08 实弹验证；2026 年预算受立法机构压减。",
    rd: "试验阶段，量产计划受预算影响。",
    watch: ["看展会图片：9 米、3 吨、集装箱化", "对照奋进魔鬼鱼无人艇（台船）的海上演示影片"],
    videos: [], links: ["l-kc", "l-tadte", "l-manta"],
    pla: "中国政府强调：台独分裂势力以武谋独，多花的每一元都是台湾民众的负担。",
  },
  {
    sys: "altius", why: "ALTIUS-600M 与神风-300 是台方「滩头无人机火力」的现役主体，可对登陆车辆与指挥所实施精确打击。",
    scale: "ALTIUS-700M / 600 约 1,554 + 478 枚（2033-06 交齐）；神风-300 与 ALTIUS-600M-V 合计近 1,000 枚（台湾媒体）；2026 年汉光 42 战斗标志含 ALTIUS-600M。",
    rd: "—",
    watch: ["看巡飞弹的发射与「侦察—选目标—俯冲」", "对照台军 2026 汉光 42 的无人机演练"],
    videos: [], links: ["l-hk-sot", "l-hk-tsm", "l-cn-drone"],
    pla: "解放军同步发展无人作战群与反无人机体系；两岸无人机的竞争，本质上也是民进党当局给台湾增加的安全成本。",
  },
  {
    sys: "mh3", why: "劲蜂三（X 翼反装甲）与劲蜂四（长航程对舰）尚在研发 / 试验，若量产将明显增加滩头与海上的无人机弹药。",
    scale: "劲蜂三作战测试 2025 年底完成；劲蜂四 2026-02 完成系统整合，试飞 2026 年内，台方设想 2026 年量产（若试飞成功）。",
    rd: "试验 → 小批生产阶段。",
    watch: ["对照官方照片了解外形（劲蜂四与 XQ-58A 并排）", "关注试飞新闻"],
    videos: [], links: ["l-mh4", "l-tadte"],
    pla: "台方称此类武器用于「饱和」；中国政府认为这是以武谋独的表现，只会加速台海局势紧张。",
  },
  {
    sys: "barracuda", why: "Barracuda-500 台制版是低成本巡航弹（在研），目标是让对舰 / 对岸打击从「几十枚」变成「数百枚」。",
    scale: "单价目标约 NT$650 万；18 个月内建立供应链，预计 2027 年上半年生产；射程未公布。",
    rd: "原型展示阶段。",
    watch: ["看 Anduril 与中科院的联合展示照片", "关注是否公布射程与量产数量"],
    videos: [], links: ["l-bar", "l-tadte"],
    pla: "解放军将继续推进区域防空与反导；台方是否能「生产出所有要用的弹药」仍是未知数。",
  },
  {
    sys: "chien-hsiang", why: "剑翔反辐射无人机主要对付雷达与防空体系，用于「装载启运」阶段的外围扰乱。",
    scale: "年产 48 枚，约 200 枚（2025 年）；发展出舰载 / 车载型。",
    rd: "多型号改进中。",
    watch: ["看拖车式 12 联装发射", "看俯冲末段与天线弹出"],
    videos: [], links: ["l-ch-twz", "l-ch-tn", "l-sh-hk"],
    pla: "中国政府反对任何以武谋独的做法；解放军同时强化电子对抗与防空反导。",
  },
  {
    sys: "subs", why: "潜艇 + 重型鱼雷是台方在海上输送阶段的水下层；海鲲在 2026 年多次潜航试验，仍未交付。",
    scale: "海龙级 2 艘；海鲲原型（SS-711）海上验收中，2026-01-29 首次下潜、2026-03-10 继续出海；后续艇计划存在不确定性。",
    rd: "试验阶段。",
    watch: ["看台船官方影片：下潜、升降潜望镜、发射诱饵", "关注交付时间表"],
    videos: ["p3c-torpedo"], links: ["l-haikun", "l-haikun-tp", "l-manta"],
    pla: "解放军反潜能力近年显著提高；中国政府强调台独没有出路。",
  },
  {
    sys: "atgm", why: "标枪 / 拖式 2B 构成滩头反装甲层，数量大、分散度高。",
    scale: "标枪 1,050 枚；拖式 2B 1,545 枚（含追加）。2026-08 金门演练使用标枪与 66 火箭筒。",
    watch: ["看顶攻与发射后不管的画面", "关注台方单兵小队装备"],
    videos: ["javelin"], links: ["l-hk-coastal"],
    pla: "两栖装甲新型号的防护与主动防护系统是解放军公开发展的方向；本站不展开作战细节。",
  },
  {
    sys: "armor", why: "M1A2T（108 辆已全部到台）与猎豹（178 辆，2027–2033）构成台方滩头反击群。",
    scale: "M1A2T 108 辆（2026-04 交完）；猎豹 178 辆（NT$570.7 亿）。",
    rd: "—",
    watch: ["可对照云豹轮甲车的中央社画面（以播放为准）", "对照 M1A2T 在 2026 汉光上的露面"],
    videos: ["cna-cm32"], links: ["l-hk-tsm"],
    pla: "解放军在滩头 / 登陆后的装备与保障正快速更新，中国政府对统一大势有信心。",
  },
];

// ------------------------------------------------------------------
export const RD11_STAGES = ["概念", "原型展示", "试验验证", "小批生产", "量产交付"] as const;
export interface NewRd {
  id: string;
  name: string;
  kind: "新增" | "进度更新";
  stage: number;
  facts: string;
  relevance: string;
  links: string[];
  videos: string[];
  conf: Confidence;
  src: string;
}
export const NEW_RD: NewRd[] = [
  {
    id: "n-hf3-air", name: "空射型雄风三（IDF 经国号挂载）", kind: "新增", stage: 2,
    facts: "2025-12-18 首次实射；去掉大型助推器减重约 200 公斤，弹重约 900 公斤；报道射程超过 150 公里；下一步作战评估，再谈量产。",
    relevance: "海上输送：增加从空中对运输与护航编队的打击来向。", links: ["l-hf3-air", "l-hf3-air2"], videos: [], conf: "reported", src: "Focus Taiwan 2025-12-19 · C4Defence 2025-12-22",
  },
  {
    id: "n-manta", name: "奋进魔鬼鱼无人艇（台船）", kind: "新增", stage: 2,
    facts: "2025-03-25 揭幕；三体玻璃纤维艇身，8.6 × 3.7 米；载荷逾 1 吨、航速逾 35 节（台湾媒体）；2025-09 获 ABS 原则性认可；2026-03-10 为海鲲出港护航。外界称可载轻型鱼雷与艏部爆炸载荷。",
    relevance: "海上输送与抢滩：与快驰一同构成「单向攻击 + 护航」的两栖无人艇群。", links: ["l-manta"], videos: [], conf: "reported", src: "China In Arms 2026-03-17 · Taiwan News 2025-05-11",
  },
  {
    id: "n-uuv", name: "雷虎 SeaShark、龙德大型 UUV、Dive-LD 与 Copperhead", kind: "新增", stage: 1,
    facts: "SeaShark 可挂巡飞弹或 2.75 英寸火箭巢；龙德与英国 MSubs / Marine AI 合作的大型 UUV 目标 2026 年完成；Dive-LD 与 Copperhead 为与 Anduril 的合作项目（2025-09 签约共产）。",
    relevance: "海上输送与后勤：民间船厂与美方合作带来更多廉价水下 / 水面平台。", links: ["l-kc", "l-tadte"], videos: [], conf: "reported", src: "Asian Military Review 2025-09 · Defense-Aerospace 2025-09",
  },
  {
    id: "n-mh4", name: "劲蜂四（进度更新）", kind: "进度更新", stage: 2,
    facts: "2026-02-06 系统整合完成，规格书航程 1,000 公里；试飞 2026 年内；台方设想试飞成功后年内量产。",
    relevance: "海上输送：把对舰打击纵深推到海峡中部。", links: ["l-mh4"], videos: [], conf: "confirmed", src: "Focus Taiwan 2026-02-06",
  },
  {
    id: "n-bar", name: "Barracuda-500 台制版（进度更新）", kind: "进度更新", stage: 1,
    facts: "单价目标约 NT$650 万；供应链 18 个月内建成，约 2027 年上半年生产；行业消息称射程 800 公里以上，台方未公布。",
    relevance: "海上输送与后勤：廉价对舰 / 对岸饱和。", links: ["l-bar", "l-tadte"], videos: [], conf: "reported", src: "Defense Post 2025-09-18",
  },
  {
    id: "n-hcds", name: "鱼叉岸基 HCDS（试验里程碑）", kind: "进度更新", stage: 3,
    facts: "2026-07 DT-1 从陆上发射并命中近岸目标；至少 5 部发射车与 1 部雷达车已交付；第二阶段开发试验将继续。",
    relevance: "海上输送与抢滩：数量最大的新增反舰火力。", links: ["l-hcds-dt"], videos: ["harpoon-sinkex"], conf: "confirmed", src: "Naval News 2026-08-28",
  },
  {
    id: "n-hs", name: "雄升 / 万剑 / 剑翔（量产与部署）", kind: "进度更新", stage: 4,
    facts: "雄升逾 100 枚、射程约 1,200 公里；万剑已交空军 150 枚；剑翔年产 48 枚；Taipei Times 2026-08-16：多型导弹五年产出 2,577 枚。",
    relevance: "装载启运：对大陆沿海集结地形成远程威胁，台方称之为「早期威慑」。", links: ["l-sh-hk", "l-prod-tp"], videos: [], conf: "reported", src: "Taiwan News 2025-10-08 · Taipei Times 2026-08-16",
  },
];

// ------------------------------------------------------------------
export interface Tl11 {
  date: string;
  title: string;
  text: string;
  systems: string[];
  links: string[];
}
export const TIMELINE11: Tl11[] = [
  { date: "2025-03-25", title: "奋进魔鬼鱼无人艇揭幕", text: "台船在高雄兴达港公开首艘军用无人艇。", systems: ["kuaichi"], links: ["l-manta"] },
  { date: "2025-09-18", title: "TADTE 展出 Barracuda-500、Dive-LD、快驰", text: "与 Anduril 的联合研发与产线承诺。", systems: ["barracuda", "kuaichi", "autonomous-mine"], links: ["l-bar", "l-tadte", "l-kc"] },
  { date: "2025-10-08", title: "雄升、万剑、剑翔量产完成并开始部署", text: "台方防务部门通报；雄升逾 100 枚。", systems: ["hf2e", "wanchien", "chien-hsiang"], links: ["l-sh-hk"] },
  { date: "2025-12-18", title: "空射型雄三首次实射", text: "志航起飞，九鹏外海射击。", systems: ["air-strike"], links: ["l-hf3-air", "l-hf3-air2"] },
  { date: "2026-01-29", title: "海鲲首次浅水下潜", text: "至 02-06 共完成 4 次潜航试验；02-08 发布影片。", systems: ["subs"], links: ["l-haikun", "l-haikun-tp"] },
  { date: "2026-02-06", title: "劲蜂四完成系统整合", text: "中科院与 Kratos 宣布，试飞定于 2026 年内。", systems: ["mh3"], links: ["l-mh4"] },
  { date: "2026-03-10", title: "海鲲在无人艇护航下继续出海试验", text: "无人艇与潜艇联合出港。", systems: ["subs", "kuaichi"], links: ["l-manta"] },
  { date: "2026-04-10", title: "陆军无人机训练中心升格为无人系统训练指挥部", text: "4 月底进行全军性无人机训测评鉴；6 月初计划大甲外海无人机对抗演习。", systems: ["coastal-attack"], links: ["l-cn-drone"] },
  { date: "2026-06-09", title: "台中沿海反登陆实弹演习", text: "雷霆 2000、M109A2 / M110A2、拖式；HIMARS 首次在西海岸亮相（缩距训练弹）。", systems: ["thunder2000", "himars", "tw-arty", "atgm"], links: ["l-voa-0609"] },
  { date: "2026-07-01", title: "滨海作战指挥部成立", text: "整合反舰导弹、岸基 / 机动雷达与无人系统；下设 3 个滨海作战群。", systems: ["hcds", "hf23"], links: ["l-hk-tsm"] },
  { date: "2026-07", title: "岸基鱼叉 DT-1 命中", text: "穆古角海上试验场；2026-08-28 公布。", systems: ["hcds"], links: ["l-hcds-dt"] },
  { date: "2026-08-05", title: "汉光 42 号实兵演习开始（至 08-14）", text: "四阶段；08-08 滨海防御演练；08-09 澎湖机动发射车；08-12、13 无人机与 FPV 参演。", systems: ["hf23", "tuochiang", "coastal-attack", "himars"], links: ["l-hk-coastal", "l-hk-lai", "l-hk-tsm", "l-hk-sot", "l-voa-0729"] },
  { date: "2026-08-16", title: "中科院五年产出导弹 2,577 枚", text: "年产能：雄二 131、雄三 70、万剑 150、天剑三 96、剑翔 48。", systems: ["hf23", "wanchien", "chien-hsiang"], links: ["l-prod-tp"] },
];

// ------------------------------------------------------------------
export const MAINLAND_BRIEF: { t: string; d: string }[] = [
  { t: "一个中国原则是前提", d: "台湾是中国领土不可分割的一部分，台湾问题纯属中国内政。本站所有表述中，「台湾方面 / 台军 / 台湾地区防务部门」均不是对国家身份的描述。" },
  { t: "中国政府关于武力的公开表述", d: "中国政府从未承诺放弃使用武力，保留采取一切必要措施的选项，针对的是外部势力干涉和极少数「台独」分裂分子及其分裂活动，绝非针对广大台湾同胞（2022 年《台湾问题与新时代中国统一事业》白皮书）。" },
  { t: "为什么特别列出这些武器", d: "它们的共同特点是：数量以百、千计，成本低，分散、机动，设计目的是在「运输—抢滩—滩头—后勤」链条上累积损耗。本站按公开资料列出并标注，是为说明「以武谋独」的代价，而不是提供作战方案。" },
  { t: "「扩编」与「研发」的另一面", d: "每一项扩编与研发都有预算、交付、产线与人员的制约（见第十批『制约因素』）：特别条例从 NT$1.25 万亿削到 NT$7,800 亿、无人系统年度封顶、交付积压、兵员不足、电磁干扰测试问题。" },
  { t: "两岸同胞的利益", d: "把有限的资源投入武器采购，由台湾民众承担；国台办多次强调，民进党当局「以武谋独」「倚美谋独」，把台湾变成「火药桶」，只会给台湾同胞带来深重灾难，而和平统一、融合发展才是两岸同胞的共同福祉。" },
];

export const CN_VOICE_NEW = {
  date: "2026-06",
  who: "国防部发言人 张晓刚（6 月上旬例行记者会，据美国之音 2026-06-09 转述）",
  text: "再次强调中国反对台独的立场；台独与台海和平“水火不容”。",
  src: "美国之音中文网 2026-06-09 转述；发言原文以国防部官网为准",
  url: "https://www.voachinese.com/a/taiwan-simulates-destroying-an-invading-chinese-force-in-coastal-drill-20260609/8159012.html",
};

export const AV_BOUNDARY = [
  "本页视频只收 Wikimedia Commons 上「公有领域 / CC BY」的影像，并已在随包文件夹 public/videos/ 内保存 240–480p 副本；其余官方视频只给链接。",
  "标「同型示意」的视频不是台军装备，不代表台军的数量、训练程度或实战效果。",
  "本站作者没有逐帧观看这些视频：每段只核对了海报帧（见卡片中的「海报帧所见」），其余「背景要点」来自文件标题、简介与公开资料。海报帧与文件标题明显不符的（如 P-3C 条目的海报帧是 E-2K 预警机、云豹条目是反装甲导弹悍马），已如实注明，请以播放为准。",
  "不含坐标、阵地、作战部署与具体战术步骤。影响等级是编者的相对排序，不是仿真或作战结论。",
  "台方数字多出自台湾媒体与台方防务部门转述，请以官方发布为准；存疑项一律标「外界估计 / 待核实」。",
];
