/**
 * 第十三批：解放军稳固滩头阵地之后——台方公开披露的纵深抵抗、城镇作战（巷战）构想、对平民的影响与该阶段武器。
 *
 * 写作边界（与 docs/WORDING.md 一致）：
 *  - 只收录台方官方发布、台/美/日主流媒体与智库的公开内容；不含坐标、街道级阵地、部队密码、具体兵力配置与作战细节。
 *  - 凡「台方称 / 外界研判 / 本站说明」均标明归属；数字区分「目标 / 报道 / 已确认」。
 *  - 台方多数城镇防御安排属未公开事项，下列条目是「公开演训与采购披露」的汇总，不等于完整作战计划。
 *  - 对平民影响部分：城镇战对平民的伤害并不取决于哪一方，本站同时列出台方公开的防护措施、外界指出的缺口、国际人道法一般原则与中国政府的表态。
 */

export const UB_AS_OF = "2026-12";

export type UbConf = "confirmed" | "reported" | "unverified";

export interface UbStage {
  id: string;
  n: number;
  name: string;
  tw: string; // 台方公开说法
  how: string[]; // 公开演训/文件中的做法
  civ: string; // 对平民的影响
  weapons: string[]; // 武器 id（UB_WEAPONS）
  limit: string;
  conf: UbConf;
  src: string;
  url: string;
  img?: string;
}

export const UB_STAGES: UbStage[] = [
  {
    id: "contain",
    n: 1,
    name: "遏制滩头并切断后续投送",
    tw: "台方 2025 年《四年期国防总检讨》与汉光 41/42 号的阶段划分，已把「滩岸与滨海作战」之后的「纵深防御」「持久战」列为独立阶段；国防部长顾立雄称台军正从「滩岸歼敌」转向「多领域拒止、分层纵深、持久作战」。",
    how: [
      "对已登陆之区域集中火力：火箭炮、自走炮、迫击炮、无人机与攻击直升机构成「侦获即打击」链（陆军军团炮指部统一指挥，无人机营并入炮兵）。",
      "战区层级的联合火力协调中心（汉光 42 号首次验证），由特战小组与无人机单位寻获并标定目标。",
      "港口、机场、枢纽实施「拒止」：公开演训含摧毁可能被占用的设施与物资、用民船封堵港口通道。",
      "目的：压缩滩头面积、阻止登陆部队与后续船队汇合，使其无法把滩头扩成「桥头堡」。",
    ],
    civ: "滩头多与港口、渔村、工业区相邻；拒止作业（炸毁码头、封港、断电断路）直接影响沿海居民的生计与撤离路线。",
    weapons: ["himars", "m109", "mortar120", "altius", "fpv", "ah64", "obstacles"],
    limit: "依赖预警与分散生存；2026 年特别条例被削减后部分国产项目延后；外界评估称演训「广度大于深度」。",
    conf: "confirmed",
    src: "Taipei Times 2026-07-28（汉光 42 号分阶段说明）· Modern War Institute 2026-09",
    url: "https://www.taipeitimes.com/News/taiwan/archives/2026/07/28/2003861536",
    img: "b13-han-kuang-urban",
  },
  {
    id: "depth",
    n: 2,
    name: "纵深拒止：桥梁、隧道、公路与河川线",
    tw: "汉光 41/42 号起新增「桥梁、隧道阻绝」科目：以障碍物与车辆封堵河川渡口和山区隧道，延缓部队向台北盆地、桃园等纵深推进。",
    how: [
      "淡江大桥（2026-05 通车）：汉光 42 号首次演练桥面设置约 200 米障碍带，防止登陆部队自八里一侧过河后经关渡平原直趋台北（台媒转述）。",
      "光复桥（台北新店溪）：混凝土障碍、铁丝网、钢制拒马、HESCO 防护堡垒，并以公交车斜向布列、留出行人通道。",
      "万板大桥、雪山隧道、观音山隧道等：阻绝与公路抢修同时演练。",
      "装甲旅（584 旅，M1A2T）在桃园机场周边布置阵地，工兵以钢制拒马、货柜与机场民用车辆构成约 60 米的阻绝带。",
    ],
    civ: "桥梁与隧道同时是民众疏散、救护车与物资运输的通道；封堵意味着平民撤离只能走更少的路线。2025 年总统府会议纪要也指出，疏散路线规划需与战术行动一并考虑，并纳入后续演练。",
    weapons: ["m1a2t", "cm34", "obstacles", "fpv", "mine"],
    limit: "封桥与疏散的冲突尚无公开的统一流程；M1A2T 对桥梁、道路承重与后勤基础设施要求高，台方仍在验证。",
    conf: "confirmed",
    src: "Taiwan Security Monitor（GMU）2026-10 · 联合新闻/CNA 转述 · 总统府会议纪要 2025-06",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-danjiang-bridge",
  },
  {
    id: "capital",
    n: 3,
    name: "守卫首都与机场：防空降、防斩首",
    tw: "宪兵指挥部在五年兵力规划中由约 5,600 人扩至约 11,000 人，任务由警卫转为「摩托化步兵」，防卫大台北都会区与关键基础设施，并与海军陆战队第 66 旅、陆军关渡地区指挥部协同；汉光 42 号首次亮相「首都警备指挥部」。",
    how: [
      "宪兵第 202 指挥部新设防空连（士林），装备刺针、标枪；采购规划含 M-ACE 车载反无人机、智能瞄具、遥控武器站、云梯突击车。",
      "松山机场、桃园机场防空降演练（含夜间）；海军陆战队自南部陆运、空运北上增援台北。",
      "「反斩首」演练：领导人车队自总统府转移，另有两个诱敌车队，转入衡山指挥所。",
      "用台北捷运运送携带刺针、机枪、40 毫米榴弹发射器与反装甲火箭的宪兵（汉光 41 号起，42 号扩展为兵力机动与后勤）。",
    ],
    civ: "首都核心区人口与政府机关高度重叠，守卫行动本身会把战斗引入居民区；指挥所与捷运站若兼作避难点，会产生「军民设施混用」问题。",
    weapons: ["javelin", "stinger", "kestrel", "mace", "smartshooter", "cm34", "t112"],
    limit: "有评论指出 30 毫米机炮对钢筋混凝土墙体效力不足；捷运隧道若不封控，反而可能成为对方渗透通道。",
    conf: "confirmed",
    src: "Taipei Times 2026-10-12 · CNA/GlobalSecurity 2026-01-18 · Newswav 转载评论（Chieh Chung）",
    url: "https://www.taipeitimes.com/News/front/archives/2026/10/12/2003865800",
    img: "b13-military-police",
  },
  {
    id: "urban",
    n: 4,
    name: "巷战与城镇据点防御",
    tw: "汉光 41/42 号首次公开展示城镇作战科目：街角据点、路口杀伤区、屋顶与巷弄火力点、后备旅街区防御；台方称这是对「战斗将蔓延到城市」的现实回应。",
    how: [
      "利用路障与窄街在路口形成「杀伤盒」，从多个方向交叉射击；夜间在通往松山机场的六线道（高架捷运沿线）布防。",
      "后备人员演练街角防御，展示互相掩护盲区、交叉火力；台中大甲区进行战车、装甲车、攻击直升机与无人机的合成演练。",
      "宪兵经捷运转移、重组并在大型展场设置临时指挥所，演练重大伤亡后的替代指挥。",
      "后备部队「就地动员、就地训练、就地整备」；2026 年台北后备旅与 137 旅全旅动员，约 5,000 人（总计约 2 万后备役）。",
    ],
    civ: "街区战斗区域内的居民需要就地避难或撤离；台方手册要求民众「若发现疑似敌军，应迅速离开或躲入远离门窗的安全处」，不得拍摄上传我方部队动态。",
    weapons: ["t112", "m4a1", "javelin", "kestrel", "stinger", "mortar120", "cm34", "fpv"],
    limit: "30 个后备旅里只有 2 个完成全旅动员验证；后备兵力的街战训练、通信与医疗保障仍有限。",
    conf: "confirmed",
    src: "Business Insider 2026-09 · 风传媒 2026-08（Chieh Chung）· CNA 2026-08-05",
    url: "https://www.businessinsider.com/how-taiwans-drills-reveal-unspoken-blueprint-for-chinese-invasion-2026-9",
    img: "b13-taipei-skyline",
  },
  {
    id: "protract",
    n: 5,
    name: "持久抵抗与「留守」作战",
    tw: "汉光 42 号将「纵深防御与持久战」设为末段：台方构想是让一次成功登陆「不足以结束战争」，并以全社会支援维持军事行动与社会韧性。",
    how: [
      "海军陆战队两栖侦察人员首次公开演练在模拟被占区「留守」，包括着便服、乘民用车辆活动；陆军特战部队深入对方后方空降渗透。",
      "分散生产与疏迁：202 兵工厂与民间厂商迁移产线；以 3D 打印零件补给无人机。",
      "通信降级测试：在 14 个县市将手机上网速度降低约 30 分钟，检验备援网络、LEO 卫星通信与无线电。",
      "最终依赖外部援助时间：台方与外界多认为其目标是「拖住」到美日等介入，但美方「战略模糊」意味着这一前提不确定。",
    ],
    civ: "持久战意味着民众长期面对停电、停水、断网、物资配给与治安恶化；留守行动与平民衣着、车辆混同，使区分原则面临压力（见「平民影响」页）。",
    weapons: ["fpv", "altius", "leo", "mine"],
    limit: "Modern War Institute 评估：台方演训深度「相对战时所需规模有限」，数百万人动员、弹药库存与大规模基础设施损毁下的抵抗仍未检验。",
    conf: "reported",
    src: "Brookings 2026-09-21 · Modern War Institute 2026-09-03 · 风传媒 2026-08-28",
    url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/",
    img: "b13-taichung-city",
  },
];

