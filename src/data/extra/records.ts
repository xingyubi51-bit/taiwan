import type { RecordItem } from "../core";

const r = (type: RecordItem["type"], ref: string, date: string, title: string, confidence: RecordItem["confidence"], body?: string, sourceUrl?: string): RecordItem => ({ type, ref, date, title, body, confidence, sourceUrl });

export const EXTRA_RECORDS: RecordItem[] = [
  r("site", "ncsist", "2021-11", "「海空战力提升计划」特别条例获台湾地区立法机构通过", "confirmed", "约 2,400 亿新台币，主要用于反舰导弹与海空装备采购并提高 NCSIST 导弹年产能。"),
  r("site", "ncsist", "2026-03-27", "台湾地区领导人视察 NCSIST", "confirmed", "台湾地区领导人办公室公开了台湾地区领导人赖清德视察中山科学研究院的照片与新闻稿。"),
  r("site", "taipei-port", "2024-12-10", "首批 38 辆 M1A2T 抵达台湾", "confirmed", "M1A2T 自美国海运抵台，卸载于台北港并运往湖口装甲基地。"),
  r("site", "taipei-port", "2026-04-27", "最后 28 辆 M1A2T 抵达台北港", "confirmed", "108 辆全数交付，美方案件结案。"),
  r("site", "camp-zama", "2024-07-28", "日美「2+2」宣布驻日美军升级为联合部队司令部", "confirmed", "座间的美陆军司令部作为陆军组成部分与新联合司令部协同。"),
  r("site", "ainoura", "2018-03-27", "水陆机动团新编", "confirmed", "日本陆自首支两栖作战部队，驻相浦驻屯地，约 2,100 人规模起步。"),
  r("site", "balabac", "2023-02-01", "美菲宣布 EDCA 新增四处场地", "confirmed", "新增场地包括巴拉巴克岛。"),
  r("site", "gamu-isabela", "2023-02-01", "列入 EDCA 新增场地", "confirmed", "位于吕宋岛东北的伊莎贝拉省。"),
  r("site", "shimojishima", "2024", "日本扩大「特定利用机场·港湾」制度", "reported", "增加九州、冲绳等地数十处民用设施的平时利用安排。"),
  r("site", "pearl-harbor", "2018-05-30", "太平洋司令部更名为印太司令部", "confirmed", "美军为强调印度洋与太平洋的连结，将原太平洋司令部更名为印太司令部。"),
  r("equipment", "us-f35b-iwakuni", "2017-01-18", "VMFA-121 首批 F-35B 抵达岩国", "confirmed", "F-35B 首次部署到海外前沿基地。"),
  r("equipment", "us-mv22", "2012-10-01", "MV-22 首批抵达冲绳普天间", "confirmed", "取代 CH-46E，引发冲绳当地对安全性的抗议。"),
  r("equipment", "jp-taigei", "2022-03-09", "大鲸号潜艇服役", "confirmed", "采用锂离子电池；日本海自潜艇进入 22 艘体制的最后一代。"),
  r("equipment", "jp-mogami", "2022-04-28", "最上号 (FFM-1) 服役", "confirmed", "首艘多功能紧凑型护卫舰。"),
  r("equipment", "t-5-brave-eagle", "2020-06", "T-5 勇鹰原型机首飞", "reported", "汉翔公开原型机试飞。"),
  r("equipment", "p-3c", "2013", "首批 P-3C 抵台", "reported", "来自美国海军退役整修，后续陆续完成交付。"),
  r("equipment", "kang-ding", "1996", "首艘康定级巡防舰服役", "confirmed", "以法国拉斐特级为基础。"),
];
