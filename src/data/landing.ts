// ============ 公开研判中的「重点滩岸/港口」与台方防备 ============
// 重要说明：
// 1. 本页只汇总台方官员公开说法、台媒报道与美国智库公开研究中「被外界反复讨论」的地点，不含任何非公开信息，
//    不构成、也不代表大陆方面的任何作战安排。涉台问题属于中国内政，大陆方面始终坚持以最大诚意、尽最大努力争取和平统一，
//    不承诺放弃使用武力，针对的是外部势力干涉和极少数「台独」分裂分子及其分裂活动，绝非针对台湾同胞。
// 2. 「有利/不利因素」为外界研判的地理常识性归纳，用于理解台方为何在这些位置设防；坐标为县市/乡镇级近似位置。
import type { Confidence } from "./core";

export type LandTag = "MND4" | "EASTON14" | "INDSR20" | "PORT" | "MND-RPT";

export const TAG_LABEL: Record<LandTag, string> = {
  MND4: "台方公开「红滩」4 处",
  EASTON14: "易思安（Ian Easton）列 14 处",
  INDSR20: "台「国防院」扩至 20 处",
  PORT: "港口（外界研判重点）",
  "MND-RPT": "台方向立法机构报告提及",
};

export interface Landing {
  id: string;
  name: string;
  area: "北部" | "中部" | "南部" | "东部" | "离岛";
  kind: "滩岸" | "港口" | "机场";
  admin: string;
  lat: number;
  lng: number;
  tags: LandTag[];
  near: string; // 邻近要地与距离（公开说法）
  pros: string[]; // 外界研判的有利因素
  cons: string[]; // 外界研判的限制因素
  defenses: string[]; // 台方公开的防备与工事
  units: string[]; // 关联部队（OOB id）
  img?: string;
  conf: Confidence;
  src: { label: string; url: string }[];
}

const TT_RED = { label: "《台北时报》2026-05-17：喜树海滩火炮演习与「红滩」三种定义", url: "https://www.taipeitimes.com/News/taiwan/archives/2026/05/17/2003857477" };
const LTN_RED = { label: "自由军武频道 2026-05-16：全台「红色海滩」在哪里", url: "https://def.ltn.com.tw/article/breakingnews/5438894" };
const TVBS = { label: "TVBS 2023-01-18：军方曝 4 处「红色海滩」并回应布雷", url: "https://news.tvbs.com.tw/politics/2020807" };
const TT_HK41 = { label: "《台北时报》2025-07-27：汉光 41 号报告（八里、台北港、松山）", url: "https://www.taipeitimes.com/News/taiwan/archives/2025/07/27/2003840992" };
const AT_PORTS = { label: "亚洲时报 2025-01-13：易思安对港口的研判", url: "https://asiatimes.com/2025/01/china-building-monster-barges-to-overrun-taiwans-shores/" };
const CSIS = { label: "CSIS《下一场战争的第一战》2023-01", url: "https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf" };
const HK42 = { label: "苹果新闻网 2026-08-05：汉光 42 号实兵演习", url: "https://news.nextapple.com/politics/20260805/F9DC2116CEBB1628F10C20125AE96FAE" };