export interface UbTactic {
  id: string;
  name: string;
  stages: string[];
  what: string; // 公开说法/做法
  evidence: string; // 演训或文件佐证
  civ: string; // 平民影响
  limit?: string; // 局限/外界评价
  pla?: string; // 外界对解放军应对的公开研判
  conf: UbConf;
  src: string;
  url: string;
  img?: string;
}

export const UB_TACTICS: UbTactic[] = [
  {
    id: "bridge",
    name: "河川线与桥梁、隧道阻绝",
    stages: ["depth"],
    what: "把淡水河、新店溪、大汉溪等河川当作天然护城河，以障碍物封堵桥面与隧道口，迫使对方车队在开阔稻田和高架路上暴露。",
    evidence: "汉光 42 号：淡江大桥约 200 米障碍带；光复桥多层障碍；观音山隧道连续两夜阻绝；汉光 41 号：万板大桥、雪山隧道。",
    civ: "桥梁同时是民众撤离与救护通道；阻绝后平民只剩更少的路线，且桥面障碍可能令撤离车流被困在战区。",
    limit: "障碍只能「延缓」不能「阻止」；外界提醒捷运、铁路、高铁隧道至少有五条地下通道可绕过河川线。",
    pla: "美国陆军公开资料（ATP 7-100.3《中国战术》）称解放军习惯先侦察、孤立城市、再分割包围；工兵与架桥是其常规手段。",
    conf: "confirmed",
    src: "TSM（GMU）2026-10 · 风传媒 2026-08",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-danjiang-bridge",
  },
  {
    id: "killbox",
    name: "路口「杀伤盒」与障碍封锁",
    stages: ["urban"],
    what: "以路障、拒马、车辆把街道缩窄，让对方装甲与步兵进入预设火力区，从楼顶、巷口、侧翼多个方向交叉射击。",
    evidence: "汉光 42 号夜间在松山机场路线巷战；河岸与桥面使用 HESCO、拒马、公交车斜列并留步行通道。",
    civ: "杀伤盒设在居民区路口，周围楼栋居民须在交火时避难；被封街道使救护车、消防车难以通行。",
    limit: "障碍物需要足够的火力覆盖，否则会成为对方的掩体；对方空中侦察与无人机会尽早发现。",
    conf: "confirmed",
    src: "Business Insider 2026-09 · Storm Media 2026-08-28",
    url: "https://www.businessinsider.com/how-taiwans-drills-reveal-unspoken-blueprint-for-chinese-invasion-2026-9",
    img: "b13-hesco",
  },
  {
    id: "strongpoint",
    name: "据点防御与交叉火力",
    stages: ["urban"],
    what: "选取结构坚固的建筑作为据点，相互掩护盲区；后备人员以街角班组为单位，使用反装甲火箭、机枪与步枪。",
    evidence: "汉光 42 号后备人员「街角防御」展示交叉火力与盲区互掩（台媒评论称训练较往年有实质改进）。",
    civ: "据点所在建筑往往仍有居民或商户；对方对据点实施火力清除时，周边楼栋同遭波及。外界 Army ATP 研究建议把据点以隧道连接并预置弹药、水、医疗物资。",
    limit: "据点易被对方以直瞄火力、精确弹药逐栋拔除；需要明确的撤离与补给计划。",
    pla: "公开研判：解放军倾向「绕过强点、切成孤立小块、再逐块歼灭」，并用无人机与火力压制据点。",
    conf: "reported",
    src: "风传媒 2026-08-28 · U.S. Army ATP 研究（Hamas 战术对台城镇防御的启示）2026-06",
    url: "https://api.army.mil/e2/c/downloads/2026/06/03/0fd680a9/no-26-1160-hamas-tactics-in-gaza-lessons-for-the-urban-defense-of-taiwan-june-26.pdf",
    img: "b13-m4a1",
  },
  {
    id: "subway",
    name: "地下空间：捷运、地下街与停车场",
    stages: ["capital", "urban"],
    what: "宪兵与部队使用台北捷运迅速机动和重组；地下空间同时是平民避难场所。",
    evidence: "汉光 41 号起宪兵携刺针、机枪乘捷运；汉光 42 号在板南线进行兵力机动与后勤演练；台北有三条完全地下的捷运线。",
    civ: "官方把捷运站、地下街、地下停车场列为避难空间：西门站约可容纳 3.4 万人；台北市 4,600 余处避难设施称可容纳约 1,200 万人。若这些空间兼作军用通道，则可能失去平民保护地位。",
    limit: "评论者 Chieh Chung 指出真正的风险不是守方用不用隧道，而是对方可能经隧道渗透；需要隧道专用无人系统、通信与「快速封堵」流程；是否保留避难属性存在争议。",
    conf: "confirmed",
    src: "总统府会议纪要 2025-06 · Newswav 评论 2026-08 · Business Insider",
    url: "https://english.president.gov.tw/File/Doc/7ead1c95-840d-4e3a-8089-5d17d3cb22e5",
    img: "b13-mrt-station",
  },
  {
    id: "armor",
    name: "装甲伏击与机动防御",
    stages: ["depth", "capital"],
    what: "M1A2T 与云豹车在公路、机场周边隐蔽，伏击较轻装甲的前进部队；强调「不被拔掉」的机动与分散。",
    evidence: "汉光 42 号：4 辆 M1A2T 首次在桃园机场周边布阵并演练加油；584 旅在北部纵深防御；坦克与云豹加装反无人机板装甲仍在测试。",
    civ: "战车在居民区与庙宇、工地间隐蔽，使所在地点成为可能的打击对象；重型车辆也会损伤道路与桥梁。",
    limit: "对方空中与无人机侦察会削弱隐蔽；夜间行军仍开车灯（评论指出的缺陷）。",
    conf: "confirmed",
    src: "Business Insider 2026-09 · Newswav 评论 · Epoch Times 2026-08-05",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-m1a2t",
  },
  {
    id: "airport",
    name: "机场与港口防空降、拒止",
    stages: ["contain", "capital"],
    what: "对机场周边设置阻绝带，阻止空降与直升机突击；对港口、机场、交通枢纽「拒止」，防止被对方使用。",
    evidence: "桃园机场 60 米阻绝带（拒马、货柜、机场民用车辆）；宪兵后备旅夜间松山机场防御，侦察无人机定位对方；关键港口以民船封堵。",
    civ: "机场与港口也是疏散、救援与进口物资的出入口；拒止后平民难以出岛，也减少外部救援的入口。",
    limit: "机场面积大、民用设施多，防守兵力需求高。",
    conf: "confirmed",
    src: "TSM（GMU）2026-10 · Taipei Times 2026-07-28",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-cm34",
  },
  {
    id: "drone",
    name: "无人机与火力整合（城镇版「杀伤链」）",
    stages: ["contain", "urban"],
    what: "侦察无人机寻找目标，FPV 与游荡弹药攻击装甲，炮兵与迫击炮压制；无人机单位并入炮兵指挥。",
    evidence: "汉光 42 号：雪山隧道演练以 FPV 先攻击逼近的装甲队，再由地面部队在障碍处接战；宪兵以侦察无人机定位对方。",
    civ: "在密集建筑与人群附近使用 FPV、游荡弹药，对区分目标与平民的要求极高；对方的无人机也同样如此。",
    pla: "Diplomat 2026-02：解放军相关研究在探索城镇作战用无人机群与自主系统，外界担忧其在公寓、避难所、地铁、医院等室内与地下环境造成平民伤害风险。",
    limit: "台湾自制无人机作战距离多在 50 公里内；陆军 26 套反无人机系统验收三次失败后于 2026-07 解约。",
    conf: "reported",
    src: "TSM（GMU）2026-10 · The Diplomat 2026-02 · 台湾无人系统页（本站）",
    url: "https://thediplomat.com/2026/02/machines-in-the-alleyways-chinas-bet-on-autonomous-urban-warfare/",
    img: "b13-fpv-drone",
  },
  {
    id: "denial",
    name: "拒止与「不留给对方」",
    stages: ["contain", "depth"],
    what: "对有被占风险的设施、物资、桥梁与港口，预先破坏或封堵，使对方难以使用。",
    evidence: "汉光 42 号包括摧毁有被俘风险的设施与物资的科目（Brookings）；征用民用车辆与机械；以民船封港。",
    civ: "被「拒止」的往往是民用基础设施：道路、桥、港口、炼油、电力。战后重建成本与民众的日常生活首先受影响。",
    limit: "过早或过度拒止会削弱己方机动、补给与撤离；需要明确授权与责任分工。",
    conf: "reported",
    src: "Brookings 2026-09-21",
    url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/",
    img: "b13-kaohsiung-port",
  },
  {
    id: "decap",
    name: "反斩首与指挥连续",
    stages: ["capital"],
    what: "领导人与指挥机构多路线疏散、诱敌车队；设置替代指挥所；各级指挥官在通信中断时仍依「任务式命令」行动。",
    evidence: "汉光 42 号反斩首演练（衡山指挥所）；回报式「简报」（backbrief）制度；对手方不按剧本变化想定。",
    civ: "指挥机构、车队与运输通道多位于市区，会使周边居民区成为防护与打击的焦点。",
    conf: "confirmed",
    src: "TSM（GMU）2026-10 · Epoch Times 2026-08-05",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-military-police",
  },
  {
    id: "reserve",
    name: "后备力量就地动员与街区防卫",
    stages: ["urban", "protract"],
    what: "后备旅在居住地附近动员，担任关键设施警卫、街区防御与后方保障；官方目标是让 30 个后备旅都完成全旅动员验证。",
    evidence: "汉光 42 号：台北后备旅（北）与 137 旅（南）全旅动员约 5,000 人，签到与装备到位率被测量；120 毫米迫击炮营为后备旅火力支援（射程约 6,100 米，五人一组）。",
    civ: "后备役多为普通就业者，大规模同时动员会冲击民生与生产；也让「平民与战斗人员」的界线在社区层面更接近。",
    limit: "目前仅 2 个旅完成全旅演练；全面动员会扰乱社会。",
    conf: "confirmed",
    src: "Focus Taiwan / CNA 2026-08-05 · Taipei Times 2026-08-02",
    url: "https://focustaiwan.tw/politics/202608050017",
    img: "b13-120mortar",
  },
  {
    id: "stayback",
    name: "留守与敌后行动",
    stages: ["protract"],
    what: "部分人员在被占区留下，以侦察、破坏、袭扰维持抵抗；美方与台方部分文件强调「游击战」「抵抗网络」。",
    evidence: "汉光 42 号首次公开海军陆战队两栖侦察人员的留守演练（包括着便服与民用车辆）；陆军特战部队深入对方后方空降渗透。",
    civ: "着便服行动会使对方更难区分平民与战斗人员，增加平民被误伤或被怀疑的风险；国际人道法对战斗人员的「区分」义务与例外有明确规定，具体行为是否合法需个案判断。",
    limit: "留守人员依赖补给、通信与民众掩护，对后续报复与居民安全构成压力。",
    conf: "reported",
    src: "风传媒 2026-08-28（Chieh Chung）",
    url: "https://world.storm.mg/articles/1160172",
    img: "b13-m4a1",
  },
  {
    id: "infra",
    name: "关键基础设施的反破坏与防护",
    stages: ["contain", "capital"],
    what: "炼油厂、电力、通信、港口在破坏与渗透时由化学兵、宪兵、警察与地方协同应对。",
    evidence: "汉光 42 号：桃园炼油厂反破坏演练，化学兵设洗消站处理模拟毒气受伤者；在 14 个县市降速手机上网 30 分钟，测试备援通信。",
    civ: "炼油、电力、供水一旦遭袭，影响数百万居民；化学泄漏与火灾会扩大平民伤亡。",
    conf: "confirmed",
    src: "Business Insider 2026-09 · Brookings 2026-09-21",
    url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/",
    img: "b13-relief-station",
  },
];

