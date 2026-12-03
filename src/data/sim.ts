// ============ 地图动画推演（公开资料示意） ============
// 说明：以下动画依据台方公开的汉光演习想定、美日公开法案/文件与智库公开研究绘制，
// 单位位置为基地或责任区近似，仅作理解之用，不是任何一方的实际部署或作战计划。
export type LL = [number, number]; // [纬度, 经度]
export type Side = "TW" | "US" | "JP" | "NEU" | "RISK";
export type TokenKind = "unit" | "air" | "ship" | "missile" | "base" | "city" | "beach" | "port" | "swarm" | "edge";

export interface SimToken {
  id: string;
  label: string;
  sub?: string;
  side: Side;
  kind: TokenKind;
  at: (LL | null)[]; // 每一步的位置，null 表示该步不显示
  oob?: string; // 对应番号库 id
}
export interface SimRoute {
  id: string;
  label?: string;
  side: Side;
  pts: LL[];
  steps: number[];
  packet?: "air" | "ship" | "missile";
  dashed?: boolean;
  bend?: number; // 弧度
}
export interface SimRing {
  id: string;
  label: string;
  center: LL;
  km: number;
  steps: number[];
  side: Side;
}
export interface SimStep {
  title: string;
  text: string;
  mainland?: string; // 大陆方面的相关立场/看法
  view: "wide" | "taiwan" | "ryukyu";
  refs?: { label: string; url: string }[];
}
export interface SimScene {
  id: string;
  title: string;
  blurb: string;
  steps: SimStep[];
  tokens: SimToken[];
  routes: SimRoute[];
  rings: SimRing[];
}

const HK42 = { label: "台方汉光 42 号记者会（ETtoday/雅虎 2026-07-28）", url: "https://tw.news.yahoo.com/%E6%BC%A2%E5%85%8942%E8%99%9F%E6%BC%94%E7%BF%928-5%E7%99%BB%E5%A0%B4-%E5%9C%8B%E9%98%B2%E9%83%A8-2%E6%97%85%E7%B4%9A%E5%96%AE%E4%BD%8D-%E5%85%A8%E6%97%85%E5%8B%95%E5%93%A1-035600640.html" };
const HK42B = { label: "苹果新闻网 2026-08-05", url: "https://news.nextapple.com/politics/20260805/F9DC2116CEBB1628F10C20125AE96FAE" };
const LTN = { label: "自由军武频道 2026-08-08", url: "https://def.ltn.com.tw/article/breakingnews/5532703" };
const UDN = { label: "经济日报 2026-08-06", url: "https://money.udn.com/money/story/7307/9674779" };
const CRS = { label: "美国国会研究处 IF12481（2026-06）", url: "https://www.congress.gov/crs_external_products/IF/HTML/IF12481.html" };
const TSM = { label: "TSM：FY26 NDAA 对台湾意味着什么", url: "https://tsm.schar.gmu.edu/what-does-the-fy26-ndaa-mean-for-taiwan/" };
const CSIS = { label: "CSIS《下一场战争的第一战》", url: "https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf" };
const WIRED = { label: "WIRED 2024-08：五角大楼「无人地狱」", url: "https://www.wired.com/story/china-taiwan-pentagon-drone-hellscape/" };
const JPSSM = { label: "日文维基：地对舰导弹连队", url: "https://ja.wikipedia.org/wiki/地対艦ミサイル連隊" };
const YAEYAMA = { label: "八重山日报 2026-11-26", url: "https://www.yaeyama-nippo.co.jp/article/36652" };
const NIPPON = { label: "时事通信 / nippon.com 2026-09-19", url: "https://www.nippon.com/ja/news/yjj2026091900315/" };

// 常用位置
const TAIPEI: LL = [25.04, 121.56];
const KAOH: LL = [22.62, 120.28];
const HUALIEN_AB: LL = [24.02, 121.62];
const CHIHHANG: LL = [22.77, 121.1];
const SUAO: LL = [24.59, 121.87];
const KADENA: LL = [26.36, 127.77];
const BASCO: LL = [20.45, 121.97];

