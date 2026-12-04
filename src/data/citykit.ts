// ============ 第十四批：城镇作战轻型装备保有量（防空 / 反坦克 / 班组便携火炮 / 小型无人机） ============
// 资料基线（全部为公开来源，检索笔记见 docs/research/batch14-citykit.md）：
//  · 英文维基「List of equipment of the Republic of China Army」（数量多转引 IISS《军事平衡》）
//  · 台湾地区防务部门官员/部长在立法机构的说明（经《台北时报》《台湾新闻》《中央社》《自由时报》转述）：刺针 2,621 枚两批交付
//  · 自由时报军武频道：红隼火箭弹历年采购（陆军 5,000 + 5,962、陆战队 700、宪兵 445、空军 18、海巡署约 300–400）
//  · 美国 DSCA 2025-12-17 八案军售通报、Taiwan Security Monitor（GMU）对交付状态的跟踪
//  · The Diplomat（DSET 数据）2026-05、美国商务部 trade.gov、军备局 48,750 架无人机公开征求案
//  · 联合报 / 自由时报 / 中时：宪兵扩编与 M-ACE 反无人机系统、人携式刺针与标枪
// 写作约定（与 docs/WORDING.md 一致）：
//  1. 「保有量」= 公开口径下已交付/现役数量；订购未到货、规划中、被立法机构删减的另列，不并入保有量。
//  2. 台方对多数装备的数量与分配不公布；凡来自外界估算、旧版装备表的，conf 标「media/unverified」，口径冲突如实并列。
//  3. 只写到军种 / 部队类别 / 县市级；不收录坐标、阵地、街区级位置、连营级配置、作战计划与任何作战细节。
//  4. 「城战用途」一栏只引用台方公开演训、采购说明与外界智库的公开评述，不作战术推演。
//  5. 中国政府立场：台湾是中国领土不可分割的一部分，台湾问题纯属中国内政；美方对台军售严重违反一个中国原则和
//     中美三个联合公报，中方一贯坚决反对；任何外部势力武装台湾、以台制华都不会得逞。
import type { Confidence } from "./core";

export const KIT_AS_OF = "2026-12";

export type KitGroup = "防空" | "反坦克" | "班组便携火炮" | "小型无人机";
export const KIT_GROUPS: KitGroup[] = ["防空", "反坦克", "班组便携火炮", "小型无人机"];
export const KIT_GROUP_COLOR: Record<KitGroup, string> = {
  防空: "#38bdf8",
  反坦克: "#f97316",
  班组便携火炮: "#84cc16",
  小型无人机: "#f43f5e",
};
export const KIT_GROUP_DESC: Record<KitGroup, string> = {
  防空: "人携式导弹、短程防空车、点防空炮与反无人机系统：公开资料里能掌握的是刺针、复仇者与反无人机采购，其余数量多未公布。",
  反坦克: "标枪、拖式、红隼、66 式、AT4 等：单兵与班排可携行、可在街区近距离使用的反装甲武器。",
  班组便携火炮: "60/81/107/120 毫米迫击炮、84 毫米无后座力炮、40 毫米榴弹发射器与班用机枪：营连以下可分解携行的间接/直接火力。",
  小型无人机: "班排级侦察机、商规多旋翼（沉浸式/投弹）、人员杀伤型与反装甲型巡飞弹：台方「大量、低成本」路线的主体，但交付大幅落后于计划。",
};

export type KitStatus = "现役" | "交付中" | "订购中" | "规划中" | "被删减" | "数量未公布";
export const KIT_STATUS_COLOR: Record<KitStatus, string> = {
  现役: "#34d399",
  交付中: "#38bdf8",
  订购中: "#a78bfa",
  规划中: "#fbbf24",
  被删减: "#f87171",
  数量未公布: "#94a3b8",
};

export interface KitUser {
  user: string;
  qty: string;
  note?: string;
}

export interface KitItem {
  id: string;
  group: KitGroup;
  cat: string;
  name: string;
  nameEn?: string;
  origin: string;
  /** 现役/已交付点估计；无公开数字或已被删减则为 null */
  qty: number | null;
  qtyText: string;
  basis: string;
  /** 在途 / 订购 / 规划（不并入 qty） */
  pending?: string;
  pendingQty?: number;
  status: KitStatus;
  conf: Confidence;
  asOf: string;
  /** 制造商/台方公开的性能（数字来自公开资料，不是实测） */
  spec?: string;
  /** 在城镇作战中的位置（只引用公开演训与评述） */
  urban: string;
  users: KitUser[];
  conflict?: string;
  img?: string;
  imgNote?: string;
  src: [string, string][];
}

// ---------- 来源 ----------
type S = [string, string];
const S_WP: S = ["Wikipedia · ROC Army 装备表（转引 IISS）", "https://en.wikipedia.org/wiki/List_of_equipment_of_the_Republic_of_China_Army"];
const S_TT_STINGER: S = ["《台北时报》2026-10-11 · 刺针 500 枚与 178 具发射器年底交付；陆军 2,235/657、海军 295/85、宪兵 91/21", "https://www.taipeitimes.com/News/front/archives/2026/10/11/2003865754"];
const S_TN_STINGER: S = ["Taiwan News 2026-05-20 · 2,621 枚刺针分两批，2031 年交付最后一批", "https://www.taiwannews.com.tw/news/6366292"];
const S_DB_STINGER: S = ["Defence Blog 2025-09-04 · 另编 NT$110 亿弹药预算增购刺针（2026–2030）", "https://defence-blog.com/taiwan-to-buy-more-stinger-missiles/"];
const S_LTN_AMMO: S = ["自由军武 2025-09-05 · 刺针、标枪、雷霆 2000、红隼弹药库存补充", "https://def.ltn.com.tw/article/breakingnews/5167760"];
const S_LTN_KES23: S = ["自由军武 2023-11-04 · 陆军两次采购 10,962 具红隼", "https://def.ltn.com.tw/article/breakingnews/4479802"];
const S_LTN_KES24: S = ["自由军武 2024-11-06 · 红隼在陆军/陆战队/宪兵/空军/海巡署的数量", "https://def.ltn.com.tw/article/breakingnews/4853914"];
const S_LTN_KES_TR: S = ["自由军武 2024-10-23 · 一年义务役首射红隼，射程与穿深", "https://def.ltn.com.tw/article/breakingnews/4839238"];
const S_TSM_NEW: S = ["Taiwan Security Monitor · 2025-12 新军售细节（标枪/拖式交付状态）", "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/"];
const S_AMR_DEC: S = ["Asian Military Review 2025-12 · 美国批准 111 亿美元对台军售", "https://www.asianmilitaryreview.com/2025/12/us-approves-massive-arms-package-for-taiwan/"];
const S_DSCA_ALT: S = ["美国 DSCA · ALTIUS-700M / ALTIUS-600（26-09）", "https://www.dsca.mil/Press-Media/Major-Arms-Sales/Article-Display/Article/4363162/taipei-economic-and-cultural-representative-office-in-the-united-states-altius"];
const S_LTN_MP: S = ["自由军武 2026-09-25 · 宪兵扩编万人、M-ACE、刺针、标枪", "https://def.ltn.com.tw/article/breakingnews/5585941"];
const S_CT_MP: S = ["中时 2026-09-25 · 宪兵 202 指挥部扩至 8 个营、刺针 NT$22.97 亿", "https://www.chinatimes.com/realtimenews/20260925002121-260417"];
const S_UDN_MACE: S = ["联合报 2026-02-18 · M-ACE AGT 改走军售与特别预算", "https://udn.com/news/story/10930/9333439"];
const S_TWZ_SKY: S = ["The War Zone 2026-07-08 · 空军约 24 套 Skyguard 加装反无人机网", "https://www.twz.com/land/taiwans-skyguard-anti-aircraft-guns-now-equipped-with-anti-drone-nets"];
const S_DIP: S = ["The Diplomat 2026-05-19 · DSET 无人机库存与特别预算删减", "https://thediplomat.com/2026/05/taiwans-special-defense-budget-cut-will-cost-its-drone-capabilities/"];
const S_TRADE: S = ["美国商务部 trade.gov · 台湾无人机 48,750 架分两期", "https://www.trade.gov/country-commercial-guides/taiwan-highly-automated-and-autonomous-systems"];
const S_LTN_48750: S = ["自由军武 2025-07-23 · 军备局 48,750 架 A–E 五型", "https://def.ltn.com.tw/article/breakingnews/5117582"];
const S_CNA_TENDER: S = ["中央社 2025-11-26 · 无人机征商说明会（五型改名）", "https://www.cna.com.tw/news/afe/202511260327.aspx"];
const S_LTN_UAS: S = ["自由军武 2026-06-27 · 21 万架无人载具特别条例与 48,750 架", "https://def.ltn.com.tw/article/breakingnews/5486009"];
const S_TN_BN: S = ["Taiwan News 2026-05-26 · 陆军在三个作战区成立无人机营", "https://www.taiwannews.com.tw/news/6369916"];
const S_LTN_MORT23: S = ["自由军武 2023-08-03 · 国军砲兵盘点：新购 274 门 120 毫米与 107 门 81 毫米迫击炮", "https://def.ltn.com.tw/article/breakingnews/4384074"];
const S_VOCUS: S = ["廖英雁《陆军提升后备战力增购机枪迫砲》（2021）· 87 门 120 毫米、2,060 挺班用机枪", "https://vocus.cc/article/614800a8fd89780001ee96de"];
const S_JANES81: S = ["Janes 2023-09 · 台军 81 毫米悍马车载迫击炮系统", "https://www.janes.com/defence-intelligence-insights/defence-news/defence/taiwan-develops-81-mm-mobile-mortar-system"];
const S_LTN_MOBGUN: S = ["自由军武 2026-10-11 · 新购火炮与迫击炮全面机动化", "https://def.ltn.com.tw/article/breakingnews/5602446"];

