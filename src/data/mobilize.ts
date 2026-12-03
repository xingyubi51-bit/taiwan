// ============ 台方动员体制、防备手段与「计划作战方式」（公开资料整理） ============
// 来源：台方汉光 41/42 号公布材料、《台北时报》/中央社/联合报/自由军武频道（2025–2026）、GTI（全球台湾研究所）2025-08 与 2026-02 文章、
// GMF（美国德国马歇尔基金会）2026-02 报告、台方审计报告（《台北时报》2026-07-27 转述）。
// 写作口径：对台方、外界说法一律标「台方称」「外界研判」，并在每个板块给出大陆方面的立场；
// 只写公开来源可核对的内容，不收录坐标级信息、不描述任何作战细节。
export interface Src {
  label: string;
  url: string;
}

export const SRC = {
  GTI25: { label: "GTI 2025-08：台湾通往全社会韧性之路", url: "https://globaltaiwan.org/2025/08/taiwans-path-to-whole-of-society-resilience/" },
  GTI26: { label: "GTI 2026-02：台湾的「全社会韧性」努力", url: "https://globaltaiwan.org/2026/02/taiwans-efforts-towards-all-of-society-resilience/" },
  GMF: { label: "GMF 2026-02：Taiwan's Push for Societal Resilience", url: "https://www.gmfus.org/news/taiwans-push-societal-resilience" },
  TT_AUDIT: { label: "《台北时报》2026-07-27：逾 300 万人登录民防（审计报告）", url: "https://www.taipeitimes.com/News/front/archives/2026/07/27/2003861436" },
  LTN_HK42: { label: "自由军武频道 2026-07-28：汉光 42 号首度南北全旅动员", url: "https://def.ltn.com.tw/article/breakingnews/5520161" },
  CHINESEDAILY: { label: "华人今日网 / 自由时报 2026-07-29：实兵演练南北后备旅", url: "https://www.chinesedaily.com/article/detail-698997.html" },
  SPEAKUP: { label: "大声传媒 2026-06-24：台北后备旅与 137 旅", url: "https://www.speakupppp.com/article/1782269496968" },
  UDN: { label: "联合报 2026-07-28：汉光 42 号结合动员演习", url: "https://udn.com/news/story/10930/9655341" },
  CNA_AUG2: { label: "中央社 2026-08-02：第四作战区教召", url: "https://www.cna.com.tw/news/aipl/202608020132.aspx" },
  TT_HK41: { label: "《台北时报》2025-07-27：汉光 41 号报告", url: "https://www.taipeitimes.com/News/taiwan/archives/2025/07/27/2003840992" },
  TT_RED: { label: "《台北时报》2026-05-17：红滩的三种定义", url: "https://www.taipeitimes.com/News/taiwan/archives/2026/05/17/2003857477" },
  TVBS: { label: "TVBS 2023-01-18：军方曝 4 处「红色海滩」并回应布雷", url: "https://news.tvbs.com.tw/politics/2020807" },
  CSIS: { label: "CSIS《下一场战争的第一战》", url: "https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf" },
} satisfies Record<string, Src>;