export type UbWeaponCat = "单兵" | "反装甲" | "防空与反无人机" | "车辆与装甲" | "火力" | "无人系统" | "障碍与工兵" | "指挥通信";
export type UbWStatus = "已列装" | "采购/交付中" | "规划中" | "外界建议" | "测试中";

export interface UbWeapon {
  id: string;
  name: string;
  cat: UbWeaponCat;
  status: UbWStatus;
  stages: string[];
  role: string; // 在此阶段的用途
  qty: string; // 数量/口径
  note: string;
  conf: UbConf;
  src: string;
  url: string;
  img?: string;
  link?: string; // 本站相关页面
}

export const UB_WEAPONS: UbWeapon[] = [
  {
    id: "t112",
    name: "T112 步枪 / 智能瞄具",
    cat: "单兵",
    status: "采购/交付中",
    stages: ["capital", "urban"],
    role: "陆军、宪兵、全动署的新制式步枪；配 Smartshooter 类智能瞄具对抗小型无人机（约 400 米）。",
    qty: "2026–2028 年计划生产约 86,000 支；宪兵优先",
    note: "205 兵工厂设计，逐步取代 T91。",
    conf: "reported",
    src: "Taipei Times 2026-08-02、2026-10-12",
    url: "https://www.taipeitimes.com/News/front/archives/2026/08/02/2003861785",
    img: "b13-m4a1",
    link: "/arms",
  },
  {
    id: "m4a1",
    name: "M4A1 步枪",
    cat: "单兵",
    status: "已列装",
    stages: ["urban"],
    role: "后备与海军陆战队城镇训练使用；137 旅为陆军首次整旅发放。",
    qty: "137 旅整旅发放；海军陆战队第 66 旅城镇训练使用",
    note: "图为美军同型装备的训练照片（非台军）。",
    conf: "reported",
    src: "Taipei Times 2026-08-02 · CNA 2026-08-05",
    url: "https://focustaiwan.tw/politics/202608050017",
    img: "b13-m4a1",
  },
  {
    id: "smartshooter",
    name: "步枪反无人机智能瞄具",
    cat: "防空与反无人机",
    status: "规划中",
    stages: ["capital"],
    role: "宪兵步枪加装，对付 400 米内的小型无人机。",
    qty: "宪兵优先；数量未公布",
    note: "来自 2026 年度预算披露。",
    conf: "reported",
    src: "Taipei Times 2026-10-12",
    url: "https://www.taipeitimes.com/News/front/archives/2026/10/12/2003865800",
  },
  {
    id: "javelin",
    name: "标枪（Javelin）反坦克导弹",
    cat: "反装甲",
    status: "已列装",
    stages: ["capital", "urban"],
    role: "宪兵新设防空连配备；可用于近岸、河口的快艇与路口装甲目标；规划装在遥控武器站上。",
    qty: "已交付约 1,150 枚；2025-12 案再购 1,050 枚 + 70 具发射单元；海军 2026 年再补约百枚",
    note: "图为美军训练照片。遥控武器站预算约 1.4 亿新台币。分配与分库数量详见 #/citykit。",
    conf: "confirmed",
    src: "CNA/GlobalSecurity 2026-01-18 · Taipei Times 2026-10-12",
    url: "https://www.globalsecurity.org/wmd/library/news/taiwan/2026/taiwan-260118-cna01.htm",
    img: "b13-javelin",
    link: "/citykit?tab=反坦克&id=at-javelin",
  },
  {
    id: "kestrel",
    name: "「Kestrel」国产反装甲火箭",
    cat: "反装甲",
    status: "已列装",
    stages: ["capital", "urban"],
    role: "宪兵与空军警卫等单位的单兵反装甲武器，适合近距离巷战。",
    qty: "逐案订购至少 12,125 具：陆军 10,962、陆战队 700、宪兵 445、空军 18；海巡署另约 300–400",
    note: "反装甲弹有效射程约 400 米，攻坚弹约 150 米（台媒引述）；对主战坦克正面效果有限。规格以台方发布为准；与维基「33,000+」口径冲突，详见 #/citykit。",
    conf: "reported",
    src: "Taipei Times 2026-10-24 · Newswav 评论",
    url: "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522",
    link: "/citykit?tab=反坦克&id=at-kestrel",
  },
  {
    id: "stinger",
    name: "刺针（FIM-92 Stinger）",
    cat: "防空与反无人机",
    status: "已列装",
    stages: ["capital", "urban"],
    role: "首都低空防御、直升机与无人机威胁；宪兵乘捷运携带。",
    qty: "现役 1,800+ 枚；新批 2,621 枚（陆军 2,235 / 海军 295 / 宪兵 91），首批 500 枚预计 2026 年底到货",
    note: "宪兵第 228 营新设防空连配备；宪兵人携刺针预算 NT$22.97 亿；空军警卫部队计划扩为旅级，并装备刺针与 Kestrel。",
    conf: "confirmed",
    src: "CNA 2026-01-18 · Taipei Times 2026-10-24",
    url: "https://www.globalsecurity.org/wmd/library/news/taiwan/2026/taiwan-260118-cna01.htm",
    link: "/citykit?tab=防空&id=ad-stinger",
  },
  {
    id: "mace",
    name: "M-ACE 车载反无人机系统",
    cat: "防空与反无人机",
    status: "规划中",
    stages: ["capital"],
    role: "30 毫米链炮、光电/红外、雷达与电子战组合，有效射程约 3 公里；采用空爆弹并称可避免射击民用建筑（台方官员说法）。",
    qty: "宪兵规划；数量未公布（2026-02 起改走军售并由特别预算支应，LOA 尚未公布；一套 M-ACE 约配三门 AGT）",
    link: "/citykit?tab=防空&id=ad-mace",
    note: "能否在市区「避开民用设施」属厂商/官员的说明，尚无实战检验。",
    conf: "reported",
    src: "Taipei Times 2026-10-12",
    url: "https://www.taipeitimes.com/News/front/archives/2026/10/12/2003865800",
  },
  {
    id: "cm34",
    name: "CM-34 云豹（30 毫米 / 40 毫米）",
    cat: "车辆与装甲",
    status: "已列装",
    stages: ["depth", "capital", "urban"],
    role: "宪兵与机步旅的主力轮式装甲车；用于机动、护送与对轻型目标火力。",
    qty: "数量以本站「装备保有量」为准",
    note: "评论指出：30 毫米机炮不足以破除钢筋混凝土墙体，建议加配 105 毫米 CM-32 与自走炮。",
    conf: "confirmed",
    src: "Newswav 评论 2026-08 · Business Insider 2026-09",
    url: "https://newswav.com/article/opinion-han-kuang-42-revealed-three-gaps-that-could-cost-taiwan-the-battle-A2609_HDEnjg",
    img: "b13-cm34",
    link: "/inventory",
  },
  {
    id: "cm32",
    name: "CM-32 105 毫米轮式炮车",
    cat: "车辆与装甲",
    status: "外界建议",
    stages: ["urban"],
    role: "评论者建议配属首都警备指挥部，用于近距离破墙与对付据点。",
    qty: "不属于已公布编配",
    note: "仅为外部建议，非台方计划。",
    conf: "unverified",
    src: "Newswav 评论（Chieh Chung）2026-08",
    url: "https://newswav.com/article/opinion-han-kuang-42-revealed-three-gaps-that-could-cost-taiwan-the-battle-A2609_HDEnjg",
  },
  {
    id: "m1a2t",
    name: "M1A2T 主战车",
    cat: "车辆与装甲",
    status: "已列装",
    stages: ["depth", "capital"],
    role: "584 旅担任北部关键地区机动防御与伏击；参与桃园机场周边阵地。",
    qty: "108 辆，已全部交付（本站「装备保有量」）",
    note: "加装反无人机板装甲仍在测试。",
    conf: "confirmed",
    src: "TSM（GMU）2026-10 · 本站第十二批",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-m1a2t",
    link: "/inventory",
  },
  {
    id: "mortar120",
    name: "120 毫米迫击炮",
    cat: "火力",
    status: "已列装",
    stages: ["contain", "urban"],
    role: "后备旅迫击炮营是旅属火力支援；适合街区纵深火力。",
    qty: "最大射程约 6,100 米；五人一组",
    note: "图为美军同型训练照片。",
    conf: "confirmed",
    src: "Focus Taiwan / CNA 2026-08-05",
    url: "https://focustaiwan.tw/politics/202608050017",
    img: "b13-120mortar",
  },
  {
    id: "himars",
    name: "海马斯（HIMARS）与陆军炮兵",
    cat: "火力",
    status: "采购/交付中",
    stages: ["contain"],
    role: "打击滩头与后续船团；汉光 41 号起在台北河滨自行车道布置演练（《卫报》）。",
    qty: "11 具已交付 / 29 具订购 / 2025-12 再购 82 具（本站第十二批口径）",
    note: "每车 3 人，较牵引炮每门 9–11 人节省员额。",
    conf: "confirmed",
    src: "The Guardian 2025-07-17 · Taipei Times 2026-10-24",
    url: "https://www.theguardian.com/world/2025/jul/17/taiwan-simulates-china-attack-city-streets-urban-warfare-annual-drill",
    link: "/inventory",
  },
  {
    id: "m109",
    name: "M109 自走炮（向 A7 转换）",
    cat: "火力",
    status: "采购/交付中",
    stages: ["contain"],
    role: "对滩头与纵深目标的间接火力；评论建议把退役 M109A2/A5 配属首都警备以近距破墙。",
    qty: "6、8、10 军团重组中",
    note: "军团炮兵司令部整合无人机，形成数字化杀伤链。",
    conf: "reported",
    src: "Taipei Times 2026-10-24",
    url: "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522",
  },
  {
    id: "altius",
    name: "Altius-600M / 700M 游荡弹药",
    cat: "无人系统",
    status: "采购/交付中",
    stages: ["contain", "protract"],
    role: "陆军无人机营的游荡弹药与反装甲无人机；与炮指部整合为即侦即打。",
    qty: "订购 2,000 架 Altius-700M 与 600ISR 等（报道）",
    note: "2026 年第四季起交货。",
    conf: "reported",
    src: "Taipei Times 2026-10-24 · 本站「台军改革」页",
    url: "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522",
    link: "/reform",
  },
  {
    id: "fpv",
    name: "FPV 攻击无人机与 3D 打印补给",
    cat: "无人系统",
    status: "采购/交付中",
    stages: ["contain", "urban", "protract"],
    role: "旅级以下无人机分队：侦察、游荡弹药、反装甲、FPV；前线以 3D 打印零件替换损耗。",
    qty: "中科院 FPV 与侦察机列装；原规划滨海攻击无人机 208,200 架（见本站无人系统）",
    note: "无人机训练指挥部已成立。",
    conf: "reported",
    src: "Storm Media 2026-08-28 · Taipei Times 2026-10-24",
    url: "https://world.storm.mg/articles/1160172",
    img: "b13-fpv-drone",
    link: "/drone",
  },
  {
    id: "ah64",
    name: "AH-64E 阿帕奇与攻击直升机",
    cat: "火力",
    status: "已列装",
    stages: ["contain", "depth"],
    role: "在台中大甲区的合成演练中与战车、无人机同场；对装甲目标与滩头纵深火力。",
    qty: "以本站「装备保有量」为准",
    note: "城镇环境下低空飞行受刺针等防空与建筑遮蔽威胁大。",
    conf: "confirmed",
    src: "Storm Media 2026-08-28",
    url: "https://world.storm.mg/articles/1160172",
    link: "/inventory",
  },
  {
    id: "obstacles",
    name: "阻绝器材：钢拒马、HESCO、货柜、车辆与铁丝网",
    cat: "障碍与工兵",
    status: "已列装",
    stages: ["contain", "depth", "capital"],
    role: "封堵桥梁、隧道、机场与路口，构成杀伤盒与阻绝带。",
    qty: "桃园机场 60 米阻绝带；淡江大桥约 200 米障碍带",
    note: "常以民用车辆、货柜与公交车替代，需法规与征用程序支持。",
    conf: "confirmed",
    src: "TSM（GMU）2026-10 · Storm Media 2026-08-28",
    url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/",
    img: "b13-hesco",
  },
  {
    id: "mine",
    name: "陆上与近岸布雷、爆破阻绝",
    cat: "障碍与工兵",
    status: "已列装",
    stages: ["contain", "depth", "protract"],
    role: "汉光 42 号演练含防御性布雷与摧毁可能被占用的设施。",
    qty: "未公布",
    note: "地雷与爆破对平民的长期危害（战后清除）见「平民影响」页。",
    conf: "reported",
    src: "Brookings 2026-09-21",
    url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/",
  },
  {
    id: "leo",
    name: "LEO 卫星通信与备援网络",
    cat: "指挥通信",
    status: "测试中",
    stages: ["protract"],
    role: "手机网速降级 30 分钟的演练中，检验基站车、无线电与低轨卫星通信。",
    qty: "14 个县市参与；2026-08-07 与 08-13 分区进行",
    note: "指挥「不依赖上级也能续战」的前提。",
    conf: "confirmed",
    src: "Brookings 2026-09-21 · Epoch Times 2026-08-05",
    url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/",
  },
];