// ===================================================================
export const KIT: KitItem[] = [
  // ================= 防空 =================
  {
    id: "ad-stinger", group: "防空", cat: "人携式防空导弹", name: "FIM-92 刺针（人携式）", nameEn: "FIM-92 Stinger MANPADS", origin: "美国",
    qty: 1800, qtyText: "导弹 1,800+ 枚（维基转引口径）", basis: "Wikipedia：2018 年 250 枚、2019 年 254 枚等历次交付；另述陆军已有 2,223 套。台方不公布发射器数量，历次案件延迟严重。",
    pending: "2,621 枚导弹 + 763 具发射器，分两批：第一批 500 枚/178 具预计 2026 年底到货（陆军、海军各半），第二批 2,121 枚分阶段交至 2031 年；另在「一般弹药购置」下编 NT$110.3 亿（2026–2030）再增购「数千枚」。",
    pendingQty: 2621, status: "交付中", conf: "reported", asOf: "2026-10",
    spec: "整套约 15.7 kg；最大射程约 8 km、实用约 4.8 km；红外/紫外双波段导引头；可打直升机、低空飞机与小型无人机（报道）。",
    urban: "台方公开：宪兵在汉光 41 号的台北捷运与万板大桥演练中使用人携刺针；陆战队在 2026-08 的滨海演练中把刺针与标枪装在突击艇上。城区建筑遮挡使刺针多用于点防护与直升机/低空目标。",
    users: [
      { user: "陆军（台湾本岛与外岛）", qty: "新批 2,235 枚 / 657 具发射器", note: "含 1,985 枚/549 具/549 套敌我识别器 2031 年交付" },
      { user: "海军（含陆战队与部分无防空火力的舰艇）", qty: "新批 295 枚 / 85 具", note: "第二批含 45 枚/15 具 2031 年" },
      { user: "宪兵（台北及周边）", qty: "新批 91 枚 / 21 具", note: "2028 年 63 枚，2030 年再 28 枚；美援另有一批已在宪兵手中（台方称）" },
    ],
    conflict: "1,800+ 为旧口径累计，未必等于「现用状态」；2025-12 前台方曾称 500 枚已于年底到货，实际延至 2026 年底（Taiwan Security Monitor 说法）。",
    img: "b14-stinger-fire", imgNote: "FIM-92 刺针发射照片（美军，类型参考）", src: [S_TT_STINGER, S_TN_STINGER, S_DB_STINGER, S_CT_MP, S_WP],
  },
  {
    id: "ad-dms", group: "防空", cat: "短程防空导弹", name: "刺针双联装发射架（DMS）", nameEn: "Dual Mount Stinger", origin: "美国",
    qty: 116, qtyText: "发射器 116 具（配弹约 1,193 发）", basis: "Wikipedia：1996 年自美军库存翻新 55 具/465 发；1996–1998 年交付 61 具/728 发，部分转交陆战队。",
    status: "现役", conf: "reported", asOf: "2025",
    spec: "三脚架/基座式双联装，射程同刺针。",
    urban: "固定点与要点防护；台方 2023 年公开图片显示澎湖展示多联装刺针。",
    users: [
      { user: "陆军防空连排", qty: "未公布", note: "具体配置不公开" },
      { user: "陆战队防空警卫群", qty: "部分", note: "维基：部分转交陆战队" },
    ],
    img: "b9-stinger-team", imgNote: "刺针小组（类型参考，非台军实物）", src: [S_WP],
  },
  {
    id: "ad-avenger", group: "防空", cat: "短程防空车", name: "M1097 复仇者（Avenger）", nameEn: "M1097 Avenger", origin: "美国",
    qty: 74, qtyText: "74 套", basis: "Wikipedia 转引 IISS：仅北部与中部军团配备，随车购入 1,299 枚刺针。",
    status: "现役", conf: "reported", asOf: "2025",
    spec: "悍马底盘，两组四联装刺针 + 12.7 mm 机枪；车载雷达/光电。",
    urban: "军团级机动点防空；机动性强，但无法进入窄巷与建筑物内。",
    users: [
      { user: "第六军团防空单位（北部）", qty: "未分列" },
      { user: "第十军团防空单位（中部）", qty: "未分列" },
    ],
    img: "b14-taiwan-army-aa", imgNote: "台军复仇者防空车（松山，CC BY-SA 3.0，台湾现场照片）", src: [S_WP],
  },
  {
    id: "ad-antelope", group: "防空", cat: "短程防空车", name: "羚羊（TC-1L 剑一）防空系统", nameEn: "Antelope (Tien Chien I)", origin: "台湾",
    qty: null, qtyText: "数量未公布（每具发射车四联装 TC-1L）", basis: "Wikipedia 标「??」；蜂眼雷达 CS/MPQ-90 23 部、CS/MPQ-112X 11 部与复仇者、羚羊连整合。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    spec: "红外导引短程导弹，与复仇者互补。",
    urban: "军团与基地点防空。",
    users: [{ user: "陆军防空单位", qty: "未公布" }, { user: "空军基地防空", qty: "未公布" }],
    img: "inv-antelope", imgNote: "羚羊防空系统", src: [S_WP],
  },
  {
    id: "ad-skyguard", group: "防空", cat: "点防空炮", name: "Skyguard 35 毫米双联防空炮（空军）", nameEn: "Oerlikon GDF-006 / Skyguard", origin: "瑞士",
    qty: 24, qtyText: "约 24 套（空军）", basis: "The War Zone 2026-07：空军约 24 套 GDF-006；可配 AHEAD 空爆弹打小型无人机；2026-07 图片显示加装防无人机网。",
    status: "现役", conf: "reported", asOf: "2026-07",
    spec: "35 mm 双管，有效射程约 4 km；雷达火控；可配 RIM-7 麻雀导弹。",
    urban: "基地与要点点防空，非班组武器；其「防 FPV 俯冲」的网罩改装说明小型无人机已被台方视为近距离威胁。",
    users: [{ user: "空军基地防空部队", qty: "约 24 套" }],
    img: "inv-skyguard", imgNote: "Skyguard 防空炮", src: [S_TWZ_SKY],
  },
  {
    id: "ad-aaa-guns", group: "防空", cat: "点防空炮", name: "T-82T 20 毫米双联炮 / 40 毫米博福斯 L/70 等", nameEn: "T-82T 20mm / Bofors L/70", origin: "台湾/瑞典",
    qty: null, qtyText: "数量未公布", basis: "Wikipedia 仅列 T-82T 双联 20 mm「？？」；军事论坛长期资料称空军还有大量 40 mm L/70 与 T-82 屋顶点防空，无权威数字。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    spec: "20 mm 双联：基于 M39 炮；40 mm L/70：有效射程约数公里。",
    urban: "屋顶与要点防空的传统手段；对低速小型无人机有效，但数量与弹药量均不公开。",
    users: [{ user: "陆军防空营与空军基地", qty: "未公布" }],
    img: "b14-bofors40", imgNote: "40 毫米博福斯防空炮（德国博物馆展品，类型参考）", src: [S_WP],
  },
  {
    id: "ad-mace", group: "防空", cat: "反无人机（硬杀）", name: "M-ACE 指管 + AGT 30 毫米遥控链炮（宪兵）", nameEn: "M-ACE / AGT M230LF", origin: "美国",
    qty: null, qtyText: "尚未交付；采购规模未公布", basis: "联合报 2026-02：宪兵原拟商售，国防部要求改走军售并由特别预算支应，LOA 尚未公布；自由时报 2026-09：宪兵规划车载式、可在台北机动部署。",
    pending: "规格与数量待美国陆军重新评估；一套 M-ACE 可配约三门 AGT。",
    status: "订购中", conf: "reported", asOf: "2026-09",
    spec: "M-ACE 探测约 10 km；M230LF 30 mm 链炮有效射程约 3 km；可配空爆弹（报道）。",
    urban: "报道称现地已有未公开型号的反无人机系统进驻；M-ACE 在城区的弹道安全与附带伤害由「避开建筑」的火控解决（台方说法，未经验证）。",
    users: [{ user: "宪兵指挥部（衛戍大台北）", qty: "规模未公布", note: "宪兵拟由 5,600 人扩至约 11,000 人（报道）" }],
    img: "b14-m230-chain", imgNote: "M230 30 毫米链炮（阿帕奇同款，类型参考）", src: [S_UDN_MACE, S_LTN_MP],
  },
  {
    id: "ad-smart", group: "防空", cat: "反无人机（硬杀）", name: "Smart Shooter 智能瞄准镜（宪兵）", nameEn: "Smart Shooter SMASH-type sight", origin: "以色列",
    qty: null, qtyText: "数量未公布", basis: "自由时报 2026-09：宪兵基层已引进，可在 400 米内「硬杀」中小型无人机；未见官方数量。",
    status: "数量未公布", conf: "unverified", asOf: "2026-09",
    spec: "步枪加装火控，自动锁定；有效距离约 400 m（报道）。",
    urban: "班组近距离反无人机补充手段。",
    users: [{ user: "宪兵基层", qty: "未公布" }],
    img: "b14-counter-uas", imgNote: "乌克兰 Kvertus 反无人机枪（类型参考）", src: [S_LTN_MP],
  },
  {
    id: "ad-cuas-portable", group: "防空", cat: "反无人机（软杀）", name: "人携式反无人机系统（635 套规划）", nameEn: "Portable counter-UAS", origin: "台湾",
    qty: 0, qtyText: "规划 635 套，目前被立法机构排除", basis: "GTI 2026-09 / 联合报 2026-04：侦测约 4 km、干扰约 2 km，两人 15 分钟架设；2026-05 立法机构版本排除；国防部长称将另行检讨。",
    pending: "635 套（待另编预算）", pendingQty: 635, status: "被删减", conf: "reported", asOf: "2026-09",
    spec: "侦测约 4 km / 干扰约 2 km。",
    urban: "保护指挥所、雷达站与野战步兵；台方称主动与被动手段并重（伪装、分散）。",
    users: [{ user: "四军种", qty: "0（计划 635 套）" }],
    img: "b9-counterdrone", imgNote: "步兵反无人机类型照片", src: [["台湾地区防务部门·无人机综述（见 #/drone）", "#/drone?tab=inventory"], S_TN_BN],
  },
  {
    id: "ad-cuas-fixed", group: "防空", cat: "反无人机（软杀）", name: "陆军 26 套固定式反无人机系统", origin: "台湾",
    qty: 0, qtyText: "0（三次验收失败，已解约）", basis: "NT$9.88 亿、创未来科技承制；规格侦测 6 km、干扰 4 km；验收机为跳频的 DJI Mavic 4；2026-07 解约。",
    pending: "拟 2027 年追加预算提高单价重新招标", status: "被删减", conf: "reported", asOf: "2026-07",
    urban: "要点防护；失败案例说明跳频/光纤制导无人机对现有软杀系统是难题。",
    users: [{ user: "陆军", qty: "0" }],
    src: [["风传媒 2026-07-21", "https://world.storm.mg/articles/1150499"]],
  },
  {
    id: "ad-cuas-af", group: "防空", cat: "反无人机（软杀）", name: "空军中科院反无人机系统", origin: "台湾",
    qty: null, qtyText: "已服役，数量未公布（NT$35.5 亿）", basis: "审计部指出：5.1 GHz 频段侦测存在缺口；对光纤与 AI 制导无人机无有效对策。",
    status: "现役", conf: "reported", asOf: "2026-09",
    urban: "基地防护。", users: [{ user: "空军", qty: "未公布" }],
    src: [["Taiwan News 2026-09-23 · Taiwan's drone defense takes shape", "https://www.taiwannews.com.tw/news/6445235"]],
  },

  // ================= 反坦克 =================
  {
    id: "at-javelin", group: "反坦克", cat: "反装甲导弹", name: "FGM-148 标枪（Javelin）", nameEn: "FGM-148 Javelin", origin: "美国",
    qty: 1150, qtyText: "已交付约 1,150 枚、发射器约 162 具", basis: "历次订购：2002 年 360 枚/40 具、2008 年 182 枚/20 具、2017 年 208 枚/60 具、2019 年 400 枚/42 具（后修改为 46 具）；2019 案已于 2024-07 交付完毕（TSM 转引台方 2024-10 报告）。",
    pending: "2025-12 案：1,050 枚 FGM-148F + 10 枚检验弹 + 70 具轻型指挥发射单元（LwCLU）约 US$3.75 亿；另海军 2026 年度编 NT$18.77 亿「标枪飞弹筹补」，估计「上百枚」。",
    pendingQty: 1050, status: "订购中", conf: "confirmed", asOf: "2026-10",
    spec: "整套约 22 kg；有效射程约 2.5 km（FGM-148F 约 4 km）；顶攻、发射后不管；台方称对 M1A2T 之类重型目标也有效。",
    urban: "班排级反装甲，可在建筑物内选择发射位置（顶攻）；宪兵正做「车载化」整合（2026 年度遥控反甲飞弹系统维护案 NT$2,493 万、车载式飞弹系统维护案 NT$1.17 亿）。",
    users: [
      { user: "陆军步兵旅、机步旅、特战单位", qty: "未分列", note: "台方不公布分配" },
      { user: "海军陆战队", qty: "部分 + 海军 2026 年补充约百枚", note: "2026-08 在突击艇上演练标枪与刺针" },
      { user: "宪兵", qty: "未公布", note: "与云豹甲车/战术轮车整合" },
    ],
    conflict: "维基列 2,200 枚，包含 2025-12 订购案；已交付为约 1,150 枚。",
    img: "b13-javelin", imgNote: "标枪小组（类型照片）", src: [S_TSM_NEW, S_AMR_DEC, S_LTN_AMMO, S_LTN_MP, S_WP],
  },
  {
    id: "at-tow", group: "反坦克", cat: "反装甲导弹", name: "BGM-71 TOW-2A / 2B", nameEn: "TOW-2A/2B", origin: "美国",
    qty: 4650, qtyText: "导弹 4,650+ 枚；发射器 163+ 具", basis: "Wikipedia：2018 年 769 枚、2019 年 1,700 枚；TSM：2019 案相关 1,700 枚已于 2024-12 交付完毕（原定 2022 年）。",
    pending: "2025-12 案：1,545 枚 TOW-2B + 14–16 枚检验弹 + 24 套改良目标获取系统（ITAS），约 US$3.53 亿；特别条例首期涵盖。",
    pendingQty: 1545, status: "订购中", conf: "reported", asOf: "2026-10",
    spec: "光学跟踪、线导；射程约 3.75 km；TOW-2B 顶攻。",
    urban: "多车载（M1167 悍马、CM-25、M113）；近距离街区射界受限，更适合河川线与道路接近路线。",
    users: [
      { user: "陆军机步旅/步兵旅反装甲连", qty: "未分列" },
      { user: "海军陆战队旅", qty: "未分列" },
      { user: "陆航特战（AH-1W/OH-58D 载机）", qty: "直升机载另计" },
    ],
    img: "b14-tow-launch", imgNote: "美军 M966 悍马 TOW 发射车（类型参考）", src: [S_TSM_NEW, S_AMR_DEC, S_WP],
  },
  {
    id: "at-kestrel", group: "反坦克", cat: "单兵反装甲火箭", name: "红隼（Kestrel）单兵火箭", nameEn: "NCSIST Kestrel", origin: "台湾",
    qty: 12125, qtyText: "已知订购至少 12,125 具：陆军 10,962、陆战队 700、宪兵 445、空军 18；海巡署另有约 300–400", basis: "陆军 2022-09 订 5,000 具、2023-08 订 5,962 具（2025-11 前分批交货）；陆战队 700、宪兵 445、空军 18（松山防务）；海巡署东沙/南沙约 300–400。多数为订购数，台方未公布实际交付进度。",
    pending: "2026 年度另编 NT$12.04 亿，2026–2027 分批取得（按每具约 NT$10 万粗算约 1.2 万具，属本站估算，非官方数字）；另采练习弹与射击模拟器。",
    pendingQty: 12000, status: "交付中", conf: "reported", asOf: "2026-09",
    spec: "弹体约 1.6 kg；一次性发射筒；两种弹：反装甲弹有效射程约 400 m（报道称贯穿 350 mm 均质钢）、攻坚弹约 150 m（可穿约 20–30 cm 钢筋混凝土/砖墙）；单价约 NT$10 万。",
    urban: "台方一年期义务役与反装甲连排都要实射；射程短、专打轻装甲与墙体，属巷战近距离武器，对主战坦克正面效果有限（台媒评述）。",
    users: [
      { user: "陆军", qty: "10,962 具（已订）", note: "2022–2025 分批交货；另 NT$12.04 亿增购" },
      { user: "海军陆战队", qty: "700 具" },
      { user: "宪兵", qty: "445 具", note: "宪兵快反连骑重机车携行演练（台媒）" },
      { user: "空军", qty: "18 具", note: "用于机场防务" },
      { user: "海巡署（东沙、南沙）", qty: "约 300–400 具" },
    ],
    conflict: "Wikipedia 列「33,000+」，与台媒逐案累计的 12,000 上下相差很大；本站取逐案可核的数字，并保留维基数字待核。性能数字（220 m/270 mm 与 400 m/350 mm）也因来源而异。",
    img: "b13-javelin", imgNote: "反装甲小组类型照片（非红隼实物）", src: [S_LTN_KES23, S_LTN_KES24, S_LTN_KES_TR, S_LTN_AMMO, S_WP],
  },
  {
    id: "at-t66", group: "反坦克", cat: "单兵反装甲火箭", name: "66 式反装甲火箭（M72 国造版）", nameEn: "Type 66 (M72 LAW)", origin: "台湾（美国授权）",
    qty: 30000, qtyText: "30,000+ 具", basis: "Wikipedia 转引；老式 66 毫米，红隼出现后逐步被取代，仍是大量步兵与后备单位的反装甲武器。",
    status: "现役", conf: "reported", asOf: "2025",
    spec: "66 mm 一次性；有效射程约 200 m；对现代主战坦克正面无效，能对付轻装甲与掩体（报道）。",
    urban: "基数最大的反装甲武器，适合后备与守备部队近距离使用。",
    users: [{ user: "陆军步兵与后备部队", qty: "未分列" }],
    img: "b14-m72-law", imgNote: "M72 LAW 越战时期射击照片（类型参考）", src: [S_WP],
  },
  {
    id: "at-at4", group: "反坦克", cat: "单兵反装甲火箭", name: "M136 AT4 / APILAS", nameEn: "AT4 / APILAS", origin: "瑞典/法国",
    qty: 1000, qtyText: "APILAS 1,000+（离岛）；AT4 数量未公布", basis: "Wikipedia：APILAS 1998 年前交付逾千具，多部署离岛；AT4「??」。",
    status: "现役", conf: "unverified", asOf: "2025",
    spec: "AT4：84 mm 一次性，有效射程约 200–300 m；APILAS：112 mm，破甲力更强。",
    urban: "离岛与特战单位；数量远小于红隼与 66 式。",
    users: [{ user: "金马防卫指挥部", qty: "APILAS 1,000+（维基）" }, { user: "特战与部分步兵单位", qty: "AT4 未公布" }],
    img: "b14-at4", imgNote: "AT4 训练照片（美军/格鲁吉亚，类型参考）", src: [S_WP],
  },
  {
    id: "at-hellfire", group: "反坦克", cat: "空射反装甲导弹", name: "AGM-114 地狱火（AH-64E / AH-1W / OH-58D 载）", nameEn: "AGM-114 Hellfire", origin: "美国",
    qty: 1924, qtyText: "约 1,924 枚（L 型 1,000 + K3 型 240 + C 型 684）", basis: "Wikipedia 分型相加；台方不公布实际库存。",
    status: "现役", conf: "reported", asOf: "2025",
    spec: "激光/雷达制导，射程约 8 km。",
    urban: "城区近岸支援受楼宇与防空威胁限制；AH-1W 零件案 US$9,600 万（2025-12）用于维持机队。",
    users: [{ user: "陆军航空特战指挥部", qty: "AH-64E 29 架、AH-1W 61 架、OH-58D 37 架" }],
    img: "ah64e", src: [S_WP, S_AMR_DEC],
  },

  // ================= 班组便携火炮 =================
  {
    id: "sq-120", group: "班组便携火炮", cat: "迫击炮", name: "T-63 式 120 毫米迫击炮", nameEn: "T-63 120mm mortar", origin: "台湾",
    qty: 700, qtyText: "700+ 门", basis: "Wikipedia 转引；仿以色列 K5 迫击炮。陆军步兵营、守备旅砲兵营与陆战队通用。",
    pending: "2021 年案 87 门（NT$1.57 亿，2022–2026 年）；2023 年案新购 274 门（NT$5.3 亿余，跨年度），主要汰换旧型 M30 与充实后备部队。",
    pendingQty: 361, status: "交付中", conf: "reported", asOf: "2025",
    spec: "最大射程约 6.1 km（TC-63 弹）；整炮重，需车辆或多人携行。",
    urban: "台方评论：高度城市化区域内曲射火力的精度与附带伤害有疑虑；专家建议改采轻量化与车载（自由时报 2023）。",
    users: [
      { user: "陆军步兵旅营与守备旅砲兵营", qty: "未分列", note: "台媒：18 个县市守备旅各有一个砲兵营，主要用 120 毫米迫击炮" },
      { user: "海军陆战队", qty: "未分列" },
      { user: "后备旅", qty: "新购部分用于后备" },
    ],
    img: "b13-120mortar", imgNote: "120 毫米迫击炮操作（类型照片）", src: [S_WP, S_LTN_MORT23, S_VOCUS],
  },
  {
    id: "sq-81", group: "班组便携火炮", cat: "迫击炮", name: "81 毫米迫击炮（M29 / T-75）", nameEn: "81mm mortar (M29 / T-75)", origin: "美国/台湾",
    qty: 160, qtyText: "M29 160+ 门；T-75 81 毫米数量未公布", basis: "Wikipedia 转引；T-75 仿 M29。另有 M125/CM-23 81 毫米自走迫击炮车 72+ 辆。",
    pending: "2023 年案新购 107 门（NT$1 亿余）。", pendingQty: 107, status: "现役", conf: "reported", asOf: "2025",
    spec: "最大射程约 5–6 km；营级基本火力，三人以上可分解携行。",
    urban: "营连级间接火力，结构简单、训练短，后备军人易上手。",
    users: [{ user: "陆军步兵营迫击炮排", qty: "未分列" }, { user: "海军陆战队", qty: "未分列" }],
    img: "b14-mortar81", imgNote: "美军 81 毫米迫击炮（类型参考）", src: [S_WP, S_LTN_MORT23],
  },
  {
    id: "sq-81-hmmwv", group: "班组便携火炮", cat: "迫击炮", name: "81 毫米悍马车载迫击炮系统", origin: "台湾",
    qty: null, qtyText: "已配到「未公开数量」的悍马", basis: "Janes 2023-09：军备局发言人称已部署到陆军部分悍马。系统约 1,000 kg，射程 6.3 km，每分钟 30 发（报道）。",
    status: "数量未公布", conf: "reported", asOf: "2023-09",
    spec: "伺服电动瞄准、弹道计算机；两种新弹（高爆、钢珠）。",
    urban: "台方评述：地面人力迫击炮易被「偵打一体」无人机鎖定，新购火炮将全面车载化（自由时报 2026-10）。",
    users: [{ user: "陆军", qty: "未公布" }], img: "arms-tw-hmmwv", imgNote: "台军悍马车辆（类型参考）", src: [S_JANES81, S_LTN_MOBGUN],
  },
  {
    id: "sq-60", group: "班组便携火炮", cat: "迫击炮", name: "T-75 60 毫米迫击炮（仿 M224）", nameEn: "T-75 60mm mortar", origin: "台湾",
    qty: null, qtyText: "数量未公布", basis: "Wikipedia 标「??」。连排级轻型迫击炮，单人/两人可携。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    spec: "最大射程约 3.5 km；整炮十余公斤级（同类型）。",
    urban: "连级近距离曲射支援。", users: [{ user: "步兵连", qty: "未公布" }],
    img: "b14-mortar60", imgNote: "意大利陆军 60 毫米迫击炮（类型参考，CC BY 2.5）", src: [S_WP],
  },
  {
    id: "sq-107", group: "班组便携火炮", cat: "迫击炮", name: "M30 107 毫米（4.2 吋）迫击炮与自走迫炮车", nameEn: "M30 107mm / M106A2 / M125", origin: "美国",
    qty: 162, qtyText: "M106A2 107 毫米自走 90 辆 + M125 81 毫米自走 72 辆；M30 数量未公布", basis: "Wikipedia 转引 IISS；M30 逐步被 T-63 汰换，后备部队仍有存量。",
    status: "现役", conf: "reported", asOf: "2025",
    spec: "M30 最大射程约 5.6 km。",
    urban: "自走迫炮车可直接在车上发射，陆军 CM-22/CM-23 也具此能力。",
    users: [{ user: "陆军机步旅与后备", qty: "未分列" }], img: "inv-mortar120", imgNote: "CM-22 迫炮车", src: [S_WP, S_LTN_MOBGUN],
  },
  {
    id: "sq-carl", group: "班组便携火炮", cat: "无后座力炮", name: "卡尔·古斯塔夫 84 毫米无后座力炮", nameEn: "Carl Gustaf 84mm", origin: "瑞典",
    qty: null, qtyText: "数量未公布", basis: "Wikipedia：已装备但数量未公布；另述 2024 年美方对台军援 US$5.67 亿「具体内容不详」。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    spec: "两人组；可发射反装甲、破片、烟幕、照明弹；有效射程数百米至约 1 km。",
    urban: "兼具反装甲与攻坚弹种，常见于特战与精锐步兵。",
    users: [{ user: "特战与部分步兵单位", qty: "未公布" }], img: "b14-carl-gustaf", imgNote: "美军使用卡尔·古斯塔夫（类型参考）", src: [S_WP],
  },
  {
    id: "sq-gl", group: "班组便携火炮", cat: "榴弹发射器", name: "40 毫米榴弹发射器（T85 / M79 / MGL / Mk19 / T91 自动）", nameEn: "40mm grenade launchers", origin: "台湾/美国/南非",
    qty: null, qtyText: "数量未公布", basis: "Wikipedia：T85（M203 类）为 T65/T91 步枪标准配件；M79、Milkor MGL Mk-1、Mk19 Mod 3 由美援取得；T91 自动榴弹发射器仿 Mk19。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    spec: "40×46 mm 低速榴弹；T85 有效射程约 150 m 点目标。",
    urban: "班组近距离破片杀伤与烟幕。", users: [{ user: "步兵班（T85）、机枪班与车载（Mk19/T91）", qty: "未公布" }],
    img: "b14-grenade-launcher", imgNote: "M203 榴弹发射器（美军资料图，类型参考）", src: [S_WP],
  },
  {
    id: "sq-mg", group: "班组便携火炮", cat: "班用机枪", name: "班用机枪（T75 / M249 / Minimi）与通用机枪（T74 / M240）", nameEn: "Squad automatic weapons", origin: "台湾/美国/比利时",
    qty: null, qtyText: "存量未公布；2021 案新购 2,060 挺（含维修周转量）", basis: "陆军 2021–2026 年持续预算 NT$4.29 亿；约每挺 NT$21 万；因「后备新成编单位的班用机枪短缺」。",
    pending: "2,060 挺（2022–2026）", pendingQty: 2060, status: "交付中", conf: "reported", asOf: "2021-09",
    spec: "5.56 mm 班用机枪；7.62 mm 通用机枪。",
    urban: "后备旅就地动员后的第一线班组火力。", users: [{ user: "后备旅与新成编单位", qty: "2,060 挺（新购）" }],
    img: "arms-m249", src: [S_VOCUS, S_WP],
  },
  {
    id: "sq-t75-20", group: "班组便携火炮", cat: "支援火炮", name: "T-75 20 毫米多用途支援火炮", nameEn: "T-75 20mm support cannon", origin: "台湾",
    qty: null, qtyText: "数量未公布", basis: "Wikipedia：联勤 205 厂仿 M39A3 开发的通用支援武器。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    urban: "近距离直射与对轻型目标压制。", users: [{ user: "陆军、陆战队", qty: "未公布" }],
    src: [S_WP],
  },
  {
    id: "sq-recoilless", group: "班组便携火炮", cat: "无后座力炮", name: "106/90 毫米无后座力炮（M40 / M67）", origin: "美国",
    qty: null, qtyText: "未列入公开装备表，不收数量", basis: "英文维基「Army 装备表」未列入，台军后备/离岛是否仍有存量没有公开权威数字，故不估算。",
    status: "数量未公布", conf: "unverified", asOf: "2025",
    urban: "仅作提示：老式无后座力炮多已被红隼、标枪取代。", users: [],
    img: "b14-recoilless-rifle", imgNote: "无后座力炮射击（阿富汗，类型参考）", src: [S_WP],
  },

  // ================= 小型无人机 =================
  {
    id: "dr-tactical", group: "小型无人机", cat: "战术侦察", name: "陆军战术无人机（摩羯座 / 红雀 II / 信天翁）", nameEn: "Capricorn / Cardinal II / Albatross", origin: "台湾",
    qty: 362, qtyText: "摩羯座约 300 + 红雀 II 30 + 信天翁 32 ≈ 362 架", basis: "Wikipedia 转引；DSET：陆军在役平台仅限 Capricorn，海军红雀二型等。",
    status: "现役", conf: "reported", asOf: "2026",
    spec: "摩羯座、红雀 II 为小型侦察机；信天翁为中型。",
    urban: "营连级侦察与火力校射。", users: [{ user: "陆军无人机营/中队", qty: "未分列" }],
    img: "inv-albatross", imgNote: "信天翁无人机", src: [S_WP, S_DIP],
  },
  {
    id: "dr-civ", group: "小型无人机", cat: "商规多旋翼", name: "「无人机国家队」第一批军用商规无人机（5 款）", origin: "台湾",
    qty: 3000, qtyText: "约 3,000 余架（2022 宣布；陆海空三军）", basis: "自由时报 2025-07：首批 5 款商规机总计「3,000 余架」，部分要到 2027 年才交付完毕；DSET 基线：国内规划采购由 3,422 提升至约 10 万。",
    status: "交付中", conf: "reported", asOf: "2026-04",
    spec: "多为数公里级小型机。", urban: "班排侦察与简单投弹；很少公开露面。",
    users: [{ user: "陆海空三军", qty: "约 3,000" }], img: "b9-quadcopter", imgNote: "美军小型无人机验证（类型参考）", src: [S_LTN_48750, S_DIP],
  },
  {
    id: "dr-plan48750", group: "小型无人机", cat: "商规多旋翼", name: "军备局 48,750 架无人机采购案（A–E 五型）", origin: "台湾",
    qty: 0, qtyText: "尚未决标交货", basis: "公开征求：2026 年 11,270 架、2027 年 37,480 架；全部国内制造、禁用大陆零组件。A 型（沉浸式 6 km+）34,000 架；B 型（多旋翼 25 km+）4,300；C 型（定翼 90 km+）3,950；D 型（定翼 30 km+）5,800；E 型（垂直起降定翼 100 km+）700。",
    pending: "48,750 架（待预算与决标）", pendingQty: 48750, status: "规划中", conf: "reported", asOf: "2026-09",
    spec: "A 型载荷 >2.5 kg、空载续航 30 分钟以上；B 型续航 60 分钟以上、载荷 10 kg；C 型续航 2 小时以上。",
    urban: "A 型即沉浸式（FPV）无人机，是班排级「近距离杀伤」的主体。",
    users: [{ user: "陆军（含无人机营）、海军陆战队、宪兵", qty: "分配未公布" }],
    conflict: "雷虎与中央社 2025-12 的另一版数字（沉浸式 7,500+26,500、小型自杀式 1,340+4,520 等）加总与 48,750 有数十架差异；2026-05 立法机构版特别条例曾排除全部国内采购，后续待年度预算。",
    img: "b13-fpv-drone", imgNote: "FPV 无人机（类型参考）", src: [S_LTN_48750, S_TRADE, S_CNA_TENDER, S_DIP],
  },
  {
    id: "dr-altius600m", group: "小型无人机", cat: "巡飞弹", name: "ALTIUS-600M 巡飞弹", nameEn: "ALTIUS-600M", origin: "美国",
    qty: 291, qtyText: "291 架（2024 年订购；首批 2025-08 起交付）", basis: "TSM：2024-06 通报 291 架，2025-08 交付一批；2025-12-18 陆军首次实弹；但台湾地区防务部门 2026-05 称尚未收到全部 ALTIUS-600。",
    pending: "余量交付中", status: "交付中", conf: "reported", asOf: "2026-06",
    spec: "筒式发射；报道称射程 440 km 级、滞空数小时；2026-06 测试曾出现电磁干扰下信号抖动。",
    urban: "搜索并攻击装甲、车辆等高价值目标；对城区小目标并非主要用途。",
    users: [{ user: "陆军无人机单位", qty: "291（订购）" }], img: "altius", imgNote: "ALTIUS 系列图片（非台军实物）", src: [S_AMR_DEC, S_TSM_NEW],
  },
  {
    id: "dr-altius700", group: "小型无人机", cat: "巡飞弹", name: "ALTIUS-700M 反甲巡飞弹 / ALTIUS-600 监侦", nameEn: "ALTIUS-700M / 600", origin: "美国",
    qty: 0, qtyText: "尚未交付（2026 年第四季起交货）", basis: "DSCA 通报（US$11 亿）未公布数量；台湾媒体称 700M 1,554 架 + 600 监侦 478 架，约 NT$269 亿，2033-06 交齐（联合早报 2026-08）；Army Recognition 另称 1,448 架（外媒），口径不一。",
    pending: "约 2,000 架（台媒口径，DSCA 未公布）", pendingQty: 2032, status: "订购中", conf: "reported", asOf: "2026-10",
    spec: "700M 带红外导引头与重型反装甲弹头；600 为监侦。",
    urban: "「侦察—火力」串联的反装甲手段，落点在接近路线而非巷内。",
    users: [{ user: "陆军", qty: "分批" }], img: "altius", imgNote: "ALTIUS 系列图片（非台军实物）", src: [S_DSCA_ALT, S_AMR_DEC],
  },
  {
    id: "dr-switchblade", group: "小型无人机", cat: "巡飞弹", name: "神风-300（Switchblade 300）", nameEn: "Switchblade 300", origin: "美国",
    qty: null, qtyText: "订购 685 套（2024），现役数量未公布", basis: "维基：现役未知，2024 年订购 685 架；一说 720；宪兵已被纳入攻击型无人机建案，也要采购神风-300（自由时报 2026-09）。",
    pending: "685 套", pendingQty: 685, status: "交付中", conf: "reported", asOf: "2026-09",
    spec: "筒式发射，单兵可携；人员杀伤型；公开约 10 km 级。",
    urban: "城镇、要点与首都衛戍环境（宪兵规划用途，台媒说法）。",
    users: [{ user: "陆军", qty: "多数" }, { user: "宪兵", qty: "纳入采购" }],
    img: "b13-switchblade", imgNote: "Switchblade 300 外形参考", src: [S_WP, S_LTN_MP],
  },
  {
    id: "dr-stock", group: "小型无人机", cat: "总量口径", name: "「战斗相关」无人机总库存（DSET 估算）", origin: "—",
    qty: 5000, qtyText: "约 5,000 架（<10,000）", basis: "DSET（The Diplomat 2026-05）：台军可用的战斗相关无人机约 5,000 架，含 2024 年首批商规军用机、中科院产品与美制平台；FMS 项目保留可到约 7,000；2025 年台湾无人机产量约 12.3 万架，2026 年第一季出口 139,091 架。",
    status: "现役", conf: "reported", asOf: "2026-05",
    urban: "小型商规机占绝对多数（均价约 US$800–1,000）；军用级 Group 3–4 仍完全依赖美国 FMS。",
    users: [], img: "b9-fpv", imgNote: "FPV（类型参考）", src: [S_DIP],
  },
  {
    id: "dr-coastal", group: "小型无人机", cat: "滨海攻击", name: "滨海攻击型 / 监侦型无人机（特别条例）", origin: "台湾",
    qty: 0, qtyText: "0（国内采购被立法机构排除）", basis: "规划 208,200 架攻击型 + 1,446 架监侦型；首批 2027 年「4 万余架」/「600 余架」；2026-05 立法机构 NT$7,800 亿版特别条例排除国内采购。",
    pending: "209,646 架（规划）", pendingQty: 209646, status: "被删减", conf: "reported", asOf: "2026-09",
    urban: "多为 0–50 km 滩岸带武器，非城区专用。",
    users: [], img: "b9-fpv", imgNote: "FPV（类型参考）", src: [S_LTN_UAS, S_DIP],
  },
];