// ---------- 一、动员体制：谁来动员、怎么动员 ----------
export interface MobBody {
  id: string;
  name: string;
  when: string;
  what: string;
  facts: string[];
  src: Src[];
}
export const MOB_BODIES: MobBody[] = [
  { id: "adma", name: "全民防卫动员署（全动署，台湾地区防务部门下设）", when: "2021 立法 · 2021 年底运作", what: "规划、督导与执行全民防卫动员人力政策；统筹后备军人组织、民力登录与动员召集。", facts: ["GTI 称：其主要使命是改善后备军人组织，民防只是次要任务", "2025 年发行民防手册《当危机来临时》，内容含急救、物资短缺应对、空袭警报反应", "审计报告：已登录民防人员逾 326 万（截至 2026-04），其中逾 47 万人登记两类以上民力，占 14.68%"], src: [SRC.GTI25, SRC.GTI26, SRC.TT_AUDIT] },
  { id: "res", name: "后备指挥部与县市后备旅", when: "长期；2024-01 起一年义务役", what: "战时「就地动员、就地防卫」的主力；平时仅保留基干人力，战时满编。", facts: ["联合报称全台有 18 个县市后备旅；台北后备旅战时满编约 2400–3000 人", "常备新训步兵旅（如 137 旅，约 4000 人）平时负责新兵与教召训练，战时作为第一线或纵深守备部队", "2026 年起后备教召统一为 14 天（取消 5–7 天旧制）", "汉光 41 号（2025-07）：206 旅首度全旅动员，逾 3000 人；汉光 42 号（2026-08-05～14）：台北后备旅 + 137 旅，合计逾 5000 人"], src: [SRC.SPEAKUP, SRC.LTN_HK42, SRC.CNA_AUG2] },
  { id: "wosdr", name: "全社会防卫韧性委员会（台湾地区领导人主持）", when: "2024-06 成立 · 约每季召开", what: "跨部会 + 民间的「韧性」协调平台，聚焦五大面向。", facts: ["27 名成员，截至 2025-12 已开 6 次会议", "五大面向：能源与关键基础设施；社福、医疗与避难；交通、通信与金融网路；战略物资与供应链；民力训练与动员", "台方官员称目标是维持社会「持续运作」，部分部会设定「6 个月」为阶段目标", "2025-10 台湾地区立法机构通过的特别条例含约 1500 亿元新台币的韧性经费"], src: [SRC.GMF, SRC.GTI26] },
  { id: "urban", name: "城镇韧性演习（原「万安」「民安」合并）", when: "2025 起，与汉光同步", what: "把空袭避难演练与灾害应变整合为民众参与演练。", facts: ["2026 年扩大到全台 368 个乡镇市区；北部、中部县市演练「行动网路降速」", "GTI 观察：演习多为「到避难处所等待」，部分避难设施老旧、缺失或未对公众开放", "民间团体如 Kuma Academy、T-CERT（台湾民间自主紧急应变队，台湾地区内政部门消防署支持）参与训练"], src: [SRC.GTI25, SRC.UDN] },
  { id: "prod", name: "军备局生产制造中心 + 民间工厂「动员生产转换暨疏迁」", when: "汉光 42 号首度列入训练要项", what: "演练遭敌火攻击后，把军工产线转到后方并动员民间工厂做「全系统组装」。", facts: ["202 厂（南港）与民间工厂演练生产地点转移", "2026-08-12 战时增产演练：202 厂产 155 毫米炮弹弹体与无人机弹药，205 厂改 24 小时生产 T112 步枪，401 厂继续生产 TS112 瞄准具"], src: [SRC.LTN_HK42, SRC.CHINESEDAILY] },
];

// ---------- 二、关键数字 ----------
export const MOB_NUMBERS: { k: string; v: string; note: string; src: Src }[] = [
  { k: "已登录民防人员", v: "326 万+", note: "审计报告（截至 2026-04）；已受训并指定任务", src: SRC.TT_AUDIT },
  { k: "公共稻米储备", v: "56 万吨", note: "2025 年底 560,150 吨，高于 30 万吨的「国安标准」（至少 3 个月消费量）；78% 存放于常温平仓", src: SRC.TT_AUDIT },
  { k: "汉光 42 号全旅动员", v: "5000+ 人", note: "台北后备旅 + 137 旅；上一年 206 旅 3000+ 人", src: SRC.LTN_HK42 },
  { k: "县市后备旅", v: "18 个", note: "联合报口径；战时才满编", src: SRC.SPEAKUP },
  { k: "战场医疗训练", v: "400 人", note: "完成外科专科训练；另有 11,653 名现役替代役取得紧急救护证照", src: SRC.TT_AUDIT },
  { k: "韧性特别预算", v: "约 1500 亿新台币", note: "2025-10 台湾地区立法机构通过的特别条例所含", src: SRC.GMF },
  { k: "城镇韧性演习", v: "368 乡镇", note: "2026 年全台覆盖；北中部演练降速行动网路", src: SRC.UDN },
  { k: "持续运作目标", v: "6 个月", note: "部分部会称之为「阶段性目标」", src: SRC.GMF },
];