export const LANDINGS: Landing[] = [
  // ---------- 北部 ----------
  { id: "baodoucuo", name: "宝斗厝海滩", area: "北部", kind: "滩岸", admin: "桃园沿海（芦竹/大园一带，位置为近似）", lat: 25.1, lng: 121.2, tags: ["MND4", "EASTON14"], near: "台方陆军参谋长 2023 年称：北部「红滩」距台北政经中枢直线约 25 公里", pros: ["外界认为：滩岸平缓开阔，距首都圈与桃园机场近，若形成登陆场，向内陆推进的路程短"], cons: ["外界认为：北部城镇密集、台军装甲与机械化部队相对集中；道路与河川多，利于守方分段阻滞"], defenses: ["台方称：判明敌意后会在 4 处红滩布雷，不会「处处布雷」；美售「火山」布雷系统 14 套（2023）", "汉光 42 号（2026-08）联合反登陆阶段：桃园方向由第三作战区用雷霆2000 火箭炮演练滩岸火力", "海军陆战队近年在多处红滩做「试登」验证（旺报 2025-12-09 报道）"], units: ["tw-a-6c", "tw-a-t2000", "tw-mc-66", "tw-af-w2"], conf: "reported", src: [TVBS, LTN_RED, HK42] },
  { id: "haihu", name: "海湖海滩", area: "北部", kind: "滩岸", admin: "桃园沿海（位置为近似）", lat: 25.07, lng: 121.14, tags: ["MND4", "EASTON14"], near: "与宝斗厝同属台方公开的北部「红滩」", pros: ["外界认为：与宝斗厝相邻，便于展开较大正面"], cons: ["外界认为：近岸水文与沙洲、潮汐条件对大型登陆舰艇构成限制"], defenses: ["同上：红滩布雷预案与反登陆火力", "台媒：陆战队 2023 年起在红滩实施试登验证"], units: ["tw-a-6c", "tw-mc-66"], conf: "reported", src: [TVBS, LTN_RED] },
  { id: "linkou", name: "林口 / 芦竹", area: "北部", kind: "滩岸", admin: "新北林口、桃园芦竹", lat: 25.12, lng: 121.3, tags: ["EASTON14"], near: "毗邻台北港、桃园机场与林口电厂", pros: ["外界认为：临近台北港与大型能源设施，进入首都圈的通道较短"], cons: ["外界认为：港区与工业设施密集，容易被守方预置阻绝与破坏"], defenses: ["台北港为台方向立法机构报告点名的要点（2025）；汉光 41 号演练反空降/反机降与阻绝"], units: ["tw-a-6c", "tw-af-ssbc"], conf: "reported", src: [TT_HK41] },
  { id: "bali-taipei-port", name: "八里 · 台北港", area: "北部", kind: "港口", admin: "新北市八里区", lat: 25.15, lng: 121.4, tags: ["PORT", "MND-RPT"], near: "台北港与松山机场；淡水河口。台方在汉光 42 号首次演练淡江大桥阻绝", pros: ["外界认为：港口可补给重型装备，是大规模持续作战的支点（易思安）"], cons: ["外界认为：台北都会区城区密集，守方可凭城市地形与桥梁实施重层抵抗"], defenses: ["台方 2025 年向立法机构报告：八里、台北港、松山为重点；汉光 41 号首次用台北捷运运送部队、演练松山反空降", "汉光 42 号：淡江大桥通车（2026-05）后首度实施阻绝演练；军方整合驻台北三军地面战斗部队强化首都防务"], units: ["tw-af-ssbc", "tw-n-131", "tw-a-6c"], img: "tw-bali", conf: "reported", src: [TT_HK41, HK42] },
  { id: "jinshan", name: "金山 · 中角湾 / 下寮", area: "北部", kind: "滩岸", admin: "新北市金山区", lat: 25.23, lng: 121.62, tags: ["EASTON14"], near: "北海岸；距台北约 30 公里量级", pros: ["外界认为：位于北海岸，靠近台北盆地北侧"], cons: ["外界认为：背靠大屯山区，道路条件限制重装备展开，守方居高临下"], defenses: ["汉光近年将该类北海岸滩岸纳入防守想定（《台北时报》）"], units: ["tw-a-6c", "tw-n-131"], img: "tw-jhongjiao", conf: "reported", src: [TT_RED] },
  { id: "wanli", name: "万里 · 翡翠湾", area: "北部", kind: "滩岸", admin: "新北市万里区", lat: 25.2, lng: 121.68, tags: ["EASTON14"], near: "北海岸东段，靠近基隆", pros: ["外界认为：靠近基隆与东北角通道"], cons: ["外界认为：海湾狭小、地形起伏大，展开正面有限"], defenses: ["纳入汉光防守想定（公开报道）"], units: ["tw-n-131", "tw-a-6c"], conf: "reported", src: [TT_RED] },
  { id: "fulong", name: "贡寮 · 福隆", area: "北部", kind: "滩岸", admin: "新北市贡寮区", lat: 25.02, lng: 121.94, tags: ["EASTON14"], near: "东北角海岸；雪山隧道与台 2 线交通", pros: ["外界认为：东北角海岸，可对宜兰与基隆通道形成牵制"], cons: ["外界认为：腹地窄、山地多，补给线易受阻"], defenses: ["纳入汉光防守想定；东北角有山地与隧道据点（公开报道）"], units: ["tw-n-168", "tw-a-6c"], img: "tw-fulong", conf: "reported", src: [TT_RED] },
  { id: "yilan", name: "宜兰 · 头城 / 壮围 / 罗东", area: "东部", kind: "滩岸", admin: "宜兰县", lat: 24.75, lng: 121.82, tags: ["EASTON14"], near: "兰阳平原；距台北约 50–60 公里（雪山隧道）", pros: ["外界认为：平原较平坦，距台北有雪山隧道通道，同时可与东海岸联动"], cons: ["外界认为：兰阳平原周边山地环抱，隧道与关隘易被守方阻绝"], defenses: ["苏澳基地（168 舰队）与海锋导弹、第六军团北部兵力；汉光 42 号期间 8 月 13 日新北与宜兰执行城镇韧性演习（经济日报）"], units: ["tw-n-168", "tw-n-hf", "tw-a-6c"], img: "tw-toucheng", conf: "reported", src: [TT_RED, HK42] },
  // ---------- 中部 ----------
  { id: "jianan", name: "甲南海滩", area: "中部", kind: "滩岸", admin: "台中市大甲区沿海", lat: 24.38, lng: 120.57, tags: ["MND4"], near: "台方称距清泉岗基地约 10 公里；邻近台中港", pros: ["外界认为：靠近台中港与清泉岗，台中港设施较新、可进行大规模卸载（易思安）"], cons: ["外界认为：靠近空军基地与军团驻地，台方火力与预备队可以快速反应"], defenses: ["台方公开为中部唯一「红滩」，布雷预案同上；第十军团与清泉岗 IDF 联队负责防务", "台中港设有港口防御设施（公开报道）"], units: ["tw-a-10c", "tw-af-w3"], conf: "reported", src: [TVBS, LTN_RED] },
  { id: "taichung-port", name: "台中港", area: "中部", kind: "港口", admin: "台中市梧栖/清水", lat: 24.28, lng: 120.52, tags: ["PORT"], near: "易思安 2021 年称：台中是解放军「最可能」的港口目标之一", pros: ["外界认为：现代化设施齐全，市区比较疏朗，可通过邻近滩岸与河口接近（Project 2049 报告）"], cons: ["外界认为：台方预料此处必遭重点防御，纵深有清泉岗与山地"], defenses: ["港口要塞化：交叉火力、地下掩体、岸炮、布雷与阻绝（易思安转述台方防御思路）"], units: ["tw-a-10c", "tw-af-w3", "tw-n-fleet"], img: "s-taichungport", conf: "reported", src: [AT_PORTS] },
  // ---------- 南部 ----------
  { id: "sishu", name: "喜树海滩", area: "南部", kind: "滩岸", admin: "台南市南区", lat: 22.92, lng: 120.15, tags: ["MND4"], near: "北邻安平港、南通高雄，距台南空军基地约 5 公里", pros: ["外界认为：南部港口集中，距台南、高雄港口群近；CSIS 推演中红方 24 次有 21 次选择南部登陆"], cons: ["外界认为：靠近台南基地与军团兵力，且台军 2026 年在此提升到重炮射击验证"], defenses: ["2026 年：第八军团与砲兵训练指挥部拟在此举行首次大规模火炮演习（《台北时报》）", "红滩布雷预案；南部由第八军团与陆战 99 旅负责机动反登陆"], units: ["tw-a-8c", "tw-mc-99", "tw-af-w1"], conf: "reported", src: [TT_RED, CSIS] },
  { id: "anping", name: "安平港 / 台南", area: "南部", kind: "港口", admin: "台南市", lat: 22.99, lng: 120.16, tags: ["PORT"], near: "与台南空军基地联动", pros: ["外界认为：靠近台南市区与机场"], cons: ["外界认为：港口水深有限，市区环境复杂"], defenses: ["台南为 2025 年城镇韧性演习加强版城市之一（台北、台中、台南）"], units: ["tw-a-8c", "tw-af-w1"], img: "c-anping", conf: "reported", src: [AT_PORTS] },
  { id: "budai", name: "布袋（嘉义）", area: "南部", kind: "滩岸", admin: "嘉义县布袋镇", lat: 23.38, lng: 120.14, tags: ["EASTON14"], near: "嘉义沿海，靠近嘉义基地", pros: ["外界认为：沿海平坦、距嘉义基地近"], cons: ["外界认为：潮间带广，近岸浅滩影响船舶靠泊"], defenses: ["纳入汉光防守想定；嘉义基地 F-16V 联队负责空中支持"], units: ["tw-a-8c", "tw-af-w4"], img: "tw-budai", conf: "reported", src: [TT_RED] },
  { id: "linyuan", name: "林园 / 加禄堂（高雄）", area: "南部", kind: "滩岸", admin: "高雄市林园区及邻近海岸", lat: 22.5, lng: 120.4, tags: ["EASTON14"], near: "毗邻高雄港、小港与石化工业区", pros: ["外界认为：靠近高雄港与工业区，南部交通线集中"], cons: ["外界认为：工业与人口集中，守方可利用城区与港区阻绝"], defenses: ["左营军港与陆战 99 旅位于附近；汉光 42 号 8 月 7 日在高雄、屏东做城镇韧性演习（联合反登陆阶段）"], units: ["tw-n-fleet", "tw-mc-99", "tw-a-8c"], conf: "reported", src: [TT_RED, HK42] },
  { id: "kaohsiung", name: "高雄 · 左营", area: "南部", kind: "港口", admin: "高雄市", lat: 22.62, lng: 120.28, tags: ["PORT"], near: "台湾最大港与最大军港（左营）", pros: ["外界认为：货柜与重型装卸能力强"], cons: ["外界认为：城区密集，守方抵抗能力强"], defenses: ["海军舰队指挥部、陆战 99 旅、第八军团"], units: ["tw-n-fleet", "tw-mc-99", "tw-a-8c"], img: "c-kaohsiung", conf: "reported", src: [AT_PORTS] },
  // ---------- 东部 ----------
  { id: "hualien", name: "花莲 · 北滨 / 美仑溪口", area: "东部", kind: "滩岸", admin: "花莲县花莲市", lat: 23.98, lng: 121.62, tags: ["INDSR20", "PORT"], near: "佳山基地地下机库、花东防卫指挥部", pros: ["外界认为：东部是战力保存与外援接收的重点，也被智库视为需防守的非传统方向（CSIS 推演中红方曾在花莲开辟第二战线）"], cons: ["外界认为：背靠中央山脉，补给线长；台方守备与地下设施集中"], defenses: ["佳山地下机库、海锋第7中队、花东防卫指挥部；汉光 42 号首日陆战队直升机北上增援演练"], units: ["tw-a-hdc", "tw-af-w5", "tw-n-hf"], img: "tw-beibin", conf: "reported", src: [TT_RED, CSIS] },
  { id: "zhiben", name: "知本（台东）", area: "东部", kind: "滩岸", admin: "台东县台东市", lat: 22.7, lng: 121.04, tags: ["INDSR20"], near: "志航基地约 10 余公里", pros: ["外界认为：靠近志航基地与东南部通道"], cons: ["外界认为：远离主要人口与政经中心"], defenses: ["志航基地 F-16V Block 70 联队；地下机库（公开报道）"], units: ["tw-af-w7", "tw-a-hdc"], img: "s-chihhang", conf: "reported", src: [TT_RED] },
  // ---------- 离岛 ----------
  { id: "penghu", name: "澎湖", area: "离岛", kind: "滩岸", admin: "澎湖县", lat: 23.55, lng: 119.58, tags: ["INDSR20"], near: "海峡中部，距大陆与台湾岛均约 50 公里量级", pros: ["外界认为：位于海峡中部，可作前出支点"], cons: ["外界认为：岛屿狭小，防守方火力集中"], defenses: ["澎湖防卫指挥部、146 舰队；澎湖机场有台南联队分遣"], units: ["tw-a-pdc", "tw-n-146"], img: "c-penghu", conf: "reported", src: [TT_RED] },
];