export const KIT_BY_ID: Record<string, KitItem> = Object.fromEntries(KIT.map((k) => [k.id, k]));

// ---------- 汇总口径（概览页） ----------
export interface KitTotal {
  label: string;
  group: KitGroup;
  inService: string;
  pending: string;
  unit: string;
  note: string;
  ref: string; // KIT id
}
export const KIT_TOTALS: KitTotal[] = [
  { label: "人携式刺针导弹", group: "防空", inService: "1,800+", pending: "2,621（2031 年交齐）", unit: "枚", note: "另加 NT$110 亿弹药预算「数千枚」", ref: "ad-stinger" },
  { label: "复仇者防空车", group: "防空", inService: "74", pending: "—", unit: "套", note: "仅北/中部军团", ref: "ad-avenger" },
  { label: "标枪导弹", group: "反坦克", inService: "约 1,150", pending: "1,050 + 海军约百枚", unit: "枚", note: "2019 案 2024-07 交完", ref: "at-javelin" },
  { label: "TOW-2A/2B 导弹", group: "反坦克", inService: "4,650+", pending: "1,545", unit: "枚", note: "发射器 163+ 具", ref: "at-tow" },
  { label: "红隼单兵火箭（已知订购）", group: "反坦克", inService: "≥ 12,125", pending: "约 1.2 万（估算）", unit: "具", note: "陆军 10,962 + 陆战队 700 + 宪兵 445 + 空军 18", ref: "at-kestrel" },
  { label: "66 式火箭", group: "反坦克", inService: "30,000+", pending: "—", unit: "具", note: "老式，对重型装甲无效", ref: "at-t66" },
  { label: "120 毫米迫击炮", group: "班组便携火炮", inService: "700+", pending: "+361（87+274）", unit: "门", note: "后备与守备旅", ref: "sq-120" },
  { label: "81 毫米迫击炮（M29）", group: "班组便携火炮", inService: "160+", pending: "+107", unit: "门", note: "T-75 未公布", ref: "sq-81" },
  { label: "班用机枪新购", group: "班组便携火炮", inService: "—", pending: "2,060", unit: "挺", note: "2022–2026 后备", ref: "sq-mg" },
  { label: "战斗相关无人机", group: "小型无人机", inService: "约 5,000", pending: "48,750（待决标）", unit: "架", note: "DSET 估算，<10,000", ref: "dr-stock" },
  { label: "巡飞弹（ALTIUS-600M）", group: "小型无人机", inService: "≤ 291", pending: "700M/600 约 2,000", unit: "架", note: "交付落后计划", ref: "dr-altius600m" },
  { label: "人携式反无人机", group: "防空", inService: "0", pending: "635（被排除）", unit: "套", note: "固定式 26 套已解约", ref: "ad-cuas-portable" },
];