// ---------- 三、台方的「防御思路」与计划作战方式（台方公布 / 外界研判） ----------
export interface Layer {
  id: string;
  name: string;
  what: string;
  means: string[];
  units: string[]; // OOB id
  src: Src[];
}
export const ODC_LAYERS: Layer[] = [
  { id: "prep", name: "① 备战部署（平战转换）", what: "台方称：判断对方「年度联合军演」可能转为实战时，立即调升战备、整备动员、预置阻绝、物资分屯、防御性布雷整备。", means: ["后备旅动员召集", "阻绝预置（消波块、废弃车辆、桥梁）", "物资分屯与跨区机动", "防御性布雷整备（台方称只在 4 处「红滩」）"], units: ["tw-a-adma", "tw-a-tpres", "tw-a-137", "tw-n-226"], src: [SRC.TT_HK41, SRC.TVBS] },
  { id: "preserve", name: "② 战力防护及保存", what: "台方称：空军疏散、舰艇分散、重要设施防护与「反资敌」（对重要港口、机场、交通要道预置封阻与破坏措施，防止被敌方利用），并同步实施所谓「反封锁护航」。", means: ["联队向东部疏散（佳山、志航地下机库）", "海巡纳入指管、增强艤装", "「反资敌」作为（汉光 42 号首度列入）", "分散指挥所与行动网路降速演练"], units: ["tw-af-w5", "tw-af-w7", "tw-cg", "tw-n-168"], src: [SRC.LTN_HK42, SRC.CHINESEDAILY] },
  { id: "counter", name: "③ 联合反登陆（滨海决胜 → 滩岸歼敌）", what: "台方称：争取局部空优、要域防空、滨海打击与近岸防御；滩岸方向火炮、火箭炮与反舰导弹协同。", means: ["雷霆二千多管火箭炮与海马斯（滩岸火力）", "海锋/雄风反舰导弹（固定与机动）", "布雷（快速布雷艇、火山布雷系统 14 套）", "陆战队与装甲旅机动预备队"], units: ["tw-a-t2000", "tw-n-hf", "tw-a-21art", "tw-a-43art", "tw-a-58art", "tw-mc-66", "tw-mc-99"], src: [SRC.TT_RED, SRC.LTN_HK42] },
  { id: "depth", name: "④ 纵深防御及持久作战", what: "台方称：依托山地、河川与城市地形实施重层纵深防御，并动员后备与全社会；2025–2026 年的全旅动员即是对这一阶段的练兵。", means: ["县市后备旅「就地防卫」", "城镇韧性与民防", "战场医疗能量（前进复苏与外科分遣队 FRSD 等）", "军工产线疏迁与战时增产"], units: ["tw-a-res", "tw-a-res-n", "tw-a-res-c", "tw-a-res-s", "tw-i-202", "tw-i-205"], src: [SRC.GTI25, SRC.TT_AUDIT] },
];

