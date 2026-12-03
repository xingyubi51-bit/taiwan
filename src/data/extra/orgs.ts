import type { Delivery, Deploy, Unit } from "../core";

export const EXTRA_UNITS: Unit[] = [
  // ---- 台湾 ----
  { site: "mnd-hq", name: "台湾地区防务部门参谋本部", nameEn: "General Staff Headquarters, MND", affiliation: "TW", branch: "联合", echelon: "部", notes: "负责联合作战规划与三军指挥；战时依托衡山指挥所。", confidence: "confirmed" },
  { site: "ncsist", name: "国家中山科学研究院", nameEn: "NCSIST", affiliation: "TW", branch: "国防科研", echelon: "院", equipmentSummary: "雄风、天弓、天剑系列导弹；国造无人机、雷达与电子战", notes: "台湾地区防务部门所属研究机构，导弹年产能扩张是近年特别预算重点。", confidence: "confirmed", img: "s-ncsist" },
  { site: "fengshan-academy", name: "陆军官校", nameEn: "ROC Military Academy", affiliation: "TW", branch: "陆军", echelon: "学校", notes: "陆军军官养成；前身黄埔军校。", confidence: "confirmed" },
  { site: "gangshan-ab", name: "空军官校 (飞行训练)", nameEn: "ROC Air Force Academy", affiliation: "TW", branch: "空军", echelon: "学校", equipmentSummary: "T-5 勇鹰、AT-3 教练机", notes: "T-5 勇鹰自 2020 年起交付，用于取代 AT-3 与 F-5。", confidence: "reported" },
  // ---- 美军 ----
  { site: "camp-zama", name: "驻日美陆军司令部", nameEn: "U.S. Army Japan (USARJ)", affiliation: "US", branch: "陆军", echelon: "司令部", notes: "负责陆军在日本的指挥、与陆上自卫队的联合训练协调。", confidence: "confirmed", img: "s-zama" },
  { site: "pearl-harbor", name: "美国太平洋舰队司令部", nameEn: "U.S. Pacific Fleet (PACFLT)", affiliation: "US", branch: "海军", echelon: "司令部", notes: "管辖第三、第七舰队；位于珍珠港。", confidence: "confirmed" },
  { site: "indopacom-hq", name: "美国印太司令部", nameEn: "U.S. Indo-Pacific Command", affiliation: "US", branch: "联合", echelon: "战区司令部", notes: "统管驻日、驻韩美军及太平洋各军种司令部。", confidence: "confirmed" },
  // ---- 日本 ----
  { site: "ainoura", name: "水陆机动团 (ARDB)", nameEn: "Amphibious Rapid Deployment Brigade", affiliation: "JP", branch: "陆上自卫队", echelon: "团(旅级)", equipmentSummary: "AAV-7 两栖突击车、V-22 协同", notes: "2018-03 新编，日本首支专业两栖作战部队。", confidence: "confirmed", img: "s-ainoura" },
  { site: "kanoya", name: "第 1 航空群", nameEn: "JMSDF 1st Air Group", affiliation: "JP", branch: "海上自卫队", echelon: "航空群", equipmentSummary: "P-1 反潜巡逻机", confidence: "reported", img: "jp-p1" },
  { site: "tsuiki", name: "第 8 航空团", nameEn: "JASDF 8th Air Wing", affiliation: "JP", branch: "航空自卫队", echelon: "航空团", equipmentSummary: "F-2 战斗机", confidence: "reported" },
  { site: "chitose", name: "第 2 航空团", nameEn: "JASDF 2nd Air Wing", affiliation: "JP", branch: "航空自卫队", echelon: "航空团", equipmentSummary: "F-15J 战斗机", confidence: "reported" },
  { site: "komatsu", name: "第 6 航空团", nameEn: "JASDF 6th Air Wing", affiliation: "JP", branch: "航空自卫队", echelon: "航空团", equipmentSummary: "F-15J 战斗机", confidence: "reported" },
  { site: "ominato", name: "大凑地方队", nameEn: "Ominato District Force", affiliation: "JP", branch: "海上自卫队", echelon: "地方队", notes: "负责津轻海峡及日本北部海域警戒。", confidence: "confirmed" },
  { site: "atsugi", name: "第 4 航空群", nameEn: "JMSDF 4th Air Group", affiliation: "JP", branch: "海上自卫队", echelon: "航空群", notes: "与美国海军共用厚木设施。", confidence: "reported" },
];

export const EXTRA_DEPLOYMENTS: Deploy[] = [
  { equipment: "t-5-brave-eagle", site: "gangshan-ab", note: "空军官校飞行训练使用。", confidence: "reported" },
  { equipment: "p-3c", site: "pingtung-ab", note: "海军航空部队驻地。", confidence: "reported" },
  { equipment: "kang-ding", site: "zuoying-naval", note: "康定级主要停靠母港之一。", confidence: "reported" },
  { equipment: "us-f35b-iwakuni", site: "iwakuni", note: "VMFA-121 常态驻扎，F-35B 首个海外前沿中队。", confidence: "confirmed" },
  { equipment: "us-mv22", site: "futenma", note: "VMM-265 驻扎，2012 年起取代 CH-46E。", confidence: "confirmed" },
  { equipment: "us-cvn73", site: "yokosuka", note: "前沿部署核动力航母，第七舰队旗舰。", confidence: "confirmed" },
  { equipment: "us-desron15", site: "yokosuka", note: "第七舰队驱逐舰分舰队。", confidence: "reported" },
  { equipment: "jp-mogami", site: "yokosuka-jmsdf", note: "首舰最上号入港横须贺（据公开照片）。", confidence: "reported" },
  { equipment: "jp-taigei", site: "kure", note: "大鲸级潜艇母港之一。", confidence: "reported" },
  { equipment: "jp-p1", site: "kanoya", note: "P-1 反潜巡逻机驻地。", confidence: "reported" },
  { equipment: "jp-e2d", site: "misawa", note: "预警机部队。", confidence: "reported" },
  { equipment: "jp-aav7", site: "ainoura", note: "水陆机动团装备。", confidence: "reported" },
  { equipment: "jp-type03", site: "yonaguni", note: "2026-02 防卫省宣布的与那国部署计划，实际进度待核实。", confidence: "unverified" },
];

export const EXTRA_DELIVERIES: Delivery[] = [
  { equipment: "us-mv22", date: "2012-10", qty: 12, note: "首批 12 架 MV-22 抵达普天间。" },
  { equipment: "us-f35b-iwakuni", date: "2017-01", qty: 10, note: "VMFA-121 首批 10 架 F-35B 抵达岩国。" },
  { equipment: "us-cvn73", date: "2024-11", qty: 1, note: "乔治·华盛顿号再次抵达横须贺。" },
  { equipment: "jp-taigei", date: "2022-03", qty: 1, note: "首舰大鲸号服役。" },
  { equipment: "jp-mogami", date: "2022-04", qty: 1, note: "首舰最上号服役。" },
];