// ---------------------------------------------------------------- 场景 A：台方公布的防御构想
const SCENE_A: SimScene = {
  id: "defense",
  title: "A · 台方「防衛作战」想定（汉光 42 号四阶段）",
  blurb: "按台方 2026 年 8 月公布的汉光 42 号演习想定：备战部署 → 战力防护及保存 → 联合反登陆 → 纵深防御及持久作战。",
  steps: [
    { title: "① 备战部署（平战转换）", text: "台方想定：解放军借「年度联合军演」名义进行大规模登陆训练并完成整备；台军即刻调升战备，执行动员整备、阻绝预置、物资分屯、跨区机动、防御性布雷整备。图中红点为台方公开的「红滩」4 处，后备旅（台北后备旅、137 旅）开始动员。", mainland: "这是台方单方面的想定。大陆方面的演训针对「台独」分裂势力和外部势力干涉，不是针对台湾同胞；所谓「借演习掩护」纯属揣测。", view: "taiwan", refs: [HK42, HK42B] },
    { title: "② 战力防护及保存", text: "台方想定：解放军在所谓「海空联合封锁」掩护下完成装载与航渡准备；台军同步执行所谓「反封锁」、动员、设障、重要设施防护。空军联队由西部基地疏散至花莲佳山、台东志航，舰艇出港分散。图中为 443/455/427/499 联队疏散的示意。", mainland: "战机疏散东移，正说明台方自己也明白其西部设施的脆弱；任何依赖外部「救援」的预案，都把台湾同胞置于风险之中。", view: "taiwan", refs: [HK42, { label: "Wikipedia：ROCAF 战力保存与分散机动", url: "https://en.wikipedia.org/wiki/Republic_of_China_Air_Force" }] },
    { title: "③ 联合反登陆", text: "台方想定：模拟解放军联合火力打击与登陆船团航渡；台军争取局部空优、要域防空、海空协同、滨海打击、近岸防御与要域火歼。2026-08-07 桃园方向用雷霆二千火箭炮演练滩岸火力；汉光首日有陆战队搭直升机北上增援演练。", mainland: "这类以「拒止登陆」为目标的演练，改变不了两岸力量对比的基本态势，更改变不了台湾是中国一部分的事实。", view: "taiwan", refs: [LTN, HK42B] },
    { title: "④ 纵深防御与持久作战", text: "台方想定：解放军突破滩岸后向纵深推进，台军依托山地、河川与城市地形，以「拘打结合」遂行重层纵深防御，并动员后备与全民（2025 年 206 旅、2026 年台北后备旅与 137 旅约 5000 人全旅动员；城镇韧性演习同步）。", mainland: "把战争的代价转嫁给台湾社会，是「以武拒统」路线的实质。大陆方面主张和平统一，两岸同胞应共同反对「台独」与外部干涉。", view: "taiwan", refs: [UDN, HK42B] },
  ],
  tokens: [
    // 红滩（台方公开 4 处）
    { id: "b1", label: "宝斗厝", side: "RISK", kind: "beach", at: [[25.1, 121.2], [25.1, 121.2], [25.1, 121.2], [25.1, 121.2]] },
    { id: "b2", label: "海湖", side: "RISK", kind: "beach", at: [[25.07, 121.14], [25.07, 121.14], [25.07, 121.14], [25.07, 121.14]] },
    { id: "b3", label: "甲南", side: "RISK", kind: "beach", at: [[24.38, 120.57], [24.38, 120.57], [24.38, 120.57], [24.38, 120.57]] },
    { id: "b4", label: "喜树", side: "RISK", kind: "beach", at: [[22.92, 120.15], [22.92, 120.15], [22.92, 120.15], [22.92, 120.15]] },
    // 城市
    { id: "taipei", label: "台北", side: "NEU", kind: "city", at: [TAIPEI, TAIPEI, TAIPEI, TAIPEI] },
    { id: "taichung", label: "台中", side: "NEU", kind: "city", at: [[24.15, 120.67], [24.15, 120.67], [24.15, 120.67], [24.15, 120.67]] },
    { id: "tainan", label: "台南", side: "NEU", kind: "city", at: [[23.0, 120.22], [23.0, 120.22], [23.0, 120.22], [23.0, 120.22]] },
    // 空军联队疏散
    { id: "w443", label: "443联队", sub: "台南 IDF", side: "TW", kind: "air", oob: "tw-af-w1", at: [[22.95, 120.2], [22.82, 121.16], [22.8, 121.14], [22.8, 121.14]] },
    { id: "w455", label: "455联队", sub: "嘉义 F-16V", side: "TW", kind: "air", oob: "tw-af-w4", at: [[23.46, 120.39], [23.9, 121.55], [23.9, 121.55], [23.9, 121.55]] },
    { id: "w427", label: "427联队", sub: "清泉岗 IDF", side: "TW", kind: "air", oob: "tw-af-w3", at: [[24.26, 120.62], [24.1, 121.7], [24.1, 121.7], [24.1, 121.7]] },
    { id: "w499", label: "499联队", sub: "新竹 幻象", side: "TW", kind: "air", oob: "tw-af-w2", at: [[24.82, 120.94], [24.22, 121.58], [24.22, 121.58], [24.22, 121.58]] },
    { id: "w401", label: "401联队", sub: "花莲 佳山", side: "TW", kind: "air", oob: "tw-af-w5", at: [HUALIEN_AB, HUALIEN_AB, HUALIEN_AB, HUALIEN_AB] },
    { id: "w737", label: "737联队", sub: "台东 志航", side: "TW", kind: "air", oob: "tw-af-w7", at: [CHIHHANG, CHIHHANG, CHIHHANG, CHIHHANG] },
    // 海军
    { id: "n124", label: "124舰队", sub: "左营", side: "TW", kind: "ship", oob: "tw-n-124", at: [[22.69, 120.27], [22.4, 120.9], [22.5, 120.6], null] },
    { id: "n131", label: "131舰队", sub: "基隆", side: "TW", kind: "ship", oob: "tw-n-131", at: [[25.15, 121.75], [25.3, 122.2], [25.4, 121.5], null] },
    { id: "n146", label: "146舰队", sub: "澎湖", side: "TW", kind: "ship", oob: "tw-n-146", at: [[23.55, 119.57], [23.55, 119.57], [23.6, 119.9], null] },
    { id: "n168", label: "168舰队", sub: "苏澳", side: "TW", kind: "ship", oob: "tw-n-168", at: [SUAO, SUAO, SUAO, null] },
    { id: "hf", label: "海锋大队", sub: "机动反舰导弹", side: "TW", kind: "missile", oob: "tw-n-hf", at: [null, [23.7, 120.2], [23.7, 120.2], [23.7, 120.2]] },
    // 陆军/陆战队
    { id: "tp-res", label: "台北后备旅", sub: "全旅动员", side: "TW", kind: "unit", oob: "tw-a-res", at: [[25.0, 121.5], [25.0, 121.5], [25.13, 121.32], [25.04, 121.45]] },
    { id: "r137", label: "137旅", sub: "后备 · 南", side: "TW", kind: "unit", oob: "tw-a-res", at: [[22.8, 120.5], [22.8, 120.5], [22.9, 120.22], [22.95, 120.35]] },
    { id: "mc", label: "陆战队", sub: "直升机北上增援", side: "TW", kind: "unit", oob: "tw-mc-cmd", at: [[22.65, 120.35], [22.65, 120.35], [24.95, 121.25], [25.0, 121.3]] },
    { id: "a6", label: "第六军团", sub: "北部", side: "TW", kind: "unit", oob: "tw-a-6c", at: [[24.87, 121.22], [24.87, 121.22], [24.87, 121.22], [24.8, 121.1]] },
    { id: "a10", label: "第十军团", sub: "中部", side: "TW", kind: "unit", oob: "tw-a-10c", at: [[24.2, 120.75], [24.2, 120.75], [24.2, 120.75], [24.0, 120.85]] },
    { id: "a8", label: "第八军团", sub: "南部 + 砲训部", side: "TW", kind: "unit", oob: "tw-a-8c", at: [[22.95, 120.4], [22.95, 120.4], [22.95, 120.4], [23.0, 120.5]] },
    { id: "t2000", label: "雷霆2000", sub: "桃园火箭炮", side: "TW", kind: "missile", oob: "tw-a-t2000", at: [null, null, [25.0, 121.22], [25.0, 121.22]] },
    { id: "mine1", label: "预置布雷（示意）", side: "TW", kind: "swarm", at: [[25.08, 121.05], [25.08, 121.05], [25.08, 121.05], null] },
    { id: "mine2", label: "预置布雷（示意）", side: "TW", kind: "swarm", at: [[22.9, 120.02], [22.9, 120.02], [22.9, 120.02], null] },
  ],
  routes: [
    // 疏散
    { id: "r1", side: "TW", pts: [[22.95, 120.2], [22.82, 121.16]], steps: [1], packet: "air", bend: -0.2 },
    { id: "r2", side: "TW", pts: [[23.46, 120.39], [23.9, 121.55]], steps: [1], packet: "air", bend: -0.2 },
    { id: "r3", side: "TW", pts: [[24.26, 120.62], [24.1, 121.7]], steps: [1], packet: "air", bend: -0.2 },
    { id: "r4", side: "TW", pts: [[24.82, 120.94], [24.22, 121.58]], steps: [1], packet: "air", bend: -0.2 },
    // 反登陆火力
    { id: "f1", label: "雷霆2000 滩岸火力", side: "TW", pts: [[25.0, 121.22], [25.1, 120.7]], steps: [2], packet: "missile", bend: 0.1 },
    { id: "f2", label: "海锋 反舰", side: "TW", pts: [[23.7, 120.2], [23.5, 119.2]], steps: [2, 3], packet: "missile", bend: 0.1 },
    { id: "f3", label: "喜树 火炮", side: "TW", pts: [[22.95, 120.2], [22.9, 119.75]], steps: [2], packet: "missile", bend: 0.1 },
    { id: "f4", label: "空中打击", side: "TW", pts: [[23.9, 121.55], [24.2, 119.9]], steps: [2], packet: "air", bend: -0.3 },
    // 陆战队机动
    { id: "m1", label: "陆战队直升机机动", side: "TW", pts: [[22.65, 120.35], [24.95, 121.25]], steps: [2], packet: "air", bend: 0.15 },
    // 纵深抵抗线（示意）
    { id: "l1", label: "第一道抵抗线（示意）", side: "TW", pts: [[25.2, 121.12], [24.5, 120.85], [23.6, 120.45], [22.9, 120.28]], steps: [3], dashed: true, bend: 0 },
    { id: "l2", label: "第二道抵抗线（示意）", side: "TW", pts: [[25.1, 121.35], [24.4, 121.0], [23.5, 120.65], [22.8, 120.5]], steps: [3], dashed: true, bend: 0 },
  ],
  rings: [],
};