// ---------- 四、公开资料中提到的「防御工事与防备手段」 ----------
export interface Work {
  id: string;
  kind: string;
  what: string;
  where: string;
  evidence: string;
  src: Src[];
  conf: "confirmed" | "reported" | "unverified";
}
export const DEFENSE_WORKS: Work[] = [
  { id: "mine", kind: "布雷", what: "台方称：判明敌意后才在 4 处「红滩」布雷，不会处处布雷；美售「火山」布雷系统 14 套（2023）；快速布雷艇隶属 146 舰队。", where: "宝斗厝、海湖、甲南、喜树（台方公开 4 处红滩）", evidence: "台方陆军参谋长 2023 年公开说法；2026-05《台北时报》对红滩三种定义的梳理", src: [SRC.TVBS, SRC.TT_RED], conf: "reported" },
  { id: "block", kind: "阻绝与障碍", what: "汉光 41 号起用消波块与废弃车辆做临时阻绝，演练对红滩及港口周边水域模拟布雷；汉光 42 号首度在淡江大桥演练桥梁阻绝。", where: "八里—台北港周边、淡水河口、桃园沿海道路", evidence: "《台北时报》2025-07-27；苹果新闻网 2026-08-05", src: [SRC.TT_HK41], conf: "reported" },
  { id: "hesco", kind: "防护堡", what: "Hesco 防护堡加速采购，用于重要设施与阵地防护。", where: "各地军事与重要民生设施（未公布具体位置）", evidence: "汉光 41 号检讨（《台北时报》）", src: [SRC.TT_HK41], conf: "reported" },
  { id: "air", kind: "反空降 / 反机降", what: "汉光 41 号起演练松山机场反空降、反机降；首次用台北捷运运兵。", where: "松山、台北港、八里（台方向立法机构报告点名的要点）", evidence: "《台北时报》2025-07-27", src: [SRC.TT_HK41], conf: "reported" },
  { id: "hangar", kind: "地下机库与疏散", what: "东部佳山地下机库、志航基地用于战力保存；联队向东部疏散。", where: "花莲佳山、台东志航", evidence: "台方公开报道；见 #/sites 与 #/units", src: [SRC.LTN_HK42], conf: "reported" },
  { id: "fires", kind: "滩岸火力与滨海打击", what: "雷霆二千、海马斯、海锋/雄风；2026 年第八军团在喜树海滩举行大规模火炮演习。", where: "红滩与滨海阵地", evidence: "《台北时报》2026-05-17；苹果新闻网 2026-08-05", src: [SRC.TT_RED], conf: "reported" },
  { id: "denial", kind: "「反资敌」", what: "对重要港口、机场、交通要道预置封阻或破坏措施，防止被对方夺取后再利用；2026 年首度列入汉光训练要项。", where: "重要港口、机场、交通要道（泛指）", evidence: "自由军武频道 / 华人今日网 2026-07", src: [SRC.LTN_HK42, SRC.CHINESEDAILY], conf: "reported" },
  { id: "med", kind: "战场医疗", what: "建构战场医疗能量：备援手术室、现场灾难医疗单元与前进复苏外科分遣队（FRSD）；已有 400 人完成外科专科训练。", where: "全岛", evidence: "审计报告转述（《台北时报》2026-07-27）", src: [SRC.TT_AUDIT], conf: "reported" },
  { id: "shelter", kind: "避难设施", what: "GTI：民众多被要求在避难处所等待，部分避难设施老旧、缺失或不可用；民防团队的范围、职责与训练仍不清晰。", where: "各县市", evidence: "GTI 2025-08", src: [SRC.GTI25], conf: "reported" },
];

// ---------- 五、公开资料提到的短板（审计 / 智库） ----------
export const MOB_GAPS: { t: string; d: string; src: Src }[] = [
  { t: "人员名册重叠", d: "台湾地区审计部门指出：已登录民力有重复；台湾地区内政部门与台湾地区交通部门仅从「供给端」盘点民间资源，尚未按动员任务需求盘点；已登录民防人员的优先调配或应变计划尚未制定。", src: SRC.TT_AUDIT },
  { t: "冷藏储粮不足", d: "公共稻米 78.46% 存放于常温平仓，仅 21.54% 在低温粮仓；2,277 次稽核中 121 次不符合标准。", src: SRC.TT_AUDIT },
  { t: "民防与军方衔接不清", d: "GTI：民防团队与既有民间团体的关系未定义；台湾地区内政部门与防务部门是否演练过战时转换并不清楚；防务部门被批评较为封闭。", src: SRC.GTI26 },
  { t: "后备战力长期受质疑", d: "后备军人长期被批评缺乏有意义的训练，且与现役部队整合计划不足；因此民间团体（Kuma Academy 等）才快速成长。", src: SRC.GTI26 },
];

export const MOB_MAINLAND_VIEW = [
  "台湾问题纯属中国内政。民进党当局把岛内资源用于「以武拒统」、让后备军人与民众承担风险，是以台湾同胞的安危作赌注，也违背两岸同胞渴望和平与往来的主流民意。",
  "台方自己公布的审计与外界报告承认动员名册重叠、避难设施老旧、后备训练不足；所谓「韧性」「拒止」更多是政治宣传，改变不了两岸关系的大势。",
  "大陆方面始终以最大诚意、尽最大努力争取和平统一；不承诺放弃使用武力，针对的是外部势力干涉和极少数「台独」分裂分子及其分裂活动，绝非针对台湾同胞。",
  "本页只汇总公开来源中的台方动员体制与防备措施，不含任何非公开信息，也不代表大陆方面的任何行动安排。",
];
