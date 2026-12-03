import type { RecordItem } from "./core";
import { EXTRA_RECORDS } from "./extra/records";

const r = (type: RecordItem["type"], ref: string, date: string, title: string, confidence: RecordItem["confidence"], body?: string, sourceUrl?: string): RecordItem => ({ type, ref, date, title, body, confidence, sourceUrl });

export const RECORDS: RecordItem[] = [
  // ---- F-16V ----
  r("equipment", "f16v", "2019-08-20", "美国国会收到 66 架 F-16 Block 70 军售通知", "confirmed", "总额约 80 亿美元，含发动机、雷达、导弹等。"),
  r("equipment", "f16v", "2023-12", "公开报道交付延迟", "reported", "生产线迁移、供应链与软件整合问题导致首批交付推迟。"),
  r("equipment", "f16v", "2025-03", "首架 Block 70 在美国举行出厂仪式", "reported", "仪式在美国举行，抵台时间当时尚未确定。"),
  r("equipment", "f16v", "2026-02", "洛马获 3.285 亿美元合同，为台湾 F-16 提供 IRST21 Legion-ES 红外搜索跟踪系统", "reported", undefined, "https://www.twz.com/air/taiwans-first-f-16-block-70s-have-finally-arrived"),
  r("equipment", "f16v", "2026-08-17", "首批两架自美国格林维尔起飞，在夏威夷停留逾一个月", "reported", "原因报道包括检查与加油机调度、电子战系统尚未完全就绪。"),
  r("equipment", "f16v", "2026-10-02", "首批 2 架 (6727/6728) 经关岛抵志航基地", "confirmed", "未随机装载 AN/ALQ-254(V)1 Viper Shield，台湾地区防务部门称测试进度正常。", "https://focustaiwan.tw/politics/202610020020"),
  r("equipment", "f16v", "2026-11-08", "第二批 3 架 (6729/6731/6732) 抵台，累计 5/66", "confirmed", "空军称已建立稳定的生产与交付流程；其中一位飞行员据报为台湾首批女性 F-16 飞行员之一。", "https://focustaiwan.tw/politics/202611080004"),
  // ---- M1A2T ----
  r("equipment", "m1a2t", "2019-07-08", "美国批准 108 辆 M1A2T 销售", "confirmed", "含 M2 机枪、M240 机枪及训练支持。"),
  r("equipment", "m1a2t", "2024-12", "首批 38 辆抵台", "reported"),
  r("equipment", "m1a2t", "2025-07", "第二批 42 辆抵台", "reported", "累计 80 辆。"),
  r("equipment", "m1a2t", "2026-04-27", "最后 28 辆抵台北港", "confirmed", "108 辆全部交付，案件结案；后续转换训练、质量评估与射击/机动演练。", "https://tsm.schar.gmu.edu/taiwan-arms-sale-backlog-april-2026-update/"),
  // ---- HCDS ----
  r("equipment", "hcds", "2020-10-26", "美国批准 HCDS 军售", "confirmed", "含 100 具发射车、400 枚导弹、25 套雷达。"),
  r("equipment", "hcds", "2026-03", "DSCA 署长在众院听证会确认对台交付优先于沙特", "reported"),
  r("equipment", "hcds", "2026-08-04", "台湾地区防务部门决标美国至台湾运输合同", "confirmed", "新台币 2.5 亿元，履约 2026-08-01 至 2028-07-31，显示交付到 2028 年中结束。", "https://tsm.schar.gmu.edu/category/arms-sales-backlog/"),
  // ---- HIMARS ----
  r("equipment", "himars", "2024", "首批 11 具抵台", "reported", "较原计划提前交付。"),
  r("equipment", "himars", "2025-03-20", "台湾地区防务部门称第二批 18 具将提前至 2026 年交付", "reported", "原定 2027 年；共购 29 具。", "https://www.globalsecurity.org/wmd/library/news/taiwan/2025/taiwan-250320-cna02.htm"),
  r("equipment", "himars-2025", "2025-12-17", "美国批准 82 具 HIMARS 追加军售", "confirmed", "含 1,203 枚精准火箭、420 枚战术导弹。"),
  r("equipment", "himars-2025", "2026-04", "台湾地区防务部门向 AIT 发出 39.2 亿美元合同", "confirmed", "预计 2032-12 完成。"),
  r("equipment", "himars-2025", "2026-07-15", "美陆军授出 4.39 亿美元 ATACMS 合同", "confirmed", "预计 2031-02 完成。"),
  // ---- 海鲲 ----
  r("equipment", "hai-kun", "2020-04-24", "签署建造合约", "reported"),
  r("equipment", "hai-kun", "2023-09-28", "命名下水", "confirmed", "原计划 2024 年交付，试验进展慢于预期。"),
  r("equipment", "hai-kun", "2025-11", "错过合约交付期限", "reported", "中船按日支付约 19 万新台币罚款，并称受「来自中国的政治压力」影响关键设备采购。"),
  r("equipment", "hai-kun", "2026-01-29", "首次潜航测试", "confirmed"),
  r("equipment", "hai-kun", "2026-06", "完成训练鱼雷发射试验", "reported", "测试目标探测、射控解算、发射与导引。"),
  r("equipment", "hai-kun", "2026-10-02", "完成第 23 次出海、第 17 次潜航测试", "reported"),
  r("equipment", "hai-kun", "2026-11-24", "第 26 次出海、第 20 次潜航测试", "confirmed", "距上次 10-15 出海近一个月，期间原厂技术人员来台支援。", "https://focustaiwan.tw/politics/202611240015"),
  // ---- NASAMS ----
  r("equipment", "nasams", "2024-10-25", "军售获批", "reported", "3 套系统，含雷达、发射车。"),
  r("equipment", "nasams", "2026-02", "媒体称台湾拟再购 9 套", "reported", "受特别预算僵局拖累。"),
  // ---- MQ-9B ----
  r("equipment", "mq-9b", "2026-03", "两架 MQ-9B 在美举行交接仪式", "reported", "仍留美继续测试。"),
  r("equipment", "mq-9b", "2026-06-21", "CNA：MQ-9B 已在台湾待组装与试飞", "reported"),
  r("equipment", "mq-9b", "2026-09-14", "一架 MQ-9B 在花莲基地附近首飞", "reported"),
  // ---- M109A7 ----
  r("equipment", "m109a7", "2025-12-17", "美国批准 60 门 M109A7", "confirmed"),
  r("equipment", "m109a7", "2026-05", "自由时报：交付最早 2030 年", "reported", "台湾地区防务部门同时规划提高 202 厂 155mm 炮弹产能。"),
  // ---- 特别预算 ----
  r("equipment", "tw-drones", "2026-06", "台湾地区行政机构提出 2,100 亿新台币国产无人机专案", "confirmed", "208,200 架滨海攻击无人机、1,446 架侦察无人机、1,320 艘无人艇。"),
  r("equipment", "strong-bow", "2025-10-10", "台湾地区领导人赖清德提出「台湾之盾」", "confirmed"),
  r("equipment", "strong-bow", "2025-09", "中科院与 Anduril 签署 Barracuda-500 巡航导弹与水下无人载具共同生产协议", "reported", "首个与美企正式共同生产的台湾机构。"),
  // ---- 日本 ----
  r("equipment", "jp-tomahawk", "2023-11-17", "美国批准向日本出售 400 枚战斧", "confirmed"),
  r("equipment", "jp-tomahawk", "2026", "日本首次接收战斧交付", "reported", "预计装备改装后的鸟海号驱逐舰，之后扩展至另 7 艘。"),
  r("equipment", "jp-type12", "2026-03-09", "首批发射车运抵健军驻屯地，居民抗议", "confirmed"),
  r("equipment", "jp-type12", "2026-03-31", "25 式地对舰导弹形成战力", "confirmed", "同日 25 式 HVGP 部署富士驻屯地。", "https://www.military.com/daily-news/2026/03/31/japan-deploys-its-first-long-range-missiles.html"),
  // ---- 站点 ----
  r("site", "leshan-radar", "2013", "新型远程预警雷达启用", "confirmed", "AN/FPS-115 预警雷达，覆盖范围深入大陆。"),
  r("site", "chiayi-ab", "2023-12", "F-16A/B 升级为 F-16V 完成", "reported"),
  r("site", "chihhang-ab", "2023-12-01", "第7战术战斗机联队成军", "confirmed"),
  r("site", "chihhang-ab", "2026-10-02", "首批 Block 70 抵达", "confirmed"),
  r("site", "kadena", "2024-01", "F-15C/D 退役与轮换换装", "reported", "美空军宣布逐步退役嘉手纳 F-15C/D，轮换部署其他战机，并计划换装 F-15EX。"),
  r("site", "yonaguni", "2016-03-28", "沿岸监视队新编", "confirmed", "日本最西端驻屯地设立。"),
  r("site", "yonaguni", "2022-08-04", "中国导弹落入周边海域", "confirmed", "解放军军演期间导弹落入与那国、波照间附近日本专属经济区。"),
  r("site", "yonaguni", "2026-02", "防卫相宣布部署 03 式中程防空导弹", "confirmed", "完成目标约 2030–2031 年度。"),
  r("site", "lal-lo", "2023-02-01", "纳入 EDCA 新增场地", "confirmed"),
  r("site", "zuoying-naval", "2023-09-28", "海鲲号下水后继续在高雄造船厂进行试验", "reported"),
  r("site", "kinmen-defense", "2024-02-14", "快艇事件后海警进入限制水域常态化", "confirmed"),
  r("site", "kinmen-defense", "2026-10", "ISW/AEI 统计当月 4 次海警进入金门限制水域", "reported"),
  r("site", "kengun", "2026-03-31", "25 式地对舰导弹部署", "confirmed"),
  r("site", "iwakuni", "2025-09-11", "「堤丰」参加日美演习，临时部署", "reported"),
  r("site", "kaohsiung-port", "2025-12-29", "官媒称「正义使命」以封控高雄港为课题", "confirmed"),
  r("site", "keelung-port", "2025-12-29", "官媒称「正义使命」以封控基隆港为课题", "confirmed"),
  r("site", "hukou-armor", "2026-04", "108 辆 M1A2T 全数抵台，进入转换训练", "reported"),
];
RECORDS.push(...EXTRA_RECORDS);