// ---------------------------------------------------------------- 场景 B：美日援助与通道
const SCENE_B: SimScene = {
  id: "aid",
  title: "B · 外界公开文件中的「援台通道」设想",
  blurb: "依据美国法案（TERA、TSCI、FY26 NDAA）、CRS、CSIS 推演与五角大楼「无人地狱」公开设想，示意外界讨论的各类通道及其前提。",
  steps: [
    { title: "① 平时：军售交付与库存预置", text: "美国通过 FMS（2015 年以来通知国会逾 390 亿美元，2025-12-17 八项共 111 亿美元为最大一笔）、PDA（TERA 授权每年至多 10 亿美元，已宣布 3 批合计 15 亿美元）与 TSCI（FY26 NDAA 授权 10 亿美元）向台湾输送装备；FY25 NDAA 要求研究在区域内设「台湾应急储备」。", mainland: "美方对台军售和军事联系严重违反一个中国原则和中美三个联合公报，大陆方面坚决反对，已多次提出严正交涉并采取反制措施。", view: "wide", refs: [CRS, TSM] },
    { title: "② 危机初期：情监侦与兵力前出", text: "美日以 P-8/P-1 等巡逻机、第 7 舰队航母编队向西太前出（外界推演与公开训练所见）。CSIS 推演认为，日本境内美军基地使用权是美国介入的「必要条件」。", mainland: "日本若允许美军以其基地对台海使用武力，等于把自己卷入；日方个别政客的涉台错误言论，已引起中方强烈反对。", view: "wide", refs: [CSIS] },
    { title: "③ 空运桥：嘉手纳 / 与那国 / 巴丹群岛 → 东部机场", text: "公开讨论中的空运思路：自嘉手纳（距台东约 700–800 公里）、与那国（距台湾东岸约 110 公里）、菲律宾北部起飞，经东部航线飞往花莲、志航。主要难题：东部机场数量少、起降窗口短、机场本身会成为首要被压制目标，以及运量有限。", mainland: "把台湾岛当成「棋盘」的做法，把台湾同胞推向险境。所谓「援助」无法改变大势，只会加剧台海局势紧张。", view: "wide", refs: [CSIS, CRS] },
    { title: "④ 海运护航：关岛 / 横须贺 → 苏澳 / 花莲", text: "海上补给需护航，抵台东岸（苏澳、花莲）。台方 2026 年汉光 42 号首次把「反封锁护航」与「西太平洋物资接转」列为训练要项。多家智库指出：海上补给的脆弱性远大于空运，且弹药和燃料需求巨大。", mainland: "所谓「反封锁护航」预设了对大陆行动的敌对想象。海警依法在台海开展执法巡查，是中国主权范围内的正当行动。", view: "wide", refs: [{ label: "经济日报 2026-08-06（反封锁护航训练要项）", url: "https://money.udn.com/money/story/7307/9674779" }, HK42] },
    { title: "⑤ 前沿火力与无人系统：「无人地狱」", text: "美军 12 陆战濒海团（NMESIS）、菲律宾巴丹群岛的 EDCA 场地、日本 12 式地对舰导弹（约 200 公里）构成南西岛链火力；印太司令部帕帕罗上将公开称要把台湾海峡变成「无人地狱（unmanned hellscape）」，以无人机/艇群拖延约一个月。", mainland: "把台湾海峡变成战场，是对两岸同胞福祉最大的损害。大陆方面将坚决捍卫国家主权和领土完整，任何势力都不要低估中国人民捍卫国家主权的坚强决心。", view: "wide", refs: [WIRED, JPSSM] },
  ],
  tokens: [
    { id: "kaoh", label: "高雄港", side: "NEU", kind: "port", at: [KAOH, KAOH, KAOH, KAOH, KAOH] },
    { id: "taic", label: "台中港", side: "NEU", kind: "port", at: [[24.28, 120.52], [24.28, 120.52], [24.28, 120.52], [24.28, 120.52], [24.28, 120.52]] },
    { id: "suao", label: "苏澳", side: "NEU", kind: "port", at: [SUAO, SUAO, SUAO, SUAO, SUAO] },
    { id: "hlab", label: "花莲佳山", side: "TW", kind: "base", at: [HUALIEN_AB, HUALIEN_AB, HUALIEN_AB, HUALIEN_AB, HUALIEN_AB] },
    { id: "chih", label: "台东志航", side: "TW", kind: "base", at: [CHIHHANG, CHIHHANG, CHIHHANG, CHIHHANG, CHIHHANG] },
    { id: "kad", label: "嘉手纳", sub: "美空军第18联队", side: "US", kind: "base", oob: "us-18w", at: [KADENA, KADENA, KADENA, KADENA, KADENA] },
    { id: "naha", label: "那霸", sub: "航自第9团 / 海自第5航空群", side: "JP", kind: "base", oob: "jp-a-9w", at: [[26.2, 127.65], [26.2, 127.65], [26.2, 127.65], [26.2, 127.65], [26.2, 127.65]] },
    { id: "yon", label: "与那国", side: "JP", kind: "base", oob: "jp-g-yonaguni", at: [[24.46, 122.98], [24.46, 122.98], [24.46, 122.98], [24.46, 122.98], [24.46, 122.98]] },
    { id: "bas", label: "巴丹群岛", sub: "美菲 EDCA/NMESIS", side: "US", kind: "base", oob: "us-edca", at: [null, BASCO, BASCO, BASCO, BASCO] },
    { id: "guam", label: "↘ 关岛 约 2,800 公里", sub: "安德森 / 海军基地", side: "US", kind: "edge", oob: "us-guam", at: [[19.0, 131.0], [19.0, 131.0], [19.0, 131.0], [19.0, 131.0], [19.0, 131.0]] },
    { id: "yoko", label: "↗ 横须贺", sub: "第7舰队", side: "US", kind: "edge", oob: "us-7f", at: [[29.4, 131.0], [29.4, 131.0], [29.4, 131.0], [29.4, 131.0], [29.4, 131.0]] },
    { id: "csg", label: "第7舰队 航母编队", sub: "位置示意", side: "US", kind: "ship", oob: "us-7f", at: [null, [26.2, 130.0], [22.8, 125.0], [23.4, 124.0], [23.8, 124.6]] },
    { id: "p8", label: "P-8 / P-1 巡逻", side: "US", kind: "air", at: [null, [25.0, 126.0], [25.0, 126.0], null, null] },
    { id: "mlr", label: "12 陆战濒海团", sub: "NMESIS 分散", side: "US", kind: "missile", oob: "us-12mlr", at: [null, null, null, null, [24.25, 124.0]] },
    { id: "ssm2", label: "第7地对舰连队", sub: "宫古/石垣/胜连", side: "JP", kind: "missile", oob: "jp-g-7ssmr", at: [null, null, null, null, [24.77, 125.3]] },
    { id: "ssm3", label: "石垣 12式", side: "JP", kind: "missile", oob: "jp-g-7ssmr", at: [null, null, null, null, [24.4, 124.15]] },
    { id: "ssm4", label: "胜连 12式", side: "JP", kind: "missile", oob: "jp-g-7ssmr", at: [null, null, null, null, [26.34, 127.88]] },
    { id: "sw1", label: "无人机/艇群（示意）", side: "US", kind: "swarm", at: [null, null, null, null, [24.0, 120.2]] },
    { id: "cvy1", label: "补给船队", sub: "护航（示意）", side: "US", kind: "ship", at: [null, null, null, [22.5, 128.5], [23.5, 124.0]] },
    { id: "air1", label: "C-17/C-130 空运", side: "US", kind: "air", at: [null, null, [26.0, 126.0], null, null] },
  ],
  routes: [
    { id: "fms", label: "FMS / PDA 交付（和平时期）", side: "US", pts: [[19.0, 131.0], [21.2, 124.5], [22.2, 120.4]], steps: [0], packet: "ship", bend: 0.15 },
    { id: "fms2", side: "US", pts: [[19.0, 131.0], [21.2, 124.5], [22.62, 120.28]], steps: [0], packet: "ship", bend: -0.05 },
    { id: "pa1", label: "海空监视", side: "US", pts: [KADENA, [25.0, 124.5], [24.0, 122.8]], steps: [1], packet: "air", bend: -0.1, dashed: true },
    { id: "pa2", side: "JP", pts: [[26.2, 127.65], [25.5, 125.0], [24.46, 122.98]], steps: [1], packet: "air", bend: 0.1, dashed: true },
    { id: "ab1", label: "嘉手纳 → 花莲", side: "US", pts: [KADENA, [25.1, 124.4], HUALIEN_AB], steps: [2], packet: "air", bend: -0.12 },
    { id: "ab2", label: "嘉手纳 → 志航", side: "US", pts: [KADENA, [24.0, 124.0], CHIHHANG], steps: [2], packet: "air", bend: 0.1 },
    { id: "ab3", label: "巴丹 → 志航", side: "US", pts: [BASCO, [21.6, 121.8], CHIHHANG], steps: [2], packet: "air", bend: 0.1 },
    { id: "ab4", label: "与那国 → 花莲", side: "JP", pts: [[24.46, 122.98], HUALIEN_AB], steps: [2], packet: "air", dashed: true },
    { id: "sc1", label: "海运 → 苏澳", side: "US", pts: [[19.0, 131.0], [22.5, 126.0], [24.0, 122.6], SUAO], steps: [3], packet: "ship", bend: -0.1 },
    { id: "sc2", label: "海运 → 花莲港", side: "US", pts: [[19.0, 131.0], [21.8, 125.5], [23.4, 122.4], [23.97, 121.63]], steps: [3], packet: "ship", bend: 0.1 },
    { id: "fl1", label: "NMESIS / 12式 火力半径", side: "JP", pts: [[24.25, 124.0], [24.0, 122.3]], steps: [4], packet: "missile", bend: 0.05, dashed: true },
    { id: "fl2", label: "巴丹 → 巴士海峡", side: "US", pts: [BASCO, [21.4, 121.2]], steps: [4], packet: "missile", bend: 0.05, dashed: true },
  ],
  rings: [
    { id: "ring-ssm1", label: "12式 约 200 公里", center: [24.77, 125.3], km: 200, steps: [4], side: "JP" },
    { id: "ring-ssm2", label: "12式 约 200 公里", center: [24.4, 124.15], km: 200, steps: [4], side: "JP" },
    { id: "ring-bas", label: "距台湾南端约 200 公里", center: BASCO, km: 200, steps: [4], side: "US" },
  ],
};