export interface UbCivilItem {
  id: string;
  name: string;
  tw: string; // 台方公开措施
  gap: string; // 外界指出的缺口
  nums?: string[]; // 关键数字
  conf: UbConf;
  src: string;
  url: string;
  img?: string;
}

export const UB_CIVIL: UbCivilItem[] = [
  {
    id: "shelter",
    name: "空袭预警、避难设施与疏散",
    tw: "警报：一声 15 秒长音与两声 5 秒短音；解除：连续 90 秒。手机推送含最近避难所地图；行动原则「地下优于地上、室内优于室外、远离外墙与窗户」。2025 年起《万安》与《民安》合并为「城镇韧性演习」。",
    gap: "多数避难所是地下停车场与地下室，通风、电力、物资不一定充足；并非专用掩体。有受访民众称缺乏避难期间的行动指引。",
    nums: ["89,405 处避难设施（2023-04）", "约 10 万处（2025 年媒体估计，含全部已知地下空间）", "台北市 4,600 余处，称可容纳约 1,200 万人（2022）", "西门站约 3.4 万人"],
    conf: "confirmed",
    src: "全动署手册 2023 · 总统府纪要 2025-06 · Reuters 2022-08 · The Guardian 2025-07",
    url: "https://adma.mnd.gov.tw/files/web/191/file_up/100004/1392/All-Out%20Defense%20Contingency%20Handbook.pdf",
    img: "b13-shelter-sign",
  },
  {
    id: "evac",
    name: "战区平民的撤离与安置",
    tw: "「战时收容救济站」约 60% 设在学校；按社区发放米、油、盐、奶粉、液化石油气。2025 年演习共动员 4.6 万人、1.6 万车机；动员演习首次用实兵实物，约 1.7 万人参与。",
    gap: "封桥、断路、拒止与平民撤离的路线存在冲突；全国海岸撤离路线以陆路为主，海陆衔接仍待补强；全国 22 县市的撤离计划由后备司令部与中央紧急应变中心协调，尚在演练完善中。",
    nums: ["约 60% 收容所使用学校设施", "4.6 万人 / 1.6 万车机（2025 防空演练）", "5.2 万人已受训灾防志愿者，目标 400 万（2025-07 副部长说法）"],
    conf: "confirmed",
    src: "国防部「全社会防卫韧性」· 总统府纪要 2025-06 · Guardian 2025-07",
    url: "https://www.mnd.gov.tw/en/publication/126",
    img: "b13-relief-station",
  },
  {
    id: "street",
    name: "街区战斗对居民的直接影响",
    tw: "手册建议：遇到疑似敌军应迅速离开或躲入远离门窗的安全处；不挑衅、不激怒武装人员；不拍摄、上传我方部队动态。",
    gap: "在高密度城市，杀伤盒、据点与指挥所处于居民楼群中；外界对类似案例（摩苏尔约近一年、荷台达约六个月、马拉维等）的总结是：持续的城镇战会以弹药高消耗、大面积建筑损毁与大量平民伤亡为特点。",
    nums: ["台北市人口密度约 9,575 人/平方公里（2020）", "台湾约 78% 人口居住在城市（外界引用）"],
    conf: "reported",
    src: "Stimson 2025-09 · USNI Proceedings 2023-02 · Taipei Times 2025-09",
    url: "https://www.usni.org/magazines/proceedings/2023/february/win-urban-war-taiwan",
    img: "b13-taipei-streets",
  },
  {
    id: "infra",
    name: "水、电、通信与燃料",
    tw: "紧急时汽油配给，电力优先公共服务、民生与关键产业；水只要电力设施不损就持续供应；备援通信（基站车、卫星、无线电）已测试。",
    gap: "关键基础设施（炼油、电力、港口）既是防护对象，也可能被「拒止」；一旦被毁，居民须长期应对停电、停水、断网。",
    nums: ["2026-08：14 县市手机上网降速 30 分钟演练", "手册建议家庭备 3 天至 1 周物资"],
    conf: "confirmed",
    src: "总统府纪要 2025-06 · CNN 2025-11-18 · Brookings 2026-09",
    url: "https://www.cnn.com/2025/11/18/asia/taiwan-handbook-china-invasion-disasters-intl-hnk",
    img: "b13-kaohsiung-port",
  },
  {
    id: "medical",
    name: "批量伤员与医疗",
    tw: "「扩大急救医院」、战时伤亡救护演练、军民医疗资源共享；动员演习含指定紧急责任医院与救济站的协同。",
    gap: "外界指出民众的急救与社区协调训练仍不足，医院与殡仪承载能力在大规模战斗下将受极大压力。",
    conf: "reported",
    src: "总统府纪要 2025-06 · 国防部 2025-10",
    url: "https://english.president.gov.tw/File/Doc/7ead1c95-840d-4e3a-8089-5d17d3cb22e5",
    img: "b13-relief-station",
  },
  {
    id: "info",
    name: "信息与认知战",
    tw: "手册明确：任何「政府投降」「军队战败」的消息都是假的；提示使用部分中国品牌设备与应用的风险；演习含反认知战科目。",
    gap: "在断网与降速时，如何让民众获得可信信息是未解难题。",
    conf: "confirmed",
    src: "Taipei Times 2025-09-13 · CNN 2025-11-18",
    url: "https://www.taipeitimes.com/News/taiwan/archives/2025/09/13/2003843719",
  },
  {
    id: "occupied",
    name: "被占区居民",
    tw: "台方手册：家被占领时，能自由行动者尽快前往收容救济站；不能行动者不要挑衅、保持冷静；不要在敌军撤离前返家。",
    gap: "留守人员着便服与民用车辆行动，使区分原则面临挑战；国际人道法要求冲突各方区分战斗人员与平民，并采取防范措施。",
    conf: "confirmed",
    src: "全动署手册 2023 · 风传媒 2026-08",
    url: "https://adma.mnd.gov.tw/files/web/191/file_up/100004/1392/All-Out%20Defense%20Contingency%20Handbook.pdf",
  },
  {
    id: "estimate",
    name: "伤亡估计（存争议）",
    tw: "2021-11 台方时任防务部门负责人邱国正否认存在「首周 24 万人伤亡」的评估，称那是动员规模而非伤亡预估。",
    gap: "「2005 年外泄评估：首周 4 万军人阵亡、平民伤亡为军人的 3–5 倍，合计约 24 万」流传于媒体，但并非官方确认；本站仅作为争议数字列出，不作为估算依据。",
    conf: "unverified",
    src: "Taiwan News 2021-11-02",
    url: "https://taiwannews.com.tw/news/4332657",
  },
];

