// ============ 视频与图片素材 ============
// 视频全部来自 Wikimedia Commons（美军官方视频为公有领域；台湾中央社视频为 CC BY 3.0），页面内以 <video> 直接引用 Commons 文件，
// 需联网播放；如无法播放，可点击「Commons 页面」查看来源与许可。非公共领域的素材均已标明出处与许可。
export interface VideoItem {
  id: string;
  title: string;
  desc: string;
  side: "TW" | "US" | "JP";
  url: string;
  page: string;
  mb: number;
  dur: number; // 秒
  license: string;
  author: string;
  tags: string[];
}

export const VIDEOS: VideoItem[] = [
  { id: "mlr-rd25", title: "第12海军陆战濒海团参加「坚决之龙-25」", desc: "美军驻冲绳第12濒海团在美日联合演习中分散部署与射击训练的官方宣传片。", side: "US", url: "https://upload.wikimedia.org/wikipedia/commons/3/3c/12th_MLR_Executes_Resolute_Dragon_25_%28988462%29.webm", page: "https://commons.wikimedia.org/wiki/File:12th_MLR_Executes_Resolute_Dragon_25_(988462).webm", mb: 13.4, dur: 31, license: "公有领域（美国政府作品）", author: "U.S. Marines 3MD / Cpl. Shayla Kuhn", tags: ["美军", "冲绳", "濒海团", "岛链"] },
  { id: "rd26", title: "「可信的威慑」：美海军陆战队与日本自卫队参加「坚决之龙-2026」", desc: "2026 年美日联合演习片段，涉及日本自卫队与美军联合行动。", side: "US", url: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Credible_Deterrence-_U_S_Marines_and_Japan_Self-Defense_Force_in_Resolute_Dragon_2026_%281013919%29.webm", page: "https://commons.wikimedia.org/wiki/File:Credible_Deterrence-_U_S_Marines_and_Japan_Self-Defense_Force_in_Resolute_Dragon_2026_(1013919).webm", mb: 20.2, dur: 60, license: "公有领域（美国政府作品）", author: "U.S. Marines III-MEF / Sgt. Jackson Ricker", tags: ["美日联合", "2026", "演习"] },
  { id: "miyako", title: "「坚决之龙-26」：日美在宫古岛陆上自卫队驻屯地的联合演练", desc: "美军拍摄的宫古驻屯地联合救灾/行动演练片段，画面可见宫古岛驻屯地。", side: "JP", url: "https://upload.wikimedia.org/wikipedia/commons/3/3d/JSDF_Bilateral_HA-DR_at_Camp_Miyako_for_Resolute_Dragon_26_%281014405%29.webm", page: "https://commons.wikimedia.org/wiki/File:JSDF_Bilateral_HA-DR_at_Camp_Miyako_for_Resolute_Dragon_26_(1014405).webm", mb: 22.5, dur: 60, license: "公有领域（美国政府作品）", author: "U.S. Marine Corps / Lance Cpl. Nathan Saucier", tags: ["日本", "宫古岛", "驻屯地"] },
  { id: "nmesis", title: "C-130J 自巴斯科运送 NMESIS（巴丹群岛）", desc: "美军空运 NMESIS 海上拒止系统离开菲律宾巴丹群岛的画面，反映前沿分散部署思路。", side: "US", url: "https://upload.wikimedia.org/wikipedia/commons/5/58/Pacific_Update-_C-130J_Transports_NMESIS_from_Basco_%28961305%29.webm", page: "https://commons.wikimedia.org/wiki/File:Pacific_Update-_C-130J_Transports_NMESIS_from_Basco_(961305).webm", mb: 26.1, dur: 60, license: "公有领域（美国政府作品）", author: "U.S. Navy MC-J / Tech. Sgt. Nicole Leidholm", tags: ["菲律宾", "巴丹", "NMESIS", "空运"] },
  { id: "typhon", title: "「坚决之龙-25」：岩国基地「台风」导弹系统媒体活动", desc: "美日联合演习中美军陆军「台风」中程导弹系统在日本岩国的媒体展示。", side: "US", url: "https://upload.wikimedia.org/wikipedia/commons/8/86/Resolute_Dragon_25%2C_Typhon_Media_Engagement%2C_Marine_Corps_Air_Station_Iwakuni%2C_Japan_%28984022%29.webm", page: "https://commons.wikimedia.org/wiki/File:Resolute_Dragon_25,_Typhon_Media_Engagement,_Marine_Corps_Air_Station_Iwakuni,_Japan_(984022).webm", mb: 11.4, dur: 60, license: "公有领域（美国政府作品）", author: "U.S. Marine Corps and Army / Lance Cpl. Saul Hernandez", tags: ["Typhon", "岩国", "中程导弹"] },
  { id: "sinkex", title: "环太平洋-2022 击沉演练（SINKEX）", desc: "多国对退役舰艇进行反舰导弹实弹击沉演练，参考反舰火力思路。", side: "US", url: "https://upload.wikimedia.org/wikipedia/commons/8/87/RIMPAC_2022_SINKEX.webm", page: "https://commons.wikimedia.org/wiki/File:RIMPAC_2022_SINKEX.webm", mb: 5.7, dur: 70, license: "公有领域", author: "Courtesy Asset", tags: ["反舰", "环太", "实弹"] },
  { id: "cm32", title: "云豹八轮甲车 春巡首亮相（台湾中央社）", desc: "台军 CM-32 云豹八轮装甲车在春季巡演中公开亮相（台湾中央社）。", side: "TW", url: "https://upload.wikimedia.org/wikipedia/commons/6/6a/%E9%9B%B2%E8%B1%B9%E5%85%AB%E8%BC%AA%E7%94%B2%E8%BB%8A_%E6%98%A5%E5%B7%A1%E9%A6%96%E4%BA%AE%E7%9B%B8.webm", page: "https://commons.wikimedia.org/wiki/File:%E9%9B%B2%E8%B1%B9%E5%85%AB%E8%BC%AA%E7%94%B2%E8%BB%8A_%E6%98%A5%E5%B7%A1%E9%A6%96%E4%BA%AE%E7%9B%B8.webm", mb: 20.1, dur: 74, license: "CC BY 3.0", author: "The Central News Agency (CNA Taiwan)", tags: ["台军", "装甲车", "机械化"] },
  { id: "cna-spring-2015", title: "春节巡弋：雷霆2000、云豹八轮甲车与复仇者飞弹首次联合操演（中央社，2015-01-27）", desc: "台军陆军在炮兵火力掩护下以战车与特战人员夺回目标区的操演画面；可看到云豹轮甲车（CM-32/33 系列）与雷霆二千多管火箭车。", side: "TW", url: "https://upload.wikimedia.org/wikipedia/commons/6/6a/%E9%9B%B2%E8%B1%B9%E5%85%AB%E8%BC%AA%E7%94%B2%E8%BB%8A_%E6%98%A5%E5%B7%A1%E9%A6%96%E4%BA%AE%E7%9B%B8.webm", page: "https://commons.wikimedia.org/wiki/File:%E9%9B%B2%E8%B1%B9%E5%85%AB%E8%BC%AA%E7%94%B2%E8%BB%8A_%E6%98%A5%E5%B7%A1%E9%A6%96%E4%BA%AE%E7%9B%B8.webm", mb: 21, dur: 0, license: "CC BY 3.0", author: "The Central News Agency (CNA Taiwan)", tags: ["台军", "陆军", "云豹", "雷霆二千"] },
  { id: "cna-kaohsiung-2015", title: "陆战队「高雄港反突击实兵演练」首度公开（中央社，2015-01-28）", desc: "陆战队模拟武装人员夺占码头后的反突击演练：用手持式无人飞行器与红隼近程反装甲火箭夺回码头，反映台方对港口防务的设想。", side: "TW", url: "https://upload.wikimedia.org/wikipedia/commons/5/55/%E5%85%A9%E5%B2%B8%E7%9B%B4%E8%88%AA%E6%87%89%E8%AE%8A%E9%83%A8%E9%9A%8A_%E9%A6%96%E5%BA%A6%E5%85%AC%E9%96%8B%E6%93%8D%E6%BC%94.webm", page: "https://commons.wikimedia.org/wiki/File:%E5%85%A9%E5%B2%B8%E7%9B%B4%E8%88%AA%E6%87%89%E8%AE%8A%E9%83%A8%E9%9A%8A_%E9%A6%96%E5%BA%A6%E5%85%AC%E9%96%8B%E6%93%8D%E6%BC%94.webm", mb: 54, dur: 0, license: "CC BY 3.0", author: "The Central News Agency (CNA Taiwan)", tags: ["台军", "陆战队", "港口防务", "高雄"] },
  { id: "rimpac22", title: "环太平洋-2022：反舰打击沉没演练（美国海军）", desc: "多国参与的实弹击沉训练片段，用于直观了解外界讨论的「反舰火力」概念；与台海无直接对应关系。", side: "US", url: "https://upload.wikimedia.org/wikipedia/commons/8/87/RIMPAC_2022_SINKEX.webm", page: "https://commons.wikimedia.org/wiki/File:RIMPAC_2022_SINKEX.webm", mb: 5, dur: 0, license: "Public domain", author: "U.S. Navy / DVIDS（Wikimedia Commons）", tags: ["美军", "反舰", "RIMPAC"] },
];

// 非公共领域或有来源说明的外部视频（仅提供链接，不嵌入）
export const EXTERNAL_LINKS: { title: string; by: string; url: string; note: string }[] = [
  { title: "台湾地区防务部门「汉光」演习专区与新闻稿", by: "台湾地区防务部门（mnd.gov.tw）", url: "https://www.mnd.gov.tw/en/news/pressrelease/84610/436", note: "官方公布的汉光 41 号演习计划与城镇韧性演习安排（英文）。" },
  { title: "美国国会研究处：Taiwan: Background and US Relations (IF12481)", by: "美国国会研究处（CRS）", url: "https://www.congress.gov/crs_external_products/IF/HTML/IF12481.html", note: "最新一版（2026-06）对台军售与安全援助机制概述。" },
  { title: "CSIS：The First Battle of the Next War（PDF 全文）", by: "CSIS", url: "https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/230109_Cancian_FirstBattle_NextWar.pdf", note: "兵棋推演原报告，含战损统计与政策建议。" },
  { title: "日本防卫省：第15旅团师团化说明（地方媒体）", by: "八重山日报", url: "https://www.yaeyama-nippo.co.jp/article/36652", note: "冲绳防卫局向冲绳县知事说明改编计划（2026-11-26）。" },
  { title: "航空自卫队：南西空エリア基地一览", by: "日本防卫省/航空自卫队", url: "https://www.mod.go.jp/asdf/base/south/", note: "那霸基地与各分屯基地、部队清单。" },
  { title: "自由军武频道：漢光42號 雷霆2000 反登陆火力演练", by: "《自由时报》（图文）", url: "https://def.ltn.com.tw/article/breakingnews/5532703", note: "台媒报道，用于核对台方公开信息。" },
  { title: "美国商务部 trade.gov：台湾——高度自动化与自主系统（含 48,750 架无人机采购分型）", by: "美国商务部国际贸易署", url: "https://www.trade.gov/country-commercial-guides/taiwan-highly-automated-and-autonomous-systems", note: "A–E 五型的数量与指标；全部要求台湾制造、禁用大陆零件。" },
  { title: "全球台湾研究所（GTI）：台湾通往全社会韧性之路", by: "GTI", url: "https://globaltaiwan.org/2025/08/taiwans-path-to-whole-of-society-resilience/", note: "全动署、民防、城镇韧性演习的评估。" },
  { title: "GMF：Taiwan's Push for Societal Resilience（2026-02）", by: "美国德国马歇尔基金会", url: "https://www.gmfus.org/news/taiwans-push-societal-resilience", note: "全社会防卫韧性委员会五大面向与 6 个月目标。" },
  { title: "《台北时报》：逾 300 万人登录民防（审计报告）", by: "《台北时报》", url: "https://www.taipeitimes.com/News/front/archives/2026/07/27/2003861436", note: "台湾地区审计部门对全民防卫动员执行状况的盘点。" },
  { title: "The Diplomat：Taiwan's drone budget debate drags on", by: "The Diplomat", url: "https://thediplomat.com/2026/08/as-taiwans-drone-budget-debate-drags-on-time-is-running-out/", note: "无人机特别条例与预算博弈。" },
  { title: "中央社：205 厂搬迁高雄大树", by: "中央社", url: "https://www.cna.com.tw/news/aipl/202608300047.aspx", note: "军备局 4 个兵工厂的分工与最新动向。" },
];

// 本次新增的照片（均已本地化，署名见 credits.json 与「数据中心 → 来源与署名」）
export interface GalleryGroup {
  title: string;
  desc: string;
  keys: string[];
}
export const NEW_GALLERY: GalleryGroup[] = [
  { title: "台军装备与演习", desc: "汉光演习、雷霆2000、M60A3、AAV-7、CM-34 及松山机场。", keys: ["tw-hankuang", "tw-thunder2000", "tw-m60a3", "tw-aav7", "cm34", "tw-songshan", "m1a2t", "hf3"] },
  { title: "滩岸、港口与防御设施（公开景观与设施照片）", desc: "照片为公开景观，非军事设施位置说明；拒马/反登陆桩与金门翟山坑道为台方公开的设施类型。", keys: ["tw-obstacle", "tw-zhaishan", "tw-bali", "tw-budai", "tw-fulong", "tw-jhongjiao", "tw-toucheng", "tw-luzhu"] },
  { title: "日本南西方向", desc: "第15旅团、水陆机动团、航空自卫队 F-15J 与护卫舰「加贺」。", keys: ["jp-15bde", "jp-arbd", "jp-f15j", "jp-kaga", "s-miyako", "s-ishigaki", "s-yonaguni", "type12"] },
  { title: "美军前沿与后勤", desc: "嘉手纳 F-15C、P-8A、里根号、关岛 B-52、C-17 与联合后勤滩岸设施（JLOTS）。", keys: ["us-kadena", "us-p8", "us-reagan", "us-straitdd", "us-guam", "us-c17", "us-jlots", "us-mlr"] },
  { title: "动员、民防与产业（新增）", desc: "无人机业者大会、台北航太防务展、T91 步枪、万安空袭演习、汉翔、防空避难标识、云豹轮甲车；均为 Commons 公开照片，标题照实标注。", keys: ["tw-drone", "tw-taidex", "tw-t112", "tw-airraid", "tw-aidc", "tw-shelter", "tw-cm32"] },
  { title: "日本南西：那霸（新增）", desc: "航空自卫队 F-15J（照片摄于关岛 Cope North 演习）与陆自第15旅团那霸驻屯地纪念活动。", keys: ["jp-naha", "jp-camp-naha"] },
];