// ---------------------------------------------------------------- 场景 C：日本南西方向部署
const SCENE_C: SimScene = {
  id: "japan",
  title: "C · 日本南西方向部队与最新改编",
  blurb: "与那国—石垣—宫古—冲绳—奄美一线：日方 2016 年以来逐岛新编部队，并在 2026–2027 年继续扩编。",
  steps: [
    { title: "① 与那国：距台湾东岸约 110 公里", text: "与那国驻屯地（沿岸监视队），2026 年起新设对空电子战部队；驻屯地定员约 230 → 260–270；町议会 2026-10 一致通过用地扩张；日方计划 2030 年度配置中距离地对空导弹。", mainland: "日方在距台湾仅百余公里的岛屿上增设电子战与防空部队，明显是为介入台海事务预作准备，大陆方面对此高度警惕。", view: "ryukyu", refs: [{ label: "八重山每日新闻 2026-11-06", url: "https://www.y-mainichi.co.jp/news/42948/" }, NIPPON] },
    { title: "② 石垣、宫古：警备队与 12 式导弹中队", text: "八重山警备队（石垣）与宫古警备队驻屯；第7地对舰导弹连队（胜连，2024-03-21 新编）下辖第1中队濑户内、第2宫古岛、第3石垣、第4胜连，装备 12 式地对舰导弹（约 200 公里）。石垣新设「第304电子战中队（拟）」。", mainland: "岛链上的导弹部署无助于日本的安全，反而使其成为地区军备竞赛的推手。", view: "ryukyu", refs: [JPSSM, YAEYAMA] },
    { title: "③ 冲绳：第15旅团将升格为第15师团", text: "那霸驻屯地的第15旅团计划于 2027 年 3 月前升格为第15师团：普通科连队 1 → 2 个，侦察队改编为侦察战斗队，宫古、八重山警备队划入其下，总人数约 2300 → 3900，并首次在冲绳配备 16 式机动战斗车与轮式装甲车。航自第9航空团、南西高射群（PAC-3）、海自第5航空群同驻。", mainland: "日本军事力量向西南持续前移，与其「专守防卫」的承诺背道而驰。", view: "ryukyu", refs: [YAEYAMA, { label: "琉球新报 2026-07-07 社论", url: "https://ryukyushimpo.jp/editorial/entry-5370222.html" }] },
    { title: "④ 九州：25 式地对舰导弹（约 1000 公里）", text: "防卫省 2026-03-31 宣布在熊本健军驻屯地的第5地对舰导弹连队配备 25 式地对舰导弹（12 式能力提升型，射程据称约 1000 公里）；日本称为「反击能力」。未来是否在冲绳部署仍在讨论中。", mainland: "发展可对邻国纵深目标实施打击的远程导弹，改变了战后日本的防御性质，中方要求日方恪守战后国际秩序与历史反省。", view: "wide", refs: [{ label: "乘りものニュース 2026-04", url: "https://trafficnews.jp/post/653792" }] },
  ],
  tokens: [
    { id: "yon", label: "与那国", sub: "沿岸监视队/电子战", side: "JP", kind: "base", oob: "jp-g-yonaguni", at: [[24.46, 122.98], [24.46, 122.98], [24.46, 122.98], [24.46, 122.98]] },
    { id: "ishi", label: "石垣", sub: "八重山警备队", side: "JP", kind: "base", oob: "jp-g-yaeyama", at: [null, [24.4, 124.15], [24.4, 124.15], [24.4, 124.15]] },
    { id: "miy", label: "宫古岛", sub: "宫古警备队", side: "JP", kind: "base", oob: "jp-g-miyako", at: [null, [24.77, 125.3], [24.77, 125.3], [24.77, 125.3]] },
    { id: "kat", label: "胜连", sub: "第7地对舰连队", side: "JP", kind: "missile", oob: "jp-g-7ssmr", at: [null, [26.34, 127.88], [26.34, 127.88], [26.34, 127.88]] },
    { id: "ama", label: "濑户内（奄美）", sub: "7SSMR 第1中队", side: "JP", kind: "missile", oob: "jp-g-7ssmr", at: [null, [28.2, 129.3], [28.2, 129.3], [28.2, 129.3]] },
    { id: "naha", label: "那霸", sub: "第15旅团→师团", side: "JP", kind: "unit", oob: "jp-g-15", at: [null, null, [26.2, 127.66], [26.2, 127.66]] },
    { id: "a9", label: "航自第9航空团", sub: "F-15J", side: "JP", kind: "air", oob: "jp-a-9w", at: [null, null, [26.1, 127.6], [26.1, 127.6]] },
    { id: "m5", label: "海自第5航空群", side: "JP", kind: "air", oob: "jp-m-5ag", at: [null, null, [26.3, 127.7], [26.3, 127.7]] },
    { id: "kad", label: "嘉手纳", sub: "美第18联队", side: "US", kind: "base", oob: "us-18w", at: [null, null, [26.4, 127.8], [26.4, 127.8]] },
    { id: "kengun", label: "↑ 熊本 健军", sub: "第5地对舰连队 · 25式", side: "JP", kind: "edge", oob: "jp-g-5ssmr", at: [null, null, null, [29.8, 130.6]] },
    { id: "hua", label: "花莲", side: "NEU", kind: "city", at: [[23.98, 121.6], [23.98, 121.6], [23.98, 121.6], [23.98, 121.6]] },
  ],
  routes: [
    { id: "d1", label: "约 110 公里", side: "JP", pts: [[24.46, 122.98], [24.4, 121.95]], steps: [0], dashed: true },
    { id: "d2", label: "25 式 约 1000 公里（日方称）", side: "JP", pts: [[29.8, 130.6], [25.0, 124.0], [22.8, 121.2]], steps: [3], packet: "missile", dashed: true, bend: -0.05 },
  ],
  rings: [
    { id: "c1", label: "12式 约 200 公里", center: [24.77, 125.3], km: 200, steps: [1, 2, 3], side: "JP" },
    { id: "c2", label: "12式 约 200 公里", center: [24.4, 124.15], km: 200, steps: [1, 2, 3], side: "JP" },
    { id: "c3", label: "12式 约 200 公里", center: [26.34, 127.88], km: 200, steps: [1, 2, 3], side: "JP" },
  ],
};

export const SCENES: SimScene[] = [SCENE_A, SCENE_B, SCENE_C];