// ============ 台方整体防备思路（公开） ============
export interface DefLayer {
  name: string;
  desc: string;
  items: string[];
  src: { label: string; url: string };
}

export const DEFENSE_LAYERS: DefLayer[] = [
  { name: "第一层 · 战力防护与保存", desc: "整体防卫构想中的「战力防护」：平时即预置阻绝与物资分屯，战时疏散、伪装、分散机动，保存可用战力。", items: ["空军：战机由西部基地疏散至花莲佳山、台东志航，地下机库、备用公路跑道（公开报道称至少有 400 余个掩体）", "海军：舰艇出港分散，潜艇与快艇隐蔽；海锋岸基反舰导弹机动", "陆军：指挥所入坑道，部队「去识别化」「无线电静默」（汉光 41/42 号）", "平战转换：动员整备、阻绝预置、物资分屯、跨区机动、防御性布雷整备（汉光 42 号 第一阶段）"], src: { label: "苹果新闻网 / ETtoday 2026-07-28 台方记者会", url: "https://tw.news.yahoo.com/%E6%BC%A2%E5%85%8942%E8%99%9F%E6%BC%94%E7%BF%928-5%E7%99%BB%E5%A0%B4-%E5%9C%8B%E9%98%B2%E9%83%A8-2%E6%97%85%E7%B4%9A%E5%96%AE%E4%BD%8D-%E5%85%A8%E6%97%85%E5%8B%95%E5%93%A1-035600640.html" } },
  { name: "第二层 · 滨海决胜（联合反登陆）", desc: "「滨海决胜」：以岸基反舰导弹、飞机、潜艇、火箭炮与布雷，对登陆船团在近岸水域造成损失。", items: ["雄风二/三型岸基反舰导弹（海锋大队）、鱼叉岸防系统（美售，续购中）", "雷霆2000 火箭炮、海马斯（HIMARS）、M109 自走炮等区域火力", "布雷：快速布雷艇与陆上布雷系统（火山 14 套）", "海空协同：局部空优、要域防空、海空协同、滨海打击、近岸防御（汉光 42 号 第三阶段）"], src: { label: "自由军武频道 2026-08-08", url: "https://def.ltn.com.tw/article/breakingnews/5532703" } },
  { name: "第三层 · 滩岸歼敌", desc: "「滩岸歼敌」：在红滩与港口设置障碍、固定火力点与预备队，阻止登陆部队建立滩头并向内陆展开。", items: ["反登陆桩、拒马、消波块与废弃车辆作临时阻绝（汉光 41 号）", "Hesco 防护堡加速采购，用于机场、港口、滩岸的快速设障", "反空降/反机降：松山机场、桥梁要点（汉光 41/42 号）", "战车与机械化预备队：M1A2T（首批 2025-10 成军）、CM-32/34、M60A3"], src: { label: "《台北时报》2025-07-27", url: "https://www.taipeitimes.com/News/taiwan/archives/2025/07/27/2003840992" } },
  { name: "第四层 · 纵深防御与持久作战", desc: "解放军（外界假定）突破滩岸后，守方依托山地、河川、城市实施重层抵抗，并动员后备与全民支援。", items: ["后备旅「全旅动员」：2025 年 206 旅（3000+），2026 年台北后备旅与 137 旅（约 5000 人）", "城镇韧性（防空）演习：2025 与 2026 连续举办；台北、台中、台南为加强版", "持续作战：战场医疗、机动后勤、抢修与重要设施反资敌、网络降速演练", "多域拒止、韧性防卫：2026 年台方训练主轴"], src: { label: "经济日报 2026-08-06", url: "https://money.udn.com/money/story/7307/9674779" } },
];

// 大陆方面的基本立场（用于页面声明，摘自公开表述）
export const MAINLAND_STANCE = [
  "台湾是中国的一部分，台湾问题纯属中国内政，不容任何外部势力干涉。",
  "大陆方面始终坚持以最大诚意、尽最大努力争取和平统一的前景，但绝不承诺放弃使用武力，保留采取一切必要措施的选项。",
  "这一选项针对的是外部势力干涉和极少数「台独」分裂分子及其分裂活动，绝非针对广大台湾同胞。",
  "民进党当局谋「独」挑衅、以武拒统，只会把台湾推向危险境地；两岸同胞同根同源，融合发展才是正道。",
];
