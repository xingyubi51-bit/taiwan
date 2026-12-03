import type { Delivery, Deploy, Unit } from "./core";
import { EXTRA_UNITS, EXTRA_DEPLOYMENTS, EXTRA_DELIVERIES } from "./extra/orgs";

export const UNITS: Unit[] = [
  // ---- 台湾 ----
  { site: "chiayi-ab", name: "空军第4战术战斗机联队", nameEn: "4th Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "F-16V (Block 20 升级型)", notes: "F-16A/B 升级为 F-16V 后的主力联队之一。", confidence: "confirmed", img: "f16v" },
  { site: "hualien-ab", name: "空军第401战术混合联队", nameEn: "401st Tactical Composite Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "F-16V；MQ-9B 试飞地", notes: "东部战力保存的关键部队。", confidence: "confirmed" },
  { site: "chihhang-ab", name: "空军第7战术战斗机联队", nameEn: "7th Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "F-16V Block 70 (新购 66 架，已抵 5 架)", notes: "2023-12-01 成军，分三阶段组建中队；飞行员与维修人员分批赴美转换训练。", confidence: "confirmed", img: "f16v" },
  { site: "cck-ab", name: "空军第427战术战斗机联队", nameEn: "427th Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "IDF 经国号", confidence: "confirmed", img: "idf" },
  { site: "tainan-ab", name: "空军第443战术混合联队", nameEn: "443rd Tactical Composite Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "IDF 经国号 / AJT 教练机", confidence: "reported" },
  { site: "hsinchu-ab", name: "空军第2战术战斗机联队", nameEn: "2nd Tactical Fighter Wing", affiliation: "TW", branch: "空军", echelon: "联队", equipmentSummary: "幻象 2000-5", confidence: "confirmed", img: "mirage" },
  { site: "zuoying-naval", name: "海军舰队指挥部", nameEn: "ROC Navy Fleet Command", affiliation: "TW", branch: "海军", echelon: "司令部", equipmentSummary: "基隆级、成功级、拉法叶级、沱江级等", notes: "具体舰艇编成待补充。", confidence: "confirmed", img: "keelung" },
  { site: "zuoying-naval", name: "海军潜艇指挥部", nameEn: "ROCN Submarine Command", affiliation: "TW", branch: "海军", echelon: "指挥部", equipmentSummary: "海龙级潜艇 2 艘；海鲲号 (试验中)", notes: "海龙级为 1980 年代荷兰建造；海鲲号交付后需 6 个月至 1 年以上整合认证（专家估计）。", confidence: "reported", img: "chienlung" },
  { site: "zuoying-naval", name: "海军陆战队指挥部", nameEn: "ROC Marine Corps Command", affiliation: "TW", branch: "海军陆战队", echelon: "司令部", equipmentSummary: "两栖装甲车、岸防", notes: "下辖多个陆战旅，细节待补充。", confidence: "confirmed", img: "marine" },
  { site: "penghu-magong", name: "澎湖防卫指挥部", nameEn: "Penghu Defense Command", affiliation: "TW", branch: "陆军", echelon: "防卫部", confidence: "confirmed" },
  { site: "kinmen-defense", name: "金门防卫指挥部", nameEn: "Kinmen Defense Command", affiliation: "TW", branch: "陆军", echelon: "防卫部", confidence: "confirmed" },
  { site: "matsu-defense", name: "马祖防卫指挥部", nameEn: "Matsu Defense Command", affiliation: "TW", branch: "陆军", echelon: "防卫部", confidence: "confirmed" },
  { site: "longtan-army", name: "陆军司令部", nameEn: "ROC Army Command HQ", affiliation: "TW", branch: "陆军", echelon: "司令部", confidence: "confirmed" },
  { site: "longtan-army", name: "陆军航空特战指挥部 / 第601航空旅", nameEn: "Army Aviation & Special Forces Command", affiliation: "TW", branch: "陆军", echelon: "指挥部", equipmentSummary: "AH-64E、UH-60M、OH-58D、特战部队", confidence: "confirmed", img: "uh60m" },
  { site: "hukou-armor", name: "陆军装甲兵训练指挥部", nameEn: "Armor Training Command", affiliation: "TW", branch: "陆军", echelon: "指挥部", equipmentSummary: "M60A3、CM-11、M1A2T (训练/接装)", confidence: "reported", img: "cm11" },
  { site: "hukou-armor", name: "陆军装甲第584旅 (M1A2T 换装)", nameEn: "584th Armored Brigade", affiliation: "TW", branch: "陆军", echelon: "旅", equipmentSummary: "M1A2T", notes: "据台湾地区领导人办公室公开影像标题，2025-10 举行联兵三营换装 M1A2T 成军典礼；驻地待核实。", confidence: "reported", img: "m1a2t" },
  { site: "hengshan-cp", name: "台湾地区防务部门联合作战指挥中心", nameEn: "Joint Operations Command Center", affiliation: "TW", branch: "联合", echelon: "指挥中心", confidence: "unverified" },
  // ---- 美军 ----
  { site: "kadena", name: "第18联队", nameEn: "18th Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "F-15C/D (逐步退役)、KC-135、E-3、轮换战机", notes: "近年有 F-15EX 等新机型换装与轮换部署计划。", confidence: "reported", img: "f15ex" },
  { site: "yokosuka", name: "第7舰队", nameEn: "U.S. 7th Fleet", affiliation: "US", branch: "海军", echelon: "舰队", equipmentSummary: "前沿部署航母打击群、宙斯盾驱逐舰", confidence: "confirmed" },
  { site: "yokota", name: "驻日美军司令部 / 第五空军", nameEn: "USFJ / 5th Air Force", affiliation: "US", branch: "联合", echelon: "司令部", notes: "正推进升级为联合部队司令部。", confidence: "confirmed" },
  { site: "iwakuni", name: "第5航母航空联队 (CVW-5)", nameEn: "Carrier Air Wing Five", affiliation: "US", branch: "海军", echelon: "航空联队", equipmentSummary: "F/A-18E/F、EA-18G、E-2D 等", confidence: "confirmed" },
  { site: "camp-hansen", name: "海军陆战队第12濒海团", nameEn: "12th Marine Littoral Regiment", affiliation: "US", branch: "海军陆战队", echelon: "团", equipmentSummary: "NMESIS 反舰导弹、防空、后勤机动", notes: "2023 年 11 月组建，岛链分散作战核心。", confidence: "confirmed", img: "us-mlr" },
  { site: "osan", name: "第51战斗机联队", nameEn: "51st Fighter Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "F-16、A-10", confidence: "confirmed" },
  { site: "kunsan", name: "第8战斗机联队 (“狼群”)", nameEn: "8th Fighter Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "F-16", confidence: "confirmed" },
  { site: "andersen", name: "第36联队", nameEn: "36th Wing", affiliation: "US", branch: "空军", echelon: "联队", equipmentSummary: "B-52 / B-1 / B-2 轮换部署支援", confidence: "confirmed" },
  // ---- 日本 ----
  { site: "yonaguni", name: "与那国沿岸监视队", nameEn: "Yonaguni Coast Observation Unit", affiliation: "JP", branch: "陆上自卫队", echelon: "监视队", notes: "2016-03-28 新编。", confidence: "confirmed" },
  { site: "miyako", name: "宫古警备队 / 导弹部队", nameEn: "Miyako Garrison Unit", affiliation: "JP", branch: "陆上自卫队", echelon: "警备队", confidence: "reported" },
  { site: "naha", name: "第15旅", nameEn: "15th Brigade", affiliation: "JP", branch: "陆上自卫队", echelon: "旅", notes: "西南诸岛防卫主力。", confidence: "confirmed" },
  { site: "naha", name: "第9航空团", nameEn: "9th Air Wing", affiliation: "JP", branch: "航空自卫队", echelon: "航空团", equipmentSummary: "F-15J", confidence: "confirmed", img: "f2" },
  { site: "kengun", name: "第5地对舰导弹联队", nameEn: "5th Surface-to-Ship Missile Regiment", affiliation: "JP", branch: "陆上自卫队", echelon: "联队", equipmentSummary: "25 式地对舰导弹（改良型 12 式）", notes: "2026-03-31 起形成战力。", confidence: "confirmed", img: "type12" },
  { site: "katsuren", name: "第7地对舰导弹联队", nameEn: "7th Surface-to-Ship Missile Regiment", affiliation: "JP", branch: "陆上自卫队", echelon: "联队", notes: "据报道为改良型 12 式后续换装单位之一。", confidence: "reported" },
  { site: "yokosuka-jmsdf", name: "自卫舰队司令部", nameEn: "Self-Defense Fleet", affiliation: "JP", branch: "海上自卫队", echelon: "司令部", equipmentSummary: "出云级、爱宕/摩耶级宙斯盾舰", confidence: "confirmed", img: "izumo" },
];

export const DEPLOYMENTS: Deploy[] = [
  { equipment: "f16v-block20", site: "chiayi-ab", asOf: "2023", note: "升级型 F-16V (Block 20)。", confidence: "reported" },
  { equipment: "f16v-block20", site: "hualien-ab", asOf: "2023", note: "升级型 F-16V。", confidence: "reported" },
  { equipment: "f16v", site: "chihhang-ab", asOf: "2026-11", quantity: 5, note: "新购 Block 70：2026-10-02 抵 2 架，2026-11-08 抵 3 架，累计 5/66。", confidence: "confirmed" },
  { equipment: "idf", site: "cck-ab", note: "第427联队。", confidence: "reported" },
  { equipment: "idf", site: "tainan-ab", note: "第443联队。", confidence: "reported" },
  { equipment: "mirage2000", site: "hsinchu-ab", note: "第2联队。", confidence: "confirmed" },
  { equipment: "m1a2t", site: "hukou-armor", asOf: "2026-04", quantity: 108, note: "全数 108 辆抵台（38+42+28），进入转换训练与战备测评。", confidence: "reported" },
  { equipment: "ah-64e", site: "longtan-army", asOf: "2018", quantity: 30, note: "陆军航空特战指挥部（部分单位分散驻地）。", confidence: "reported" },
  { equipment: "hsiung-feng-3", site: "dongyin", asOf: "2017", note: "媒体报道有岸基部署，需持续核实。", confidence: "unverified" },
  { equipment: "hsiung-feng-3", site: "penghu-magong", note: "舰载与岸基部署均有公开报道。", confidence: "unverified" },
  { equipment: "hai-kun", site: "zuoying-naval", asOf: "2026-11", note: "高雄试验中；交付后预期部署左营潜艇基地。", confidence: "reported" },
  { equipment: "hai-lung", site: "zuoying-naval", note: "海军潜艇指挥部。", confidence: "reported" },
  { equipment: "tien-kung-3", site: "jiupeng-missile", note: "试射基地，并非作战部署点。", confidence: "confirmed" },
  { equipment: "pave-paws", site: "leshan-radar", asOf: "2013", quantity: 1, note: "2013 年启用，位于海拔约 2,700 米山顶。", confidence: "confirmed" },
  { equipment: "himars", site: "longtan-army", asOf: "2024", note: "接装部队与驻地未官方公开；2026-08 汉光42号演习中 HIMARS 参加分散与实射。", confidence: "unverified" },
  { equipment: "mq-9b", site: "hualien-ab", asOf: "2026-09", quantity: 2, note: "2026-09-14 一架 MQ-9B 被拍到在花莲基地附近首飞。", confidence: "reported" },
  { equipment: "us-nmesis", site: "batanes", asOf: "2025-04", note: "“肩并肩”演习期间被报道临时部署。", confidence: "reported" },
  { equipment: "us-nmesis", site: "camp-hansen", note: "第12濒海团装备方向。", confidence: "reported" },
  { equipment: "us-typhon", site: "iwakuni", asOf: "2025-09", note: "日美联合演习期间被报道临时部署。", confidence: "reported" },
  { equipment: "us-f15ex", site: "kadena", note: "计划换装 F-15EX，实际到位进度以官方发布为准。", confidence: "unverified" },
  { equipment: "jp-type12", site: "kengun", asOf: "2026-03", note: "2026-03-31 形成战力 (25 式地对舰导弹)。", confidence: "confirmed" },
  { equipment: "jp-hvgp", site: "camp-fuji", asOf: "2026-03", note: "2026-03-31 部署 25 式 HVGP。", confidence: "confirmed" },
  { equipment: "jp-f35", site: "nyutabaru", note: "F-35B 部署基地。", confidence: "reported" },
  { equipment: "jp-f35", site: "misawa", note: "F-35A 部队。", confidence: "reported" },
  { equipment: "jp-izumo", site: "yokosuka-jmsdf", note: "出云级母港之一。", confidence: "reported" },
  { equipment: "jp-f2", site: "naha", note: "改良 F-2 将配备空射型 12 式，2027 年度于百里基地起服役（计划）。", confidence: "reported" },
];

export const DELIVERIES: Delivery[] = [
  { equipment: "m1a2t", date: "2024-12", qty: 38, note: "第一批抵台。" },
  { equipment: "m1a2t", date: "2025-07", qty: 42, note: "第二批抵台（累计 80 辆）。" },
  { equipment: "m1a2t", date: "2026-04", qty: 28, note: "第三批（最后一批）抵台北港，累计 108 辆，案件结案（TSM / 自由时报）。" },
  { equipment: "himars", date: "2024", qty: 11, note: "首批 11 具交付，较原计划提前。" },
  { equipment: "ah-64e", date: "2018", qty: 30, note: "30 架完成交付。" },
  { equipment: "f16v", date: "2026-10-02", qty: 2, note: "6727、6728 抵志航基地，距原定 2023 年起交付已晚近 3 年。" },
  { equipment: "f16v", date: "2026-11-08", qty: 3, note: "6729、6731、6732 抵志航基地，累计 5/66。" },
  { equipment: "mq-9b", date: "2026-06", qty: 2, note: "两架在台组装测试 (CNA 6/21)；2026-09 首飞。" },
  { equipment: "hcds", date: "2025", note: "5 辆发射车与 1 辆雷达车等支援装备已交付；2026 年底前预计再交付 100 枚导弹。" },
];
UNITS.push(...EXTRA_UNITS);
DEPLOYMENTS.push(...EXTRA_DEPLOYMENTS);
DELIVERIES.push(...EXTRA_DELIVERIES);