export interface UbCase {
  name: string;
  yr: string;
  note: string;
  img?: string;
  imgNote?: string;
}

export const UB_CASES: UbCase[] = [
  { name: "摩苏尔（伊拉克）", yr: "2016–2017", note: "外界（USNI）称战斗持续近一年；城市大量毁损。", img: "b13-mosul", imgNote: "摩苏尔战后废墟（公有领域）" },
  { name: "马里乌波尔（乌克兰）", yr: "2022", note: "高密度住宅区被围困与炮击，包括人群聚集的剧院建筑被毁，成为城镇战中平民受害的标志性案例。", img: "b13-mariupol", imgNote: "马里乌波尔德拉马剧院被毁后（CC BY-SA）" },
  { name: "荷台达与马拉维", yr: "2017–2018", note: "USNI 文章以此说明：城镇战消耗大、进展慢；马拉维一战还以 105 毫米榴弹炮近距离轰击来拆除墙体。" },
];

export interface UbGap {
  who: string; // 外界评价者
  text: string;
  conf: UbConf;
  src: string;
  url: string;
}

export const UB_GAPS: UbGap[] = [
  { who: "Brookings（2026-09）", text: "汉光 42 号并未证明台湾能「击败」登陆，公开信息也不足以得出该结论；其价值在于第一次认真演练「防线被突破后如何继续作战」，包括保指挥、保领导层与宪兵城镇作战。", conf: "reported", src: "Brookings", url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/" },
  { who: "Modern War Institute（2026-09）", text: "演训类型广，但深度相对战时所需规模有限；需要数百万人被动员、庞大弹药与补给储备，以及在大规模基础设施损毁、供应链断裂与渗透下继续抵抗的能力。", conf: "reported", src: "MWI", url: "https://mwi.westpoint.edu/is-taiwan-preparing-for-a-long-war/" },
  { who: "Chieh Chung（风传媒/评论）", text: "三个缺口：隧道与地下空间既是守方通道也是对方渗透通道，需专用装备与封堵流程；云豹 30 毫米机炮破墙能力不足；夜间车队开车灯违反灯火管制。", conf: "reported", src: "Newswav / Storm Media", url: "https://newswav.com/article/opinion-han-kuang-42-revealed-three-gaps-that-could-cost-taiwan-the-battle-A2609_HDEnjg" },
  { who: "Global Taiwan Institute（2025-08）", text: "城镇韧性演习大多让平民「被动等待」；部分避难所老旧、不可用或不能运作；若冲突不止数天，这些措施远远不够，需要把平民从「听令」转为主动参与者，并建立志愿者数字平台。", conf: "reported", src: "GTI", url: "https://globaltaiwan.org/2025/08/taiwans-path-to-whole-of-society-resilience/" },
  { who: "Stimson（2025-09）", text: "台湾城市密度高，海滩后方不是稻田就是大城市；对任何一方来说，城镇战都代价高昂，占领后的治理也会很困难。", conf: "reported", src: "Stimson", url: "https://www.stimson.org/wp-content/uploads/2025/09/Taiwan-Invasion-Realities_PDF.pdf" },
  { who: "The Diplomat（2026-02）", text: "解放军相关高校研究在探索城镇作战用的自主无人机群；自主系统在室内与地下环境区分平民的难度大，外界担忧这会放大平民伤害。", conf: "reported", src: "The Diplomat", url: "https://thediplomat.com/2026/02/machines-in-the-alleyways-chinas-bet-on-autonomous-urban-warfare/" },
];

export interface UbPla {
  point: string;
  text: string;
  conf: UbConf;
  src: string;
  url: string;
}

/** 外界对解放军城镇作战的公开研判（非中国政府表态） */
export const UB_PLA: UbPla[] = [
  { point: "先孤立、再分割", text: "美国陆军 ATP《中国战术》（2021）与 2026 年美国陆军研究摘要：解放军会先以火力与网络手段切断通信与补给，再以多方向任务编组把城市分割成孤立小块，最后逐块歼灭被围守军。", conf: "reported", src: "U.S. Army 研究 26-1160", url: "https://api.army.mil/e2/c/downloads/2026/06/03/0fd680a9/no-26-1160-hamas-tactics-in-gaza-lessons-for-the-urban-defense-of-taiwan-june-26.pdf" },
  { point: "重视港口与关键设施", text: "USNI 文章认为中国方面的规划强调占领并保障港口以维持后续投送，因此登陆后势必转入城镇作战。", conf: "reported", src: "USNI Proceedings 2023-02", url: "https://www.usni.org/magazines/proceedings/2023/february/win-urban-war-taiwan" },
  { point: "无人机与自主系统", text: "外界称解放军相关研究在探索城镇作战用无人机群；东部战区演训中也有相关科目。以上为外界研判，非官方说明。", conf: "reported", src: "The Diplomat 2026-02", url: "https://thediplomat.com/2026/02/machines-in-the-alleyways-chinas-bet-on-autonomous-urban-warfare/" },
];

export interface UbVoice {
  date: string;
  who: string;
  text: string;
  src: string;
  url: string;
}

/** 中国政府发言——原文摘录，保持原文用词（沿用本站前述批次已收录的原文） */
export const UB_VOICES: UbVoice[] = [
  {
    date: "2025-12-18",
    who: "国台办发言人 陈斌华",
    text: "民进党当局顽固“倚美谋独”“以武谋独”，不断鼓吹所谓“防卫决心”，不惜把台湾变成“火药桶”“弹药库”，不惜让台湾民众充当“台独”炮灰，只会给台湾同胞带来深重灾难……正告民进党当局，祖国统一势不可挡，如果“台独”分裂势力胆敢突破红线，我们必将迎头痛击。",
    src: "国台办 2025-12-18",
    url: "https://cn.chinadiplomacy.org.cn/2025-12/18/content_118235363.shtml",
  },
  {
    date: "2026-09-30",
    who: "国务院台办发言人 张晗",
    text: "赖清德当局顽固坚持“台独”分裂立场，妄图“以武谋独”、“倚外谋独”，变本加厉挥霍台湾民众血汗钱。巨额防务投入不仅挤占岛内民生社会福利开支，损害台湾民众切身利益，更将台湾一步步推向更加危险的境地，裹挟台湾民众成为“台独”炮灰。",
    src: "中新网 / 新浪 2026-09-30",
    url: "https://finance.sina.cn/2026-09-30/detail-initqkpm2287294.d.html",
  },
];

export interface UbExercise {
  date: string;
  name: string;
  what: string;
  link: string;
  url: string;
}

export const UB_EXERCISES: UbExercise[] = [
  { date: "2025-07-09~18", name: "汉光 41 号（10 天 9 夜）", what: "首次把实兵演习延至 10 天；新增桥梁阻绝与捷运机动；总统府称城镇韧性演习与之并行（台北、台中、台南为加强版，22 县市同步防空演练）。", link: "纵深防御、持久作战", url: "https://www.mnd.gov.tw/en/news/pressrelease/84610/436" },
  { date: "2025-07-15~18", name: "2025 城镇韧性（防空）演习", what: "万安与民安合并；30 分钟警报疏散与交管；全国 22 县市同步；动员演习首次实兵实物，约 1.7 万人参与；同期「通信 35 号」后备动员逾 2.2 万人，到位率 99.3%。", link: "平民避难与动员", url: "https://www.mnd.gov.tw/en/publication/126" },
  { date: "2025-09-16", name: "《全民国防手册》", what: "全动署发布；包括敌军进入时的行为指引与「投降消息皆假」的提示；约 1,100 万份分送约 980 万户。", link: "平民指引", url: "https://www.cnn.com/2025/11/18/asia/taiwan-handbook-china-invasion-disasters-intl-hnk" },
  { date: "2026-01-18", name: "宪兵防空连成立", what: "宪兵第 228 营设防空连，装备刺针与标枪，士林驻地。", link: "首都防御", url: "https://www.globalsecurity.org/wmd/library/news/taiwan/2026/taiwan-260118-cna01.htm" },
  { date: "2026-05-12", name: "淡江大桥通车", what: "连接八里与淡水；防务人士认为若对方控制该桥可快速经关渡平原逼近台北，促使首次桥梁阻绝演练。", link: "纵深拒止", url: "https://world.storm.mg/articles/1160172" },
  { date: "2026-08-05~14", name: "汉光 42 号（10 天 9 夜）", what: "四阶段：战备部署、战力防护与保存、联合反登陆、纵深防御与持久战；约 117 项公布科目，后两阶段占 87 项；台北后备旅与 137 旅全旅动员（约 5,000 人）；首都警备指挥部亮相；淡江桥 200 米障碍带；光复桥据点；板南线宪兵机动；台中大甲区合成城镇演练；留守行动首次披露；手机降速测试。", link: "本页全部阶段", url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/" },
  { date: "2026-10-12", name: "宪兵扩编披露", what: "五年兵力规划：宪兵 5,600→11,000 人，任务转为摩托化步兵，采购 M-ACE、T112、智能瞄具、遥控武器站、云梯车。", link: "首都防御", url: "https://www.taipeitimes.com/News/front/archives/2026/10/12/2003865800" },
  { date: "2026-10-24", name: "陆军重组方向披露", what: "以火力与科技降低对人数的依赖：重组炮兵、无人机并入炮指部、空军警卫扩为旅级、订购 2,000 架 Altius 系列。", link: "武器与编制", url: "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522" },
];

export interface UbSource {
  title: string;
  org: string;
  date: string;
  url: string;
  kind: string;
}

export const UB_SOURCES: UbSource[] = [
  { title: "汉光 41 号规划、城镇韧性演习（国防部记者会）", org: "台湾地区防务部门", date: "2025-07-01", url: "https://www.mnd.gov.tw/en/news/pressrelease/84610/436", kind: "官方" },
  { title: "全社会防卫韧性（2025 年演习成果）", org: "台湾地区防务部门", date: "2025-10-01", url: "https://www.mnd.gov.tw/en/publication/126", kind: "官方" },
  { title: "全民国防手册（2023）", org: "全动署", date: "2023", url: "https://adma.mnd.gov.tw/files/web/191/file_up/100004/1392/All-Out%20Defense%20Contingency%20Handbook.pdf", kind: "官方" },
  { title: "总统府会议纪要（韧性委员会）", org: "台湾地区领导人办公室", date: "2025-06-26", url: "https://english.president.gov.tw/File/Doc/7ead1c95-840d-4e3a-8089-5d17d3cb22e5", kind: "官方" },
  { title: "汉光 42 号情景说明", org: "Taipei Times", date: "2026-07-28", url: "https://www.taipeitimes.com/News/taiwan/archives/2026/07/28/2003861536", kind: "媒体" },
  { title: "Han Kuang 42 Debrief", org: "Taiwan Security Monitor（GMU）", date: "2026-10-22", url: "https://tsm.schar.gmu.edu/han-kuang-42-debrief/", kind: "智库" },
  { title: "Han Kuang 42: Learning to fight after things go wrong", org: "Brookings", date: "2026-09-21", url: "https://www.brookings.edu/articles/han-kuang-42-learning-to-fight-after-things-go-wrong/", kind: "智库" },
  { title: "Is Taiwan Preparing for a Long War?", org: "Modern War Institute", date: "2026-09-03", url: "https://mwi.westpoint.edu/is-taiwan-preparing-for-a-long-war/", kind: "智库" },
  { title: "Military police's role to be expanded to combat", org: "Taipei Times", date: "2026-10-12", url: "https://www.taipeitimes.com/News/front/archives/2026/10/12/2003865800", kind: "媒体" },
  { title: "Military to restructure on tech, firepower", org: "Taipei Times", date: "2026-10-24", url: "https://www.taipeitimes.com/News/front/archives/2026/10/24/2003866522", kind: "媒体" },
  { title: "Taiwan's new military police unit equipped with Stingers and Javelins", org: "CNA / GlobalSecurity", date: "2026-01-18", url: "https://www.globalsecurity.org/wmd/library/news/taiwan/2026/taiwan-260118-cna01.htm", kind: "媒体" },
  { title: "Reservists conduct rifle and mortar drills in Taipei", org: "Focus Taiwan / CNA", date: "2026-08-05", url: "https://focustaiwan.tw/politics/202608050017", kind: "媒体" },
  { title: "Taiwan's big military drills reveal its unspoken blueprint", org: "Business Insider", date: "2026-09", url: "https://www.businessinsider.com/how-taiwans-drills-reveal-unspoken-blueprint-for-chinese-invasion-2026-9", kind: "媒体" },
  { title: "Opinion | Taiwan's Military Must Be a Stone, Not an Egg", org: "风传媒（Chieh Chung）", date: "2026-08-28", url: "https://world.storm.mg/articles/1160172", kind: "评论" },
  { title: "Han Kuang 42 Revealed Three Gaps…", org: "Newswav（评论）", date: "2026-08", url: "https://newswav.com/article/opinion-han-kuang-42-revealed-three-gaps-that-could-cost-taiwan-the-battle-A2609_HDEnjg", kind: "评论" },
  { title: "'Preparation is our only option': sirens wail…", org: "The Guardian", date: "2025-07-17", url: "https://www.theguardian.com/world/2025/jul/17/taiwan-simulates-china-attack-city-streets-urban-warfare-annual-drill", kind: "媒体" },
  { title: "Taiwan's Path to Whole of Society Resilience", org: "Global Taiwan Institute", date: "2025-08", url: "https://globaltaiwan.org/2025/08/taiwans-path-to-whole-of-society-resilience/", kind: "智库" },
  { title: "Hamas Tactics in Gaza: Lessons for the Urban Defense of Taiwan", org: "U.S. Army（研究摘要）", date: "2026-06-03", url: "https://api.army.mil/e2/c/downloads/2026/06/03/0fd680a9/no-26-1160-hamas-tactics-in-gaza-lessons-for-the-urban-defense-of-taiwan-june-26.pdf", kind: "智库" },
  { title: "Machines in the Alleyways", org: "The Diplomat", date: "2026-02-03", url: "https://thediplomat.com/2026/02/machines-in-the-alleyways-chinas-bet-on-autonomous-urban-warfare/", kind: "媒体" },
  { title: "Win the Urban War in Taiwan", org: "USNI Proceedings", date: "2023-02", url: "https://www.usni.org/magazines/proceedings/2023/february/win-urban-war-taiwan", kind: "智库" },
  { title: "Taiwan Invasion Realities", org: "Stimson Center", date: "2025-09", url: "https://www.stimson.org/wp-content/uploads/2025/09/Taiwan-Invasion-Realities_PDF.pdf", kind: "智库" },
  { title: "Taiwan's Overall Defense Concept, Explained", org: "The Diplomat", date: "2020-11", url: "https://thediplomat.com/2020/11/taiwans-overall-defense-concept-explained/", kind: "媒体" },
  { title: "Taiwan rolls out handbook…", org: "CNN", date: "2025-11-18", url: "https://www.cnn.com/2025/11/18/asia/taiwan-handbook-china-invasion-disasters-intl-hnk", kind: "媒体" },
  { title: "From subway stations to shopping malls, Taiwan prepares its air-raid shelters", org: "Reuters", date: "2022-08-02", url: "https://www.reuters.com/world/asia-pacific/subway-stations-shopping-malls-taiwan-prepares-its-air-raid-shelters-2022-08-02/", kind: "媒体" },
  { title: "Chiu denies 240,000 casualties report", org: "Taiwan News", date: "2021-11-02", url: "https://taiwannews.com.tw/news/4332657", kind: "媒体" },
];

export const UB_BOUNDARY: string[] = [
  "只收录公开信息。台方对城镇防御的具体阵地、兵力、弹药与计划均未公布，本页是公开演训与采购披露的汇总，不是完整作战计划。",
  "不含坐标、街区级阵地、部队代号与可用于实际作战的细节；对重要数字区分「官方确认 / 媒体报道 / 外界建议」。",
  "「外界研判」「评论」不代表台方、解放军或本站；部分来源是评论文章，已标注。",
  "城镇战对平民的伤害并不取决于哪一方；本站不对任何一方使用武力的合法性作判断，仅列出各方公开的措施、外界指出的缺口与国际人道法的一般原则。",
  "中国政府的立场以官方发言原文为准（见「中国政府表态」栏）；本站未收录任何未公开的军事计划。",
];