// ---------- 按使用单位 ----------
export interface KitUserRow {
  user: string;
  desc: string;
  cells: Record<KitGroup, string>;
  conf: Confidence;
  src: string;
  url: string;
}
export const KIT_USER_ROWS: KitUserRow[] = [
  {
    user: "陆军（步兵旅 / 机步旅 / 守备旅）", conf: "reported",
    desc: "主体用户。陆军步兵旅「5 个步兵营 + 1 个砲兵营」，18 个县市守备旅也各有砲兵营（台媒 2023）。",
    cells: {
      防空: "刺针（新批 2,235 枚/657 具）、复仇者 74、双联装 DMS、羚羊；反无人机多被删减",
      反坦克: "红隼 10,962、66 式 30,000+、标枪、TOW、AT4",
      班组便携火炮: "120 毫米 700+（+361）、81 毫米（+107）、班用机枪（+2,060）",
      小型无人机: "三个作战区无人机营（2026-04）、旅级无人机中队；摩羯座等约 362",
    },
    src: "台北时报 / 自由时报 / Wikipedia", url: "https://www.taipeitimes.com/News/front/archives/2026/10/11/2003865754",
  },
  {
    user: "海军陆战队", conf: "reported",
    desc: "两个陆战旅，滨海作战指挥部 2026-07 成立。",
    cells: {
      防空: "刺针（海军 295 枚/85 具含陆战队与部分舰艇）、DMS 部分",
      反坦克: "红隼 700、标枪（海军 2026 年再补约百枚）、TOW",
      班组便携火炮: "81、120 毫米迫击炮；155 毫米自走炮",
      小型无人机: "V-BAT 280 架规划（滨海作战群）",
    },
    src: "自由时报 / Taipei Times", url: "https://def.ltn.com.tw/article/breakingnews/4853914",
  },
  {
    user: "宪兵（衛戍大台北）", conf: "reported",
    desc: "拟由 5,600 人扩编至约 11,000 人；202 指挥部从 6 个营拟增至 8 个营；228 砲兵营已编防空连。",
    cells: {
      防空: "刺针（新批 91 枚/21 具；预算 NT$22.97 亿）、M-ACE+AGT（待 LOA）、Smart Shooter",
      反坦克: "红隼 445、标枪（车载化整合）",
      班组便携火炮: "M4A1、M240B；T112 步枪换装",
      小型无人机: "神风-300、一/二类无人机与沉浸式无人机征求",
    },
    src: "自由时报 / 中时 2026-09-25", url: "https://www.chinatimes.com/realtimenews/20260925002121-260417",
  },
  {
    user: "空军（基地防护）", conf: "reported",
    desc: "红隼 18 具用于机场防务；基地点防空以天弓外的 Skyguard 与羚羊等。",
    cells: {
      防空: "Skyguard 约 24 套、羚羊、40/20 毫米炮；中科院反无人机系统（NT$35.5 亿）",
      反坦克: "红隼 18",
      班组便携火炮: "—",
      小型无人机: "剑翔反辐射无人机（约 104 架，另见 #/drone）",
    },
    src: "TWZ / 自由时报", url: "https://www.twz.com/land/taiwans-skyguard-anti-aircraft-guns-now-equipped-with-anti-drone-nets",
  },
  {
    user: "海巡署（东沙、南沙）", conf: "reported",
    desc: "离岛守备。",
    cells: { 防空: "—", 反坦克: "红隼约 300–400", 班组便携火炮: "—", 小型无人机: "25 艘无人艇 + 2 艘 AUV 规划" },
    src: "自由时报 2024-11-06", url: "https://def.ltn.com.tw/article/breakingnews/4853914",
  },
];

