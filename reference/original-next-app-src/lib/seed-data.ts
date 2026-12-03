// 示例数据：基于公开报道整理，所有坐标均为近似位置，请以后续人工/其他 AI 核实为准。
// confidence: confirmed(官方/多源确认) | reported(媒体报道) | unverified(待核实)

export type SiteSeed = {
  slug: string;
  name: string;
  nameEn?: string;
  affiliation: "TW" | "US" | "JP";
  type: string;
  region?: string;
  lat: number;
  lng: number;
  line?: [number, number][];
  summary: string;
  details?: string;
  status?: string;
  confidence?: string;
  sourceUrl?: string;
};

const APPROX = "（坐标为公开地图近似位置，非精确营区边界）";

export const SITES: SiteSeed[] = [
  // ---------------- 台湾：空军基地 ----------------
  { slug: "chiayi-ab", name: "嘉义空军基地", nameEn: "Chiayi Air Base", affiliation: "TW", type: "airbase", region: "嘉义", lat: 23.4618, lng: 120.3928, summary: "台湾南部重要战斗机基地，驻有 F-16V 联队。", details: "空军第4战术战斗机联队驻地，F-16A/B 已升级为 F-16V (Block 20 升级型)。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "hualien-ab", name: "花莲空军基地 (含佳山基地)", nameEn: "Hualien / Chiashan Air Base", affiliation: "TW", type: "airbase", region: "花莲", lat: 24.0231, lng: 121.6176, summary: "东部战略纵深基地，佳山基地以山体地下机库闻名。", details: "东部是遭受第一波打击后保存战力的关键，基地设有山洞机库。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "cck-ab", name: "清泉岗空军基地", nameEn: "Ching Chuan Kang Air Base", affiliation: "TW", type: "airbase", region: "台中", lat: 24.2647, lng: 120.6208, summary: "中部主力基地，驻有经国号 (IDF) 战机。", details: "空军第427战术战斗机联队驻地，同时为军民合用机场。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "tainan-ab", name: "台南空军基地", nameEn: "Tainan Air Base", affiliation: "TW", type: "airbase", region: "台南", lat: 22.9500, lng: 120.2056, summary: "台南基地，驻有 IDF 战机。", details: "空军第443战术混合联队驻地。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "hsinchu-ab", name: "新竹空军基地", nameEn: "Hsinchu Air Base", affiliation: "TW", type: "airbase", region: "新竹", lat: 24.8187, lng: 120.9328, summary: "幻象 2000-5 战斗机驻地。", details: "空军第2战术战斗机联队驻地。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "chihhang-ab", name: "志航空军基地", nameEn: "Chihhang Air Base", affiliation: "TW", type: "airbase", region: "台东", lat: 22.7547, lng: 121.1017, summary: "东南部空军基地，东部纵深的重要节点。", details: "驻军与机型待补充。" + APPROX, status: "现役", confidence: "reported" },

  // ---------------- 台湾：海军 / 防卫部 ----------------
  { slug: "zuoying-naval", name: "左营海军基地", nameEn: "Zuoying Naval Base", affiliation: "TW", type: "naval", region: "高雄", lat: 22.6847, lng: 120.2892, summary: "海军舰队指挥部、潜艇及主力水面舰艇母港，海军陆战队指挥部所在。", details: "海军主要军港，海鲲号潜舰后续试验与部署的预期地点之一。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "suao-naval", name: "苏澳海军基地", nameEn: "Suao Naval Base", affiliation: "TW", type: "naval", region: "宜兰", lat: 24.5964, lng: 121.866, summary: "东部主要海军基地，扼守台湾东北海域。", details: "具体编制待补充。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "penghu-magong", name: "澎湖马公 / 澎湖防卫指挥部", nameEn: "Penghu Defense Command (Magong)", affiliation: "TW", type: "island", region: "澎湖", lat: 23.5697, lng: 119.5619, summary: "台湾海峡中段的天然屏障，兼具海空基地与防卫部。", details: "澎湖防卫指挥部驻地；马公港同时具备海军设施。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "kinmen-defense", name: "金门防卫指挥部", nameEn: "Kinmen Defense Command", affiliation: "TW", type: "island", region: "金门", lat: 24.4493, lng: 118.3767, summary: "距厦门最近的前线外岛，距离不足 10 公里。", details: "设有地下坑道和岸防工事。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "matsu-defense", name: "马祖防卫指挥部", nameEn: "Matsu Defense Command", affiliation: "TW", type: "island", region: "连江", lat: 26.1597, lng: 119.9511, summary: "福建沿海前线外岛，南竿为指挥中心。", details: APPROX, status: "现役", confidence: "confirmed" },
  { slug: "dongyin", name: "东引", nameEn: "Dongyin", affiliation: "TW", type: "island", region: "连江", lat: 26.3667, lng: 120.4917, summary: "马祖北端前哨岛屿，常被报道部署岸基反舰导弹。", details: "部署内容多为媒体报道，需核实。" + APPROX, status: "现役", confidence: "unverified" },

  // ---------------- 台湾：陆军 / 指挥 / 雷达 / 导弹 ----------------
  { slug: "longtan-army", name: "龙潭 (陆军司令部及航特部)", nameEn: "Longtan Army HQ", affiliation: "TW", type: "army", region: "桃园", lat: 24.8636, lng: 121.215, summary: "陆军司令部及陆军航空特战指挥部所在，扼守桃园—台北门户。", details: "阿帕奇 AH-64E 等陆航部队驻地。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "hukou-armor", name: "湖口 (装甲兵训练指挥部)", nameEn: "Hukou Armor Base", affiliation: "TW", type: "army", region: "新竹", lat: 24.9, lng: 121.045, summary: "陆军装甲兵训练与装甲部队驻地，M1A2T 的预期接装/训练地点。", details: "M1A2T 到货后的具体配属待持续核实。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "hengshan-cp", name: "衡山指挥所 (联合作战指挥)", nameEn: "Hengshan Command Post", affiliation: "TW", type: "hq", region: "台北", lat: 25.085, lng: 121.545, summary: "国防部联合作战指挥中心，战时全军指挥节点。", details: "位置依公开报道标注，仅示意。", status: "现役", confidence: "unverified" },
  { slug: "leshan-radar", name: "乐山雷达站 (战略预警雷达)", nameEn: "Leshan Radar Station", affiliation: "TW", type: "radar", region: "新竹尖石", lat: 24.62, lng: 121.17, summary: "海拔近 2,700 米的远程预警雷达，可对大陆深处导弹/飞机活动进行早期预警。", details: "AN/FPS-115 型 PAVE PAWS 预警雷达，2013 年启用，对反导预警至关重要。位置为近似。", status: "现役", confidence: "confirmed" },
  { slug: "jiupeng-missile", name: "九鹏导弹基地", nameEn: "Jiupeng Missile Base", affiliation: "TW", type: "missile", region: "屏东", lat: 22.2, lng: 120.88, summary: "国防单位导弹试射与训练基地，天弓、雄风等导弹试射常于此举行。", details: "中山科学研究院与陆海空军导弹试射基地之一。" + APPROX, status: "现役", confidence: "confirmed" },

  // ---------------- 台湾：防线（示意） ----------------
  { slug: "line-north", name: "北部滩岸防线 (淡水—观音—新竹)", affiliation: "TW", type: "defense_line", region: "新北/桃园/新竹", lat: 25.05, lng: 121.15, line: [[121.43, 25.17], [121.37, 25.12], [121.2, 25.08], [121.1, 25.04], [121.03, 24.99], [120.93, 24.85]], summary: "靠近台北的关键滩岸预判登陆区，示意防线。", details: "公开分析常将淡水河口、林口、桃园观音与新竹沿海视为靠近首都的重要登陆预判区。此线为人工示意，不代表实际防御工事位置。", status: "示意", confidence: "unverified" },
  { slug: "line-central", name: "中部滩岸防线 (台中港—彰化沿海)", affiliation: "TW", type: "defense_line", region: "台中/彰化", lat: 24.15, lng: 120.45, line: [[120.5, 24.3], [120.42, 24.15], [120.35, 24.05], [120.31, 23.92]], summary: "台中港及彰化沿海，是公开分析中常见的预判登陆方向。", details: "此线为人工示意，不代表实际防御工事位置。", status: "示意", confidence: "unverified" },
  { slug: "line-south", name: "南部滩岸防线 (台南—高雄)", affiliation: "TW", type: "defense_line", region: "台南/高雄", lat: 22.9, lng: 120.15, line: [[120.07, 23.15], [120.12, 23.0], [120.18, 22.85], [120.26, 22.65]], summary: "台南—高雄沿海，连接左营军港与南部空军基地。", details: "此线为人工示意，不代表实际防御工事位置。", status: "示意", confidence: "unverified" },
  { slug: "line-east", name: "东部纵深通道 (苏澳—花莲)", affiliation: "TW", type: "defense_line", region: "宜兰/花莲", lat: 24.3, lng: 121.75, line: [[121.87, 24.6], [121.75, 24.3], [121.62, 23.98]], summary: "东海岸狭窄通道，花莲/佳山基地是空军战力保存关键。", details: "此线为人工示意，不代表实际防御工事位置。", status: "示意", confidence: "unverified" },

  // ---------------- 美军：日本 ----------------
  { slug: "kadena", name: "嘉手纳空军基地", nameEn: "Kadena Air Base", affiliation: "US", type: "airbase", region: "冲绳", lat: 26.3516, lng: 127.7692, summary: "美军在西太平洋最大的空军基地，距台湾约 600 公里。", details: "第18联队驻地，是美军空中力量在第一岛链的核心节点。", status: "现役", confidence: "confirmed" },
  { slug: "futenma", name: "普天间海军陆战队航空站", nameEn: "MCAS Futenma", affiliation: "US", type: "airbase", region: "冲绳", lat: 26.2742, lng: 127.756, summary: "美海军陆战队航空基地，MV-22 等机型驻地。", details: "宜野湾市中心，搬迁至边野古的计划仍在推进。", status: "现役", confidence: "confirmed" },
  { slug: "camp-hansen", name: "汉森营 (第12海军陆战濒海团)", nameEn: "Camp Hansen (12th MLR)", affiliation: "US", type: "army", region: "冲绳", lat: 26.4833, lng: 127.9, summary: "2023 年底组建的海军陆战队第12濒海团所在地，主打岛链分散作战。", details: "濒海团配备 NMESIS 等远程反舰火力。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "yokosuka", name: "横须贺海军基地", nameEn: "Fleet Activities Yokosuka", affiliation: "US", type: "naval", region: "神奈川", lat: 35.2904, lng: 139.67, summary: "美第7舰队司令部，前沿部署航母母港。", details: "美军在海外唯一的前沿部署航母母港。", status: "现役", confidence: "confirmed" },
  { slug: "sasebo-us", name: "佐世保美海军基地", nameEn: "Fleet Activities Sasebo", affiliation: "US", type: "naval", region: "长崎", lat: 33.1597, lng: 129.7232, summary: "两栖作战舰艇母港，靠近东海。", details: "两栖攻击舰等驻扎。", status: "现役", confidence: "confirmed" },
  { slug: "yokota", name: "横田空军基地", nameEn: "Yokota Air Base", affiliation: "US", type: "airbase", region: "东京都", lat: 35.7485, lng: 139.3487, summary: "驻日美军司令部与第五空军司令部。", details: "驻日美军正推进升级为联合部队司令部。", status: "现役", confidence: "confirmed" },
  { slug: "misawa", name: "三泽空军基地", nameEn: "Misawa Air Base", affiliation: "US", type: "airbase", region: "青森", lat: 40.7032, lng: 141.3686, summary: "驻有 F-16 及电子战/情报单位。", details: "日美共用基地。", status: "现役", confidence: "confirmed" },
  { slug: "iwakuni", name: "岩国海兵队航空站", nameEn: "MCAS Iwakuni", affiliation: "US", type: "airbase", region: "山口", lat: 34.1439, lng: 132.2356, summary: "F-35B 和第5航母航空联队舰载机陆上基地。", details: "据报道 2025 年演习中曾临时部署“堤丰”导弹系统（待核实）。", status: "现役", confidence: "confirmed" },

  // ---------------- 美军：朝鲜半岛 / 关岛 / 菲律宾 ----------------
  { slug: "osan", name: "乌山空军基地", nameEn: "Osan Air Base", affiliation: "US", type: "airbase", region: "韩国", lat: 37.0906, lng: 127.0296, summary: "驻韩美军空军核心基地。", details: "第51战斗机联队驻地。", status: "现役", confidence: "confirmed" },
  { slug: "kunsan", name: "群山空军基地", nameEn: "Kunsan Air Base", affiliation: "US", type: "airbase", region: "韩国", lat: 35.9038, lng: 126.6158, summary: "“狼群”第8战斗机联队所在，F-16 战机驻地。", details: "靠近黄海。", status: "现役", confidence: "confirmed" },
  { slug: "humphreys", name: "汉弗莱斯营", nameEn: "Camp Humphreys", affiliation: "US", type: "army", region: "韩国", lat: 36.9628, lng: 127.0309, summary: "驻韩美军司令部，海外最大美军基地之一。", details: "第八集团军与美韩联合司令部所在。", status: "现役", confidence: "confirmed" },
  { slug: "andersen", name: "安德森空军基地", nameEn: "Andersen AFB (Guam)", affiliation: "US", type: "airbase", region: "关岛", lat: 13.584, lng: 144.93, summary: "第二岛链核心空军基地，B-52/B-1/B-2 轮换部署地。", details: "距台湾约 2,700 公里。", status: "现役", confidence: "confirmed" },
  { slug: "guam-naval", name: "关岛海军基地", nameEn: "Naval Base Guam", affiliation: "US", type: "naval", region: "关岛", lat: 13.4319, lng: 144.657, summary: "潜艇与水面舰艇前沿补给基地。", details: "有攻击核潜艇常驻。", status: "现役", confidence: "confirmed" },
  { slug: "basa-ab", name: "巴萨空军基地 (EDCA)", nameEn: "Basa Air Base", affiliation: "US", type: "airbase", region: "菲律宾", lat: 14.9967, lng: 120.4933, summary: "美菲《加强防务合作协议》(EDCA) 场地之一。", details: "位于吕宋岛中部。", status: "EDCA", confidence: "confirmed" },
  { slug: "lal-lo", name: "拉瑙机场 (EDCA 新增)", nameEn: "Lal-lo Airport", affiliation: "US", type: "airbase", region: "菲律宾卡加延", lat: 18.1, lng: 121.67, summary: "2023 年新增 EDCA 场地，位于吕宋岛北端，隔巴士海峡与台湾相望。", details: "距台湾南端仅数百公里。" + APPROX, status: "EDCA", confidence: "confirmed" },
  { slug: "bautista-ab", name: "安东尼奥·包蒂斯塔空军基地 (巴拉望)", nameEn: "Antonio Bautista Air Base", affiliation: "US", type: "airbase", region: "菲律宾巴拉望", lat: 9.7425, lng: 118.7588, summary: "面向南海的 EDCA 场地。", details: "靠近南沙海域。", status: "EDCA", confidence: "confirmed" },
  { slug: "batanes", name: "巴丹群岛 (演习临时部署)", nameEn: "Batanes", affiliation: "US", type: "island", region: "菲律宾", lat: 20.45, lng: 121.97, summary: "巴士海峡咽喉，2025 年“肩并肩”演习中被报道临时部署 NMESIS。", details: "距台湾最南端不足 200 公里。部署为演习临时性质，需持续核实。", status: "演习", confidence: "reported" },

  // ---------------- 日本自卫队 ----------------
  { slug: "yonaguni", name: "与那国驻屯地", nameEn: "Yonaguni Garrison", affiliation: "JP", type: "garrison", region: "冲绳", lat: 24.4667, lng: 122.99, summary: "日本最西端，距台湾约 110 公里，部署沿岸监视队与电子战部队。", details: "2016 年成立沿岸监视队，计划增设电子战与防空部队。" + APPROX, status: "现役/扩建", confidence: "confirmed" },
  { slug: "ishigaki", name: "石垣驻屯地", nameEn: "Ishigaki Garrison", affiliation: "JP", type: "garrison", region: "冲绳", lat: 24.43, lng: 124.19, summary: "2023 年启用，部署地对舰、地对空导弹部队。", details: "石垣警备队部署，防空与反舰能力。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "miyako", name: "宫古岛驻屯地", nameEn: "Miyako Garrison", affiliation: "JP", type: "garrison", region: "冲绳", lat: 24.77, lng: 125.33, summary: "2019 年启用，宫古海峡的重要节点。", details: "警备队、导弹部队。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "amami", name: "奄美驻屯地", nameEn: "Amami Garrison", affiliation: "JP", type: "garrison", region: "鹿儿岛", lat: 28.4, lng: 129.56, summary: "2019 年启用，西南诸岛防卫链北端。", details: "警备队及导弹部队。" + APPROX, status: "现役", confidence: "reported" },
  { slug: "naha", name: "那霸基地 / 那霸驻屯地", nameEn: "Naha AB / Camp Naha", affiliation: "JP", type: "airbase", region: "冲绳", lat: 26.1958, lng: 127.6459, summary: "航空自卫队西南航空方面队与第9航空团驻地，陆自第15旅驻地邻近。", details: "F-15J 战斗机应对周边空域，陆自第15旅负责西南岛屿防卫。", status: "现役", confidence: "confirmed" },
  { slug: "nyutabaru", name: "新田原基地", nameEn: "Nyutabaru Air Base", affiliation: "JP", type: "airbase", region: "宫崎", lat: 32.0836, lng: 131.4519, summary: "F-35B 部署计划基地。", details: "航空自卫队 F-35B 将首批部署于此。", status: "现役/升级", confidence: "reported" },
  { slug: "kengun", name: "健军驻屯地 (熊本)", nameEn: "Camp Kengun (Kumamoto)", affiliation: "JP", type: "army", region: "熊本", lat: 32.8, lng: 130.77, summary: "远程能力12式地对舰导弹（改）计划最早部署地点之一。", details: "以公开计划为准，需随官方发布更新。" + APPROX, status: "计划/部署中", confidence: "reported" },
  { slug: "mageshima", name: "马毛岛", nameEn: "Mageshima", affiliation: "JP", type: "island", region: "鹿儿岛", lat: 30.75, lng: 130.98, summary: "新建自卫队基地，兼作美军舰载机着陆训练场（FCLP）。", details: "基地建设中。" + APPROX, status: "建设中", confidence: "reported" },
  { slug: "yokosuka-jmsdf", name: "横须贺 (自卫舰队司令部)", nameEn: "JMSDF Self Defense Fleet HQ (Yokosuka)", affiliation: "JP", type: "naval", region: "神奈川", lat: 35.3, lng: 139.65, summary: "海上自卫队自卫舰队司令部，出云级、宙斯盾舰母港之一。", details: "与美海军共用港区。" + APPROX, status: "现役", confidence: "confirmed" },
  { slug: "sasebo-jmsdf", name: "佐世保 (海自佐世保地方队 / 水陆机动团)", nameEn: "JMSDF Sasebo", affiliation: "JP", type: "naval", region: "长崎", lat: 33.17, lng: 129.72, summary: "海自佐世保地方队，陆自水陆机动团驻于邻近的相浦驻屯地。", details: APPROX, status: "现役", confidence: "reported" },
  { slug: "kure", name: "吴 (海自吴地方队)", nameEn: "JMSDF Kure", affiliation: "JP", type: "naval", region: "广岛", lat: 34.239, lng: 132.556, summary: "潜艇和护卫舰重要基地。", details: APPROX, status: "现役", confidence: "reported" },
  { slug: "maizuru", name: "舞鹤 (海自舞鹤地方队)", nameEn: "JMSDF Maizuru", affiliation: "JP", type: "naval", region: "京都", lat: 35.48, lng: 135.37, summary: "日本海侧主要海自基地。", details: APPROX, status: "现役", confidence: "reported" },
];

export type UnitSeed = {
  site: string;
  name: string;
  nameEn?: string;
  affiliation: "TW" | "US" | "JP";
  branch: string;
  echelon: string;
  strength?: string;
  equipmentSummary?: string;
  notes?: string;
  confidence?: string;
};

export const UNITS: UnitSeed[] = [
  { site: "chiayi-ab", name: "空军第4战术战斗机联队", nameEn: "4th Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "F-16V", notes: "F-16A/B 升级为 F-16V 后的主力联队之一。", confidence: "confirmed" },
  { site: "hualien-ab", name: "空军第401战术混合联队", nameEn: "401st Tactical Composite Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "F-16V", notes: "东部战力保存的关键部队。", confidence: "confirmed" },
  { site: "cck-ab", name: "空军第427战术战斗机联队", nameEn: "427th Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "IDF 经国号", confidence: "confirmed" },
  { site: "tainan-ab", name: "空军第443战术混合联队", nameEn: "443rd Tactical Composite Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "IDF 经国号 / AJT 教练机", confidence: "reported" },
  { site: "hsinchu-ab", name: "空军第2战术战斗机联队", nameEn: "2nd Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "幻象 2000-5", confidence: "confirmed" },
  { site: "zuoying-naval", name: "海军舰队指挥部", nameEn: "ROC Navy Fleet Command", affiliation: "TW", branch: "海军", echelon: "司令部", equipmentSummary: "水面舰艇、潜艇、两栖舰", notes: "具体舰艇编成待补充。", confidence: "confirmed" },
  { site: "zuoying-naval", name: "海军陆战队指挥部", nameEn: "ROC Marine Corps Command", affiliation: "TW", branch: "海军陆战队", echelon: "司令部", equipmentSummary: "两栖装甲车、岸防", notes: "下辖多个陆战旅，细节待补充。", confidence: "confirmed" },
  { site: "penghu-magong", name: "澎湖防卫指挥部", nameEn: "Penghu Defense Command", affiliation: "TW", branch: "陆军", echelon: "防卫部", confidence: "confirmed" },
  { site: "kinmen-defense", name: "金门防卫指挥部", nameEn: "Kinmen Defense Command", affiliation: "TW", branch: "陆军", echelon: "防卫部", confidence: "confirmed" },
  { site: "matsu-defense", name: "马祖防卫指挥部", nameEn: "Matsu Defense Command", affiliation: "TW", branch: "陆军", echelon: "防卫部", confidence: "confirmed" },
  { site: "longtan-army", name: "陆军司令部", nameEn: "ROC Army Command HQ", affiliation: "TW", branch: "陆军", echelon: "司令部", confidence: "confirmed" },
  { site: "longtan-army", name: "陆军航空特战指挥部", nameEn: "Army Aviation & Special Forces Command", affiliation: "TW", branch: "陆军", echelon: "指挥部", equipmentSummary: "AH-64E、UH-60M、OH-58D、特战部队", confidence: "confirmed" },
  { site: "hukou-armor", name: "陆军装甲兵训练指挥部", nameEn: "Armor Training Command", affiliation: "TW", branch: "陆军", echelon: "指挥部", equipmentSummary: "M60A3、CM-11、M1A2T (训练/接装)", confidence: "reported" },
  { site: "hengshan-cp", name: "国防部联合作战指挥中心", nameEn: "Joint Operations Command Center", affiliation: "TW", branch: "联合", echelon: "指挥中心", confidence: "unverified" },

  { site: "kadena", name: "第18联队", nameEn: "18th Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "F-15C/D (逐步退役)、KC-135、E-3、轮换战机", notes: "近年有 F-15EX 等新机型换装与轮换部署计划。", confidence: "reported" },
  { site: "yokosuka", name: "第7舰队", nameEn: "U.S. 7th Fleet", affiliation: "US", branch: "海军", echelon: "舰队", equipmentSummary: "前沿部署航母打击群、宙斯盾驱逐舰", confidence: "confirmed" },
  { site: "yokota", name: "驻日美军司令部 / 第五空军", nameEn: "USFJ / 5th Air Force", affiliation: "US", branch: "联合", echelon: "司令部", notes: "正推进升级为联合部队司令部。", confidence: "confirmed" },
  { site: "camp-hansen", name: "海军陆战队第12濒海团", nameEn: "12th Marine Littoral Regiment", affiliation: "US", branch: "海军陆战队", echelon: "团", equipmentSummary: "NMESIS 反舰导弹、防空、后勤机动", notes: "2023 年 11 月组建，岛链分散作战核心。", confidence: "confirmed" },
  { site: "osan", name: "第51战斗机联队", nameEn: "51st Fighter Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "F-16、A-10", confidence: "confirmed" },
  { site: "kunsan", name: "第8战斗机联队 (“狼群”)", nameEn: "8th Fighter Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "F-16", confidence: "confirmed" },
  { site: "andersen", name: "第36联队", nameEn: "36th Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "轮换部署轰炸机、战斗机、加油机", confidence: "confirmed" },

  { site: "naha", name: "航空自卫队第9航空团", nameEn: "9th Air Wing (JASDF)", affiliation: "JP", branch: "空自", echelon: "航空团", equipmentSummary: "F-15J", notes: "2017 年扩编为两个战斗机中队。", confidence: "confirmed" },
  { site: "naha", name: "陆上自卫队第15旅", nameEn: "15th Brigade (JGSDF)", affiliation: "JP", branch: "陆自", echelon: "旅", notes: "西南诸岛防卫主力之一，计划升级为师。", confidence: "confirmed" },
  { site: "yonaguni", name: "与那国沿岸监视队", nameEn: "Yonaguni Coast Observation Unit", affiliation: "JP", branch: "陆自", echelon: "队", equipmentSummary: "沿岸监视雷达", notes: "2016 年 3 月新编。", confidence: "confirmed" },
  { site: "miyako", name: "宫古警备队", nameEn: "Miyako Garrison Unit", affiliation: "JP", branch: "陆自", echelon: "警备队", equipmentSummary: "03式中SAM、12式地对舰导弹等", confidence: "reported" },
  { site: "ishigaki", name: "石垣警备队", nameEn: "Ishigaki Garrison Unit", affiliation: "JP", branch: "陆自", echelon: "警备队", equipmentSummary: "地对舰、地对空导弹", confidence: "reported" },
  { site: "amami", name: "奄美警备队", nameEn: "Amami Garrison Unit", affiliation: "JP", branch: "陆自", echelon: "警备队", equipmentSummary: "地对舰、地对空导弹", confidence: "reported" },
  { site: "yokosuka-jmsdf", name: "自卫舰队司令部", nameEn: "Self Defense Fleet HQ", affiliation: "JP", branch: "海自", echelon: "司令部", equipmentSummary: "出云级、宙斯盾护卫舰", confidence: "confirmed" },
  { site: "sasebo-jmsdf", name: "陆上自卫队水陆机动团", nameEn: "Amphibious Rapid Deployment Brigade", affiliation: "JP", branch: "陆自", echelon: "旅级", equipmentSummary: "AAV7 两栖装甲车", notes: "驻相浦驻屯地，具备夺回离岛能力。", confidence: "confirmed" },
  { site: "kengun", name: "第5地对舰导弹联队 (健军)", nameEn: "5th Surface-to-Ship Missile Regiment", affiliation: "JP", branch: "陆自", echelon: "联队", equipmentSummary: "12式地对舰导弹（改）", notes: "公开计划为最早部署远程导弹的单位之一，需核实现状。", confidence: "unverified" },
];

export type EquipSeed = {
  slug: string;
  name: string;
  nameEn?: string;
  operator: "TW" | "JP" | "US";
  tier: "conventional" | "special";
  category: string;
  origin?: string;
  manufacturer?: string;
  summary: string;
  impact?: string;
  orderedQty?: number;
  deliveredQty?: number;
  status: string;
  contractDate?: string;
  deliveryWindow?: string;
  valueUsdM?: number;
  confidence?: string;
  sourceUrl?: string;
};

export const EQUIPMENT: EquipSeed[] = [
  // ----- 台湾 常规 -----
  { slug: "f-16v", name: "F-16V Block 70 战斗机", nameEn: "F-16 Block 70", operator: "TW", tier: "conventional", category: "战斗机", origin: "美国", manufacturer: "洛克希德·马丁", summary: "2019 年获批的 66 架新购 F-16 Block 70，是台湾近 30 年来最大规模战机采购。", impact: "补充老旧机队、提升制空与对海打击能力；交付延迟是公开讨论的焦点。", orderedQty: 66, deliveredQty: 0, status: "delayed", contractDate: "2019-08", deliveryWindow: "原计划 2023–2026，延至 2026–2027", valueUsdM: 8000, confidence: "reported" },
  { slug: "m1a2t", name: "M1A2T 艾布拉姆斯主战坦克", nameEn: "M1A2T Abrams", operator: "TW", tier: "conventional", category: "主战坦克", origin: "美国", manufacturer: "通用动力陆地系统", summary: "共 108 辆，分批交付，用于取代老旧 M60A3 / CM-11。", impact: "提升滩头反登陆装甲反击能力，受地形和桥梁承重限制。", orderedQty: 108, deliveredQty: 80, status: "partial", contractDate: "2019-07", deliveryWindow: "2024–2026", valueUsdM: 2000, confidence: "reported" },
  { slug: "ah-64e", name: "AH-64E 阿帕奇攻击直升机", nameEn: "AH-64E Apache Guardian", operator: "TW", tier: "conventional", category: "攻击直升机", origin: "美国", manufacturer: "波音", summary: "30 架，2018 年完成交付，驻于陆军航空特战指挥部。", impact: "滩头及登陆舰艇反装甲/反舰近程火力。", orderedQty: 30, deliveredQty: 30, status: "in_service", contractDate: "2013", deliveryWindow: "2017–2018", valueUsdM: 2500, confidence: "confirmed" },
  { slug: "cm-34", name: "CM-34 云豹八轮甲车", nameEn: "CM-34 Clouded Leopard", operator: "TW", tier: "conventional", category: "装甲车辆", origin: "台湾", manufacturer: "军备局 / 联合船舶", summary: "国造 30mm 机炮型轮式步兵战车，服役于陆军机步部队。", impact: "提升机动与滩岸反击能力。", status: "in_service", confidence: "confirmed" },
  // ----- 台湾 特殊 -----
  { slug: "hcds", name: "鱼叉岸基反舰导弹系统 (HCDS)", nameEn: "Harpoon Coastal Defense System", operator: "TW", tier: "special", category: "岸基反舰导弹", origin: "美国", manufacturer: "波音", summary: "100 具发射车 + 400 枚 RGM-84L-4 鱼叉导弹 + 雷达，配合反登陆作战。", impact: "对海上运输舰队与两栖舰艇构成区域拒止；机动发射可提高生存性。", orderedQty: 100, deliveredQty: 0, status: "ordered", contractDate: "2020-10", deliveryWindow: "2026–2028", valueUsdM: 2370, confidence: "reported" },
  { slug: "himars", name: "M142 海马斯 (HIMARS) 火箭炮", nameEn: "M142 HIMARS", operator: "TW", tier: "special", category: "远程精确火力", origin: "美国", manufacturer: "洛克希德·马丁", summary: "首批 11 具已于 2024 年交付，另有追加；2025 年 12 月再获批大规模追加（详见时间线）。", impact: "具备纵深精准打击能力，对登陆集结及关键节点形成威胁。", orderedQty: 29, deliveredQty: 11, status: "partial", contractDate: "2020-10", deliveryWindow: "2024–2026+", valueUsdM: 436, confidence: "reported" },
  { slug: "patriot-pac3", name: "爱国者-3 防空反导体系", nameEn: "Patriot PAC-3", operator: "TW", tier: "special", category: "防空反导", origin: "美国", manufacturer: "雷神 / 洛马", summary: "高层防空与反弹道导弹主力，与乐山预警雷达联网。", impact: "对抗弹道导弹与高性能战机，保护指挥与基地节点。", status: "in_service", confidence: "confirmed" },
  { slug: "tien-kung-3", name: "天弓三型防空导弹", nameEn: "Tien Kung III", operator: "TW", tier: "special", category: "防空反导", origin: "台湾", manufacturer: "中山科学研究院", summary: "国造中高空防空导弹，具有一定反导能力。", impact: "与 PAC-3 共同构成多层防空；产能与数量是关键。", status: "in_service", confidence: "confirmed" },
  { slug: "hsiung-feng-3", name: "雄风三型超音速反舰导弹", nameEn: "Hsiung Feng III", operator: "TW", tier: "special", category: "反舰导弹", origin: "台湾", manufacturer: "中山科学研究院", summary: "超音速反舰导弹，可舰载或岸基部署。", impact: "对水面舰艇编队形成威胁，是岸基反舰网络的重要一环。", status: "in_service", confidence: "confirmed" },
  { slug: "hsiung-feng-2e", name: "雄二E 对地攻击巡航导弹", nameEn: "Hsiung Feng IIE", operator: "TW", tier: "special", category: "对地巡航导弹", origin: "台湾", manufacturer: "中山科学研究院", summary: "国造对地巡航导弹，射程为公开讨论的重点。", impact: "提供纵深打击选项；具体数量和部署未公开。", status: "in_service", confidence: "reported" },
  { slug: "hai-kun", name: "海鲲号潜舰 (SS-711)", nameEn: "Hai Kun (SS-711)", operator: "TW", tier: "special", category: "潜艇", origin: "台湾", manufacturer: "台湾国际造船 (CSBC)", summary: "首艘国造潜艇，计划后续建造至 8 艘。", impact: "水下拒止与海上交通线威胁；试验延迟影响服役时间。", orderedQty: 1, deliveredQty: 0, status: "delayed", contractDate: "2020-04", deliveryWindow: "试验阶段，交付时间待定", confidence: "confirmed" },
  { slug: "nasams", name: "NASAMS 国家先进地对空导弹系统", nameEn: "NASAMS", operator: "TW", tier: "special", category: "防空反导", origin: "美国/挪威", manufacturer: "雷神 / 康斯堡", summary: "3 套 NASAMS 及雷达等，2024 年 10 月获批。", impact: "加强中低空防空，应对巡航导弹和无人机。", orderedQty: 3, deliveredQty: 0, status: "approved", contractDate: "2024-10", valueUsdM: 1980, confidence: "reported" },
  { slug: "switchblade-altius", name: "神风-300 / ALTIUS-600M 巡飞弹", nameEn: "Switchblade 300 / Altius-600M", operator: "TW", tier: "special", category: "无人系统/巡飞弹", origin: "美国", manufacturer: "AeroVironment / Anduril", summary: "约 720 枚 Switchblade 300 与 291 枚 Altius-600M，2024 年获批。", impact: "低成本机动打击与侦察，适合不对称作战。", orderedQty: 1011, deliveredQty: 0, status: "approved", contractDate: "2024-06", valueUsdM: 360, confidence: "reported" },
  { slug: "mq-9b", name: "MQ-9B 海上卫士无人机", nameEn: "MQ-9B SeaGuardian", operator: "TW", tier: "special", category: "无人系统", origin: "美国", manufacturer: "通用原子", summary: "4 架，用于长时滞空海上监视。", impact: "增强对海上态势感知与目标指示。", orderedQty: 4, deliveredQty: 0, status: "ordered", deliveryWindow: "约 2026", confidence: "unverified" },
  { slug: "pave-paws", name: "乐山 AN/FPS-115 预警雷达", nameEn: "AN/FPS-115 PAVE PAWS", operator: "TW", tier: "special", category: "预警雷达", origin: "美国", manufacturer: "雷神", summary: "远程相控阵预警雷达，用于导弹早期预警。", impact: "为反导和空防预警提供关键时间窗口，战时将是优先打击目标。", status: "in_service", confidence: "confirmed" },

  // ----- 日本 -----
  { slug: "jp-tomahawk", name: "战斧巡航导弹 (日本)", nameEn: "Tomahawk (Japan)", operator: "JP", tier: "special", category: "巡航导弹", origin: "美国", manufacturer: "雷神", summary: "2023 年美方批准向日本出售最多 400 枚，用于“反击能力”。", impact: "使日本具备对敌方纵深目标的打击能力，将改变区域战略平衡。", orderedQty: 400, deliveredQty: 0, status: "ordered", contractDate: "2023-11", deliveryWindow: "2025 财年起", valueUsdM: 2350, confidence: "confirmed" },
  { slug: "jp-type12", name: "12式地对舰导弹（改）", nameEn: "Type 12 SSM (Improved)", operator: "JP", tier: "special", category: "远程反舰/对地", origin: "日本", manufacturer: "三菱重工", summary: "射程大幅延伸的国产远程导弹，计划陆基、舰载、机载化。", impact: "覆盖西南诸岛周边海域，具备反击能力。", status: "ordered", deliveryWindow: "2025 财年起陆续部署", confidence: "reported" },
  { slug: "jp-f35", name: "F-35A/B 战斗机 (日本)", nameEn: "F-35A/B (JASDF)", operator: "JP", tier: "conventional", category: "战斗机", origin: "美国", manufacturer: "洛克希德·马丁", summary: "计划采购约 147 架 (105 架 A 型 + 42 架 B 型)，B 型用于出云级改装。", impact: "提升第五代战机数量与西南方向防空能力。", orderedQty: 147, status: "partial", confidence: "reported" },
  { slug: "jp-izumo", name: "出云级直升机驱逐舰 (F-35B 改装)", nameEn: "Izumo-class", operator: "JP", tier: "conventional", category: "水面舰艇", origin: "日本", manufacturer: "JMU", summary: "出云号、加贺号改装后可起降 F-35B，实质具备轻型航母能力。", impact: "拓展海空机动打击半径。", status: "in_service", confidence: "confirmed" },
  { slug: "jp-asev", name: "宙斯盾系统搭载舰 (ASEV)", nameEn: "Aegis System Equipped Vessels", operator: "JP", tier: "special", category: "水面舰艇", origin: "日本", manufacturer: "JMU / 三菱", summary: "计划建造两艘，以补充陆基宙斯盾取消后的防空反导。", impact: "反导与海上防空，对岛链海域作战意义重大。", orderedQty: 2, deliveredQty: 0, status: "planned", deliveryWindow: "约 2027–2028", confidence: "reported" },

  // ----- 美军 -----
  { slug: "us-typhon", name: "“堤丰”中程能力系统 (MRC)", nameEn: "Typhon Mid-Range Capability", operator: "US", tier: "special", category: "中程导弹", origin: "美国", manufacturer: "洛克希德·马丁", summary: "可发射战斧与标准-6 导弹，已在菲律宾、日本演习中部署。", impact: "使美军在岛链上具备陆基中程打击/防空能力。", status: "in_service", confidence: "reported" },
  { slug: "us-nmesis", name: "NMESIS 海军陆战队远征舰艇拦截系统", nameEn: "NMESIS", operator: "US", tier: "special", category: "岸基反舰", origin: "美国", manufacturer: "安杜里尔 / 柯林斯", summary: "无人驾驶发射车搭载 NSM 反舰导弹，已在巴丹群岛、冲绳演练。", impact: "岛链机动反舰，威胁海上航线与舰艇编队。", status: "in_service", confidence: "reported" },
];

export type DeploySeed = { equipment: string; site: string; quantity?: number; asOf?: string; note?: string; confidence?: string };

export const DEPLOYMENTS: DeploySeed[] = [
  { equipment: "f-16v", site: "chiayi-ab", asOf: "2023", note: "升级型 F-16V (非新购 Block 70)。新购 Block 70 抵台后的配属待核实。", confidence: "reported" },
  { equipment: "f-16v", site: "hualien-ab", asOf: "2023", note: "升级型 F-16V；新购 Block 70 预计优先配属部队待核实。", confidence: "reported" },
  { equipment: "m1a2t", site: "hukou-armor", asOf: "2024-12", quantity: 38, note: "首批 38 辆抵台，接装/训练地点依公开报道。", confidence: "reported" },
  { equipment: "ah-64e", site: "longtan-army", asOf: "2018", quantity: 30, note: "陆军航空特战指挥部（部分单位分散驻地）。", confidence: "reported" },
  { equipment: "hsiung-feng-3", site: "dongyin", asOf: "2017", note: "媒体报道有岸基部署，需持续核实。", confidence: "unverified" },
  { equipment: "hsiung-feng-3", site: "penghu-magong", note: "舰载与岸基部署均有公开报道。", confidence: "unverified" },
  { equipment: "hai-kun", site: "zuoying-naval", asOf: "2025", note: "预计部署于左营潜艇基地，仍在海试。", confidence: "reported" },
  { equipment: "tien-kung-3", site: "jiupeng-missile", note: "试射基地，并非作战部署点。", confidence: "confirmed" },
  { equipment: "pave-paws", site: "leshan-radar", asOf: "2013", quantity: 1, note: "2013 年启用，位于海拔约 2,700 米山顶。", confidence: "confirmed" },
  { equipment: "himars", site: "longtan-army", asOf: "2024", note: "待补充；接装部队与驻地未官方公开。", confidence: "unverified" },
  { equipment: "us-nmesis", site: "batanes", asOf: "2025-04", note: "“肩并肩”演习期间被报道临时部署。", confidence: "reported" },
  { equipment: "us-nmesis", site: "camp-hansen", note: "第12濒海团装备方向。", confidence: "reported" },
  { equipment: "us-typhon", site: "iwakuni", asOf: "2025-09", note: "日美联合演习期间被报道临时部署。", confidence: "unverified" },
  { equipment: "jp-type12", site: "kengun", asOf: "2026-03", note: "计划最早部署地点之一。", confidence: "reported" },
  { equipment: "jp-f35", site: "nyutabaru", note: "F-35B 计划部署基地。", confidence: "reported" },
  { equipment: "jp-izumo", site: "yokosuka-jmsdf", note: "出云级母港之一。", confidence: "reported" },
];

export type DeliverySeed = { equipment: string; date: string; qty?: number; note?: string };

export const DELIVERIES: DeliverySeed[] = [
  { equipment: "m1a2t", date: "2024-12", qty: 38, note: "第一批抵台。" },
  { equipment: "m1a2t", date: "2025-07", qty: 42, note: "第二批抵台（累计 80 辆）。" },
  { equipment: "himars", date: "2024", qty: 11, note: "首批 11 具交付，较原计划提前。" },
  { equipment: "ah-64e", date: "2018", qty: 30, note: "30 架完成交付。" },
  { equipment: "f-16v", date: "2025-03", qty: 1, note: "首架 F-16 Block 70 在美国举行交机仪式；抵台时间待核实。" },
];

export type EventSeed = {
  date: string;
  country: "TW" | "US" | "JP" | "CN";
  kind: string;
  title: string;
  summary?: string;
  actor?: string;
  importance?: number;
  site?: string;
  confidence?: string;
  sourceUrl?: string;
};

export const EVENTS: EventSeed[] = [
  // 2016
  { date: "2016-01-16", country: "TW", kind: "policy", title: "蔡英文当选，民进党首次完全执政", actor: "台湾", importance: 2, confidence: "confirmed" },
  { date: "2016-03-28", country: "JP", kind: "deployment", title: "与那国沿岸监视队新编", summary: "日本最西端岛屿部署陆自监视部队，开启西南诸岛防卫部署。", actor: "陆上自卫队", importance: 2, site: "yonaguni", confidence: "confirmed" },
  { date: "2016-03-29", country: "JP", kind: "policy", title: "日本新安保相关法施行", summary: "解禁有限度集体自卫权，“存亡危机事态”概念进入法律。", actor: "日本政府", importance: 3, confidence: "confirmed" },
  { date: "2016-05-20", country: "TW", kind: "statement", title: "蔡英文发表就职演说", summary: "表示将依据中华民国现行宪政体制和两岸关系条例处理两岸事务。", actor: "蔡英文", importance: 3, confidence: "confirmed" },
  { date: "2016-12-02", country: "US", kind: "statement", title: "特朗普（当选总统）与蔡英文通话", summary: "1979 年中美建交以来美国当选总统与台湾领导人首次公开通话。", actor: "特朗普 / 蔡英文", importance: 3, confidence: "confirmed" },
  // 2017
  { date: "2017-03-16", country: "TW", kind: "policy", title: "台湾发布 2017 年四年期国防总检讨 (QDR)", summary: "提出“防卫固守、重层吓阻”战略思路。", actor: "台湾国防部", importance: 2, confidence: "confirmed" },
  { date: "2017-06-29", country: "US", kind: "arms_sale", title: "特朗普政府首次对台军售，约 14.2 亿美元", summary: "含预警雷达、鱼叉导弹、标准-2 等多项装备与技术支持。", actor: "美国国务院", importance: 2, confidence: "confirmed" },
  // 2018
  { date: "2018-03-16", country: "US", kind: "policy", title: "美国《台湾旅行法》签署生效", summary: "鼓励美台各级官员互访。", actor: "美国国会/总统", importance: 2, confidence: "confirmed", sourceUrl: "https://en.wikipedia.org/wiki/Taiwan_Travel_Act" },
  { date: "2018-12-18", country: "JP", kind: "policy", title: "日本发布新《防卫计划大纲》", summary: "提出“跨域防卫”，批准出云级改装 F-35B。", actor: "日本政府", importance: 3, confidence: "confirmed" },
  // 2019
  { date: "2019-01-02", country: "CN", kind: "statement", title: "习近平发表《告台湾同胞书》40 周年讲话", summary: "提出探索“一国两制”台湾方案，不承诺放弃使用武力。", actor: "习近平", importance: 3, confidence: "confirmed" },
  { date: "2019-03-26", country: "JP", kind: "deployment", title: "奄美、宫古岛陆自驻屯地新编", summary: "西南诸岛部署扩展。", actor: "陆上自卫队", importance: 2, site: "miyako", confidence: "confirmed" },
  { date: "2019-07-08", country: "US", kind: "arms_sale", title: "美国批准 108 辆 M1A2T 坦克、250 枚毒刺等对台军售", summary: "总额约 22 亿美元。", actor: "美国国务院", importance: 3, confidence: "confirmed" },
  { date: "2019-08-20", country: "US", kind: "arms_sale", title: "美国批准向台湾出售 66 架 F-16 Block 70 战斗机", summary: "总额约 80 亿美元，为 1992 年以来最大规模对台战机军售。", actor: "美国国务院", importance: 3, confidence: "confirmed" },
  // 2020
  { date: "2020-01-11", country: "TW", kind: "policy", title: "蔡英文连任", actor: "台湾", importance: 2, confidence: "confirmed" },
  { date: "2020-03-26", country: "US", kind: "policy", title: "美国《台北法案》(TAIPEI Act) 签署", summary: "支持台湾国际空间，要求政府评估对与台断交国的援助。", actor: "美国国会/总统", importance: 2, confidence: "confirmed" },
  { date: "2020-04-24", country: "TW", kind: "military", title: "台湾潜舰国造案签约（海鲲号）", summary: "海军与台湾国际造船公司签约建造首艘原型潜舰。", actor: "台湾海军", importance: 2, site: "zuoying-naval", confidence: "reported" },
  { date: "2020-10-21", country: "US", kind: "arms_sale", title: "美国批准 HIMARS、SLAM-ER 等对台军售", summary: "含 11 具 HIMARS、64 枚 ATACMS、135 枚 SLAM-ER 等，约 18 亿美元。", actor: "美国国务院", importance: 3, confidence: "reported" },
  { date: "2020-10-26", country: "US", kind: "arms_sale", title: "美国批准鱼叉岸防系统 (HCDS) 对台军售", summary: "100 具发射车、400 枚导弹，约 23.7 亿美元。", actor: "美国国务院", importance: 3, confidence: "confirmed" },
  { date: "2020-12-27", country: "US", kind: "policy", title: "美国《台湾保证法》(Taiwan Assurance Act) 签署", summary: "要求国务院定期审查对台交往指南。", actor: "美国国会/总统", importance: 2, confidence: "reported" },
  // 2021
  { date: "2021-04-16", country: "JP", kind: "statement", title: "日美首脑联合声明提及台湾海峡", summary: "自 1969 年以来首次在日美首脑联合声明中明确强调台湾海峡和平稳定的重要性。", actor: "菅义伟 / 拜登", importance: 3, confidence: "confirmed" },
  { date: "2021-07-05", country: "JP", kind: "statement", title: "麻生太郎称台湾有事可能构成“存亡危机事态”", actor: "麻生太郎", importance: 2, confidence: "reported" },
  { date: "2021-07-13", country: "JP", kind: "policy", title: "日本防卫白皮书强调“台湾局势稳定”", summary: "首次写入台湾局势稳定对日本安全及国际社会稳定极为重要。", actor: "日本防卫省", importance: 2, confidence: "confirmed" },
  { date: "2021-12-01", country: "JP", kind: "statement", title: "安倍晋三：“台湾有事就是日本有事”", actor: "安倍晋三", importance: 3, confidence: "confirmed" },
  // 2022
  { date: "2022-01-01", country: "TW", kind: "policy", title: "全民防卫动员署成立", summary: "整合后备与全民防卫动员事务。", actor: "台湾", importance: 2, confidence: "confirmed" },
  { date: "2022-08-02", country: "US", kind: "statement", title: "美国众议院议长佩洛西访问台湾", actor: "佩洛西", importance: 3, confidence: "confirmed" },
  { date: "2022-08-04", country: "CN", kind: "exercise", title: "解放军环台联合军演，多枚弹道导弹落入日本专属经济区", summary: "军演持续多日，进行了跨越台湾上空的导弹发射和海空封控演练。", actor: "东部战区", importance: 3, confidence: "confirmed", sourceUrl: "https://en.wikipedia.org/wiki/2022_Chinese_military_exercises_around_Taiwan" },
  { date: "2022-08-10", country: "CN", kind: "policy", title: "发布《台湾问题与新时代中国统一事业》白皮书", actor: "国台办/国务院新闻办", importance: 3, confidence: "confirmed" },
  { date: "2022-09-18", country: "US", kind: "statement", title: "拜登称美军将防卫台湾", summary: "在 CBS 《60 分钟》访谈中表示，若遭遇前所未有的攻击，美军会防卫台湾。", actor: "拜登", importance: 3, confidence: "confirmed" },
  { date: "2022-12-16", country: "JP", kind: "policy", title: "日本内阁通过三份安保文件，保有“反击能力”", summary: "未来五年防卫费约 43 万亿日元，目标达到 GDP 2%。", actor: "日本政府", importance: 3, confidence: "confirmed" },
  { date: "2022-12-23", country: "US", kind: "policy", title: "《台湾增强韧性法》随 NDAA FY2023 签署", summary: "授权对台军事融资 (FMF) 和总统拨用权援助。", actor: "美国国会/总统", importance: 3, confidence: "reported" },
  { date: "2022-12-27", country: "TW", kind: "policy", title: "宣布义务役恢复为一年", summary: "自 2024 年 1 月 1 日起实施。", actor: "蔡英文", importance: 2, confidence: "confirmed" },
  // 2023
  { date: "2023-02-01", country: "US", kind: "deployment", title: "美菲宣布 EDCA 新增四处场地", summary: "新增场地位于菲律宾北部与巴拉望，包含卡加延省拉瑙机场等。", actor: "美国/菲律宾", importance: 3, site: "lal-lo", confidence: "confirmed" },
  { date: "2023-03-16", country: "JP", kind: "deployment", title: "石垣驻屯地启用", summary: "部署地对舰、地对空导弹部队。", actor: "陆上自卫队", importance: 2, site: "ishigaki", confidence: "confirmed" },
  { date: "2023-04-05", country: "US", kind: "statement", title: "蔡英文在加州会见众议院议长麦卡锡", actor: "蔡英文 / 麦卡锡", importance: 2, confidence: "confirmed" },
  { date: "2023-04-08", country: "CN", kind: "exercise", title: "“联合利剑”环台军演", summary: "解放军东部战区组织三天环台演练。", actor: "东部战区", importance: 3, confidence: "confirmed" },
  { date: "2023-07-28", country: "US", kind: "arms_sale", title: "美国首次依总统拨用权对台提供军事援助", summary: "金额最高达 3.45 亿美元。", actor: "美国政府", importance: 2, confidence: "confirmed" },
  { date: "2023-09-28", country: "TW", kind: "military", title: "海鲲号潜舰下水", summary: "台湾首艘国造潜艇举行命名下水仪式，后续海试延迟。", actor: "台湾海军", importance: 3, site: "zuoying-naval", confidence: "confirmed" },
  { date: "2023-11-15", country: "US", kind: "deployment", title: "美海军陆战队第12濒海团在冲绳组建", summary: "第一岛链“远征前进基地作战”的关键部队。", actor: "美国海军陆战队", importance: 3, site: "camp-hansen", confidence: "confirmed" },
  { date: "2023-11-17", country: "JP", kind: "arms_sale", title: "美国批准向日本出售最多 400 枚战斧导弹", summary: "总额约 23.5 亿美元。", actor: "美国国务院", importance: 3, confidence: "confirmed" },
  // 2024
  { date: "2024-01-13", country: "TW", kind: "policy", title: "赖清德当选总统", actor: "台湾", importance: 2, confidence: "confirmed" },
  { date: "2024-04-01", country: "US", kind: "deployment", title: "“堤丰”中程导弹系统运抵菲律宾（约 2024 年 4 月）", summary: "美军为演习将系统运至吕宋岛，后续去向受到关注，时间点需核实。", actor: "美国陆军", importance: 3, confidence: "unverified" },
  { date: "2024-04-10", country: "JP", kind: "policy", title: "日美首脑声明：升级指挥架构", summary: "驻日美军将升级为联合部队司令部，日本成立统合作战司令部。", actor: "岸田文雄 / 拜登", importance: 3, confidence: "confirmed" },
  { date: "2024-04-24", country: "US", kind: "policy", title: "美国通过含约 80 亿美元印太/台湾相关援助的补充拨款", actor: "美国国会/总统", importance: 2, confidence: "reported" },
  { date: "2024-05-20", country: "TW", kind: "statement", title: "赖清德发表就职演说", summary: "称中华民国与中华人民共和国互不隶属。", actor: "赖清德", importance: 3, confidence: "confirmed" },
  { date: "2024-05-23", country: "CN", kind: "exercise", title: "“联合利剑-2024A”环台军演", actor: "东部战区", importance: 3, confidence: "confirmed" },
  { date: "2024-06-18", country: "US", kind: "arms_sale", title: "美国批准对台出售神风-300 与 Altius-600M 巡飞弹", summary: "约 3.6 亿美元。", actor: "美国国务院", importance: 2, confidence: "reported" },
  { date: "2024-06-21", country: "CN", kind: "policy", title: "公布惩治“台独”顽固分子 22 条意见", actor: "两高两部", importance: 2, confidence: "reported" },
  { date: "2024-07-08", country: "JP", kind: "policy", title: "日本与菲律宾签署《互惠准入协定》(RAA)", actor: "日本/菲律宾", importance: 2, confidence: "confirmed" },
  { date: "2024-10-14", country: "CN", kind: "exercise", title: "“联合利剑-2024B”环台军演", actor: "东部战区", importance: 3, confidence: "confirmed" },
  { date: "2024-10-25", country: "US", kind: "arms_sale", title: "美国批准向台湾出售 NASAMS 防空系统等", summary: "3 套 NASAMS、雷达等，约 19.8 亿美元。", actor: "美国国务院", importance: 3, confidence: "reported" },
  { date: "2024-12-09", country: "CN", kind: "military", title: "解放军在西太平洋大规模海空兵力部署（无命名）", summary: "台湾官方称为多年来规模最大的一次，无正式命名。", actor: "解放军", importance: 2, confidence: "reported" },
  { date: "2024-12-10", country: "TW", kind: "military", title: "首批 38 辆 M1A2T 坦克抵台", summary: "后续于 2025 年 7 月交付第二批 42 辆。", actor: "台湾陆军", importance: 2, site: "hukou-armor", confidence: "reported" },
  // 2025
  { date: "2025-02-13", country: "US", kind: "policy", title: "美国国务院台湾情况说明删除“不支持台独”字样", summary: "引发对美国对台政策表述变化的讨论。", actor: "美国国务院", importance: 2, confidence: "reported" },
  { date: "2025-03-24", country: "JP", kind: "military", title: "日本自卫队统合作战司令部 (JJOC) 成立", actor: "日本防卫省", importance: 3, confidence: "confirmed" },
  { date: "2025-04-01", country: "CN", kind: "exercise", title: "“海峡雷霆-2025A”环台军演", actor: "东部战区", importance: 3, confidence: "confirmed" },
  { date: "2025-04-21", country: "US", kind: "deployment", title: "“肩并肩”演习：NMESIS 被报道部署至巴丹群岛", actor: "美国海军陆战队/菲律宾", importance: 3, site: "batanes", confidence: "reported" },
  { date: "2025-07-09", country: "TW", kind: "exercise", title: "“汉光41号”实兵演习", summary: "为期 10 天，城镇防卫与全民防卫动员结合。", actor: "台湾国防部", importance: 2, confidence: "reported" },
  { date: "2025-09-11", country: "JP", kind: "deployment", title: "日美联合演习期间“堤丰”系统被报道于岩国临时部署", summary: "需核实具体时间与持续期。", actor: "日美", importance: 2, site: "iwakuni", confidence: "unverified" },
  { date: "2025-10-10", country: "TW", kind: "policy", title: "赖清德提出“台湾之盾 (T-Dome)”多层防空构想", actor: "赖清德", importance: 2, confidence: "reported" },
  { date: "2025-11-07", country: "JP", kind: "statement", title: "高市早苗答询称台湾有事可能构成“存亡危机事态”", summary: "此后引发中日外交摩擦。", actor: "高市早苗", importance: 3, confidence: "reported" },
  { date: "2025-12-17", country: "US", kind: "arms_sale", title: "美国批准约 111 亿美元对台军售", summary: "含 82 具 HIMARS、60 门自行榴弹炮、标枪导弹、鱼叉导弹翻新套件等，为史上最大规模。", actor: "美国国务院", importance: 3, confidence: "confirmed" },
  { date: "2025-12-29", country: "CN", kind: "exercise", title: "“正义使命-2025”环台军演", summary: "联合封控、港口封锁与实弹演练，为此前美方军售的回应。", actor: "东部战区", importance: 3, confidence: "confirmed" },
];

export type MediaSeed = {
  type: "site" | "equipment" | "unit" | "event";
  ref: string;
  kind: "image" | "video" | "youtube";
  url: string;
  thumb?: string;
  caption: string;
  credit?: string;
};

const PX = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`;
const PXT = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=280`;
const NOTE = "【示例素材】库存图片，非实际装备/地点照片，请替换为真实来源";

export const MEDIA: MediaSeed[] = [
  { type: "equipment", ref: "f-16v", kind: "image", url: PX(34121033), thumb: PXT(34121033), caption: `F-16 战斗机飞行示意。${NOTE}`, credit: "Pexels / Rafael Minguet Delgado" },
  { type: "equipment", ref: "f-16v", kind: "video", url: "https://videos.pexels.com/video-files/18872865/18872865-hd_1920_1080_30fps.mp4", thumb: "https://images.pexels.com/videos/18872865/air-show-air-transport-aircraft-airplane-18872865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200", caption: `F-16 展示视频示意。${NOTE}`, credit: "Pexels / Alexandre Henry Alves" },
  { type: "equipment", ref: "jp-f35", kind: "image", url: PX(40996547), thumb: PXT(40996547), caption: `战斗机飞行示意。${NOTE}`, credit: "Pexels / Rafael Minguet Delgado" },
  { type: "equipment", ref: "m1a2t", kind: "image", url: PX(6619205), thumb: PXT(6619205), caption: `主战坦克示意。${NOTE}`, credit: "Pexels / Andrey Karpov" },
  { type: "equipment", ref: "hai-kun", kind: "image", url: PX(35173620), thumb: PXT(35173620), caption: `海军舰艇示意。${NOTE}`, credit: "Pexels / Enzo Renz" },
  { type: "equipment", ref: "pave-paws", kind: "image", url: PX(13766369), thumb: PXT(13766369), caption: `山顶雷达罩示意。${NOTE}`, credit: "Pexels / K" },
  { type: "site", ref: "chiayi-ab", kind: "image", url: PX(34121033), thumb: PXT(34121033), caption: `F-16 示意。${NOTE}`, credit: "Pexels / Rafael Minguet Delgado" },
  { type: "site", ref: "hualien-ab", kind: "video", url: "https://videos.pexels.com/video-files/18872865/18872865-hd_1920_1080_30fps.mp4", thumb: "https://images.pexels.com/videos/18872865/air-show-air-transport-aircraft-airplane-18872865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200", caption: `视频示意。${NOTE}`, credit: "Pexels / Alexandre Henry Alves" },
  { type: "site", ref: "zuoying-naval", kind: "image", url: PX(18959229), thumb: PXT(18959229), caption: `军舰与直升机示意。${NOTE}`, credit: "Pexels / Germannavyphotograph" },
  { type: "site", ref: "zuoying-naval", kind: "video", url: "https://videos.pexels.com/video-files/40622108/17354478_3840_2160_30fps.mp4", thumb: "https://images.pexels.com/videos/40622108/pexels-photo-40622108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200", caption: `海军舰艇视频示意。${NOTE}`, credit: "Pexels / Muhammed Fatih KARAKUŞ" },
  { type: "site", ref: "leshan-radar", kind: "image", url: PX(13766369), thumb: PXT(13766369), caption: `山顶雷达罩示意。${NOTE}`, credit: "Pexels / K" },
  { type: "site", ref: "leshan-radar", kind: "image", url: PX(30322589), thumb: PXT(30322589), caption: `雷达站示意。${NOTE}`, credit: "Pexels / Diogo Miranda" },
  { type: "site", ref: "yokosuka", kind: "image", url: PX(35173620), thumb: PXT(35173620), caption: `水面舰艇示意。${NOTE}`, credit: "Pexels / Enzo Renz" },
  { type: "site", ref: "hukou-armor", kind: "image", url: PX(6619205), thumb: PXT(6619205), caption: `主战坦克示意。${NOTE}`, credit: "Pexels / Andrey Karpov" },
  { type: "unit", ref: "空军第4战术战斗机联队", kind: "image", url: PX(34121033), thumb: PXT(34121033), caption: `F-16 示意。${NOTE}`, credit: "Pexels" },
  { type: "event", ref: "2023-09-28|海鲲号潜舰下水", kind: "image", url: PX(35173620), thumb: PXT(35173620), caption: `海军舰艇示意。${NOTE}`, credit: "Pexels / Enzo Renz" },
];

export type RecordSeed = {
  type: "site" | "equipment" | "unit" | "event";
  ref: string;
  date: string;
  title: string;
  body?: string;
  confidence?: string;
  sourceUrl?: string;
};

export const RECORDS: RecordSeed[] = [
  { type: "equipment", ref: "f-16v", date: "2019-08-20", title: "美国国会收到 66 架 F-16 Block 70 军售通知", body: "总额约 80 亿美元，含发动机、雷达、导弹等。", confidence: "confirmed" },
  { type: "equipment", ref: "f-16v", date: "2023-12", title: "公开报道交付延迟", body: "供应链与软件整合问题导致首批交付推迟，延至 2025 年后。", confidence: "reported" },
  { type: "equipment", ref: "f-16v", date: "2025-03", title: "首架 Block 70 在美国交机", body: "仪式在美国举行，抵台时间待核实。", confidence: "reported" },
  { type: "equipment", ref: "m1a2t", date: "2019-07-08", title: "美国批准 108 辆 M1A2T 销售", body: "含 M2 机枪、M240 机枪及训练支持。", confidence: "confirmed" },
  { type: "equipment", ref: "m1a2t", date: "2024-12", title: "首批 38 辆抵台", body: "公开报道，相关接装单位待补充。", confidence: "reported" },
  { type: "equipment", ref: "m1a2t", date: "2025-07", title: "第二批 42 辆抵台", body: "累计 80 辆，其余约 28 辆预计 2026 年。", confidence: "reported" },
  { type: "equipment", ref: "hcds", date: "2020-10-26", title: "美国批准 HCDS 军售", body: "含 100 具发射车、400 枚导弹、25 套雷达。", confidence: "confirmed" },
  { type: "equipment", ref: "himars", date: "2024", title: "首批 11 具抵台", body: "较原计划提前交付。", confidence: "reported" },
  { type: "equipment", ref: "himars", date: "2025-12-17", title: "美国批准大规模追加 HIMARS", body: "军售通知包含 82 具 HIMARS 及相关弹药。", confidence: "confirmed" },
  { type: "equipment", ref: "hai-kun", date: "2020-04-24", title: "签署建造合约", confidence: "reported" },
  { type: "equipment", ref: "hai-kun", date: "2023-09-28", title: "命名下水", body: "原计划 2024 年交付，试验进展慢于预期。", confidence: "confirmed" },
  { type: "equipment", ref: "nasams", date: "2024-10-25", title: "军售获批", body: "3 套系统，含雷达、发射车。", confidence: "reported" },
  { type: "equipment", ref: "jp-tomahawk", date: "2023-11-17", title: "美国批准向日本出售 400 枚战斧", confidence: "confirmed" },
  { type: "site", ref: "leshan-radar", date: "2013", title: "新型远程预警雷达启用", body: "AN/FPS-115 预警雷达，覆盖范围深入大陆。", confidence: "confirmed" },
  { type: "site", ref: "chiayi-ab", date: "2023", title: "F-16A/B 升级为 F-16V 完成", body: "公开报道称升级计划于 2023 年内全部完成。", confidence: "reported" },
  { type: "site", ref: "kadena", date: "2024-01", title: "F-15C/D 退役与轮换换装", body: "美空军宣布逐步退役嘉手纳 F-15C/D，轮换部署其他战机，并计划换装 F-15EX。", confidence: "reported" },
  { type: "site", ref: "yonaguni", date: "2016-03-28", title: "沿岸监视队新编", body: "日本最西端驻屯地设立。", confidence: "confirmed" },
  { type: "site", ref: "yonaguni", date: "2022-08-04", title: "中国导弹落入周边海域", body: "解放军军演期间导弹落入与那国、波照间附近日本专属经济区。", confidence: "confirmed" },
  { type: "site", ref: "lal-lo", date: "2023-02-01", title: "纳入 EDCA 新增场地", confidence: "confirmed" },
  { type: "site", ref: "zuoying-naval", date: "2023-09-28", title: "海鲲号下水后继续在高雄造船厂进行试验", confidence: "reported" },
];