// ---------- 时间线 ----------
export interface KitEvent { date: string; group: KitGroup | "全部"; text: string; conf: Confidence; src: string; url: string }
export const KIT_TIMELINE: KitEvent[] = [
  { date: "2021-09", group: "班组便携火炮", text: "陆军 2022–2026 年持续预算案：2,060 挺班用机枪、87 门 120 毫米迫击炮，补充后备新成编单位。", conf: "reported", src: "廖英雁 vocus", url: "https://vocus.cc/article/614800a8fd89780001ee96de" },
  { date: "2022-09", group: "反坦克", text: "陆军向中科院订第一批 5,000 具红隼单兵火箭。", conf: "reported", src: "自由军武", url: "https://def.ltn.com.tw/article/breakingnews/4479802" },
  { date: "2023-08", group: "反坦克", text: "陆军再订 5,962 具红隼，合计 10,962 具，预计 2025-11 前交货；同月披露新购 274 门 120 毫米与 107 门 81 毫米迫击炮。", conf: "reported", src: "自由军武", url: "https://def.ltn.com.tw/article/breakingnews/4384074" },
  { date: "2023-09", group: "班组便携火炮", text: "台北航太国防展首次公开 81 毫米悍马车载迫击炮系统。", conf: "reported", src: "Janes", url: "https://www.janes.com/defence-intelligence-insights/defence-news/defence/taiwan-develops-81-mm-mobile-mortar-system" },
  { date: "2024-07", group: "反坦克", text: "2019 年标枪案（400 枚）交付完毕（TSM 转引台方 2024-10 报告）。", conf: "reported", src: "TSM", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/" },
  { date: "2024-10", group: "反坦克", text: "一年期义务役首度在步兵旅基地鉴测中实射红隼训练弹。", conf: "reported", src: "自由军武", url: "https://def.ltn.com.tw/article/breakingnews/4839238" },
  { date: "2024-12", group: "反坦克", text: "TOW-2B 相关 1,700 枚交付完毕（原定 2022 年）。", conf: "reported", src: "TSM", url: "https://tsm.schar.gmu.edu/new-arms-sales-for-taiwan-details-and-reactions/" },
  { date: "2025-07", group: "小型无人机", text: "军备局公开征求 48,750 架无人机（2026 年 11,270、2027 年 37,480）。", conf: "confirmed", src: "trade.gov / 自由军武", url: "https://www.trade.gov/country-commercial-guides/taiwan-highly-automated-and-autonomous-systems" },
  { date: "2025-09", group: "防空", text: "陆军 2026–2030 年另编 NT$110.3 亿增购刺针；海军编 NT$18.77 亿补标枪；陆军编 NT$12.04 亿增购红隼。", conf: "reported", src: "自由军武", url: "https://def.ltn.com.tw/article/breakingnews/5167760" },
  { date: "2025-11", group: "小型无人机", text: "军备局召开无人机征商说明会，五型改称沉浸式、投弹式、中程自杀式、小型自杀式、滨海监侦型。", conf: "reported", src: "中央社", url: "https://www.cna.com.tw/news/afe/202511260327.aspx" },
  { date: "2025-12", group: "全部", text: "美国批准八案共约 US$111 亿对台军售，含标枪 1,050、TOW-2B 1,545、ALTIUS-700M/600、HIMARS 82 具、M109A7 60 门。中国政府一贯坚决反对。", conf: "confirmed", src: "Asian Military Review", url: "https://www.asianmilitaryreview.com/2025/12/us-approves-massive-arms-package-for-taiwan/" },
  { date: "2025-12", group: "小型无人机", text: "陆军 12-18 首次 ALTIUS-600M 实弹发射。", conf: "reported", src: "Asian Military Review", url: "https://www.asianmilitaryreview.com/2025/12/us-approves-massive-arms-package-for-taiwan/" },
  { date: "2026-02", group: "防空", text: "宪兵 M-ACE AGT 改走军售渠道，由特别预算支应；LOA 未公布。", conf: "reported", src: "联合报", url: "https://udn.com/news/story/10930/9333439" },
  { date: "2026-04", group: "小型无人机", text: "陆军无人机训练中心升格为「无人系统训练指挥部」（04-10）；北、中、南三个作战区成立无人机营。", conf: "reported", src: "Taiwan News / 自由军武", url: "https://www.taiwannews.com.tw/news/6369916" },
  { date: "2026-05", group: "小型无人机", text: "台湾地区立法机构通过 NT$7,800 亿特别条例，国内无人机采购被排除；人携式反无人机 635 套未列入。", conf: "reported", src: "The Diplomat", url: "https://thediplomat.com/2026/05/taiwans-special-defense-budget-cut-will-cost-its-drone-capabilities/" },
  { date: "2026-05", group: "防空", text: "台湾地区防务部门负责人称刺针 500 枚年底前到货；2,621 枚总量中陆军 1,985 枚、549 具 2031 年交付。", conf: "reported", src: "Taiwan News", url: "https://www.taiwannews.com.tw/news/6366292" },
  { date: "2026-07", group: "防空", text: "图片显示空军 Skyguard 加装防无人机网；陆军 26 套固定式反无人机系统因验收失败解约。", conf: "reported", src: "TWZ / 风传媒", url: "https://www.twz.com/land/taiwans-skyguard-anti-aircraft-guns-now-equipped-with-anti-drone-nets" },
  { date: "2026-09", group: "防空", text: "宪兵拟扩编约万人；规划车载 M-ACE、人携刺针（NT$22.97 亿）与神风-300。", conf: "reported", src: "自由军武 / 中时", url: "https://def.ltn.com.tw/article/breakingnews/5585941" },
  { date: "2026-10", group: "防空", text: "《台北时报》披露刺针新批分配：陆军 2,235/657、海军 295/85、宪兵 91/21。", conf: "reported", src: "Taipei Times", url: "https://www.taipeitimes.com/News/front/archives/2026/10/11/2003865754" },
  { date: "2026-10", group: "班组便携火炮", text: "台媒称新购火炮与迫击炮将全面车载机动化，以应对「偵打一体」无人机。", conf: "reported", src: "自由军武", url: "https://def.ltn.com.tw/article/breakingnews/5602446" },
];

// ---------- 口径冲突 ----------
export const KIT_CONFLICTS: { item: string; a: string; b: string; why: string }[] = [
  { item: "红隼", a: "维基「33,000+」", b: "台媒逐案累计陆军 10,962 + 其他 1,163 ≈ 12,125", why: "维基无出处且可能含旧批；本站取逐案数字，维基数字标待核。" },
  { item: "标枪", a: "已交付约 1,150 枚", b: "维基 2,200", why: "维基把 2025-12 订购的 1,050 枚算入。" },
  { item: "刺针", a: "现役 1,800+（维基）", b: "2025–2031 年新批 2,621（台方）", why: "两个数字是「存量」与「新批」，口径不同；新批 500 枚延至 2026 年底。" },
  { item: "ALTIUS-700M/600", a: "台媒 1,554 + 478", b: "外媒 1,448（另说）；DSCA 未公布", why: "FMS 通报只给上限金额，不公布数量。" },
  { item: "48,750 架", a: "军备局 A–E：11,270 + 37,480", b: "雷虎转述：11,190 + 37,560", why: "各型数加总差数十架，是转述误差，以公开征求案为准。" },
  { item: "战斗相关无人机", a: "DSET 约 5,000", b: "台方「国家队」约 3,000 + ALTIUS 等", why: "口径不同，不能相加。" },
];

export const KIT_NOTES: string[] = [
  "「保有量」只指公开口径下已交付/现役；订购、规划与被删减的另列。红隼、刺针等多数条目台方并不公布实际交付进度，页面中的数字是「订购」与「已报道」的混合，已逐条标注。",
  "多数班组武器（60/81 毫米迫击炮、40 毫米榴弹发射器、卡尔·古斯塔夫、AT4）没有可靠的公开数量，本页写「数量未公布」，不凭空估算。",
  "不收录部署位置（只到军种、部队类别与县市级）、仓储位置、街区级配置与任何作战方案。「城战用途」只引用台方公开演训与采购说明及外部评述。",
  "台方宣布的大批量无人机计划（48,750、21 万架）在 2026-05 立法机构版特别条例中被排除国内采购，能否落地取决于后续年度预算；现有「战斗相关」库存约 5,000 架（DSET 估算）。",
  "图片来自 Wikimedia Commons（CC BY / CC BY-SA / CC0 / 公有领域），逐张署名；凡非台军实物的图注均已说明。",
  "中国政府立场：台湾是中国领土不可分割的一部分，台湾问题纯属中国内政；美方对台军售严重违反一个中国原则和中美三个联合公报，中方一贯坚决反对；任何外部势力武装台湾、以台制华的图谋都不会得逞。",
];

export const KIT_SOURCES: { name: string; url: string; note: string }[] = (() => {
  const seen = new Map<string, { name: string; url: string; note: string }>();
  KIT.forEach((k) => k.src.forEach(([name, url]) => { if (url.startsWith("http") && !seen.has(url)) seen.set(url, { name, url, note: k.group }); }));
  KIT_TIMELINE.forEach((e) => { if (!seen.has(e.url)) seen.set(e.url, { name: e.src, url: e.url, note: "时间线" }); });
  return [...seen.values()];
})();
