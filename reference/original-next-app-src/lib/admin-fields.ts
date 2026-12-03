export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "select" | "site" | "equipment" | "entity" | "line";
  options?: [string, string][];
  required?: boolean;
  placeholder?: string;
};

const AFF: [string, string][] = [
  ["TW", "台湾"],
  ["US", "美军"],
  ["JP", "日本自卫队"],
];
const CONF: [string, string][] = [
  ["reported", "媒体报道"],
  ["confirmed", "官方/多源确认"],
  ["unverified", "待核实"],
];

export const ADMIN_ENTITIES: Record<string, { label: string; fields: Field[] }> = {
  sites: {
    label: "地图点位 / 防线 / 基地",
    fields: [
      { name: "slug", label: "英文标识(slug，唯一)", type: "text", required: true, placeholder: "例如 taichung-port" },
      { name: "name", label: "名称", type: "text", required: true },
      { name: "nameEn", label: "英文名", type: "text" },
      { name: "affiliation", label: "归属", type: "select", required: true, options: AFF },
      {
        name: "type",
        label: "类型",
        type: "select",
        required: true,
        options: [
          ["airbase", "空军基地"],
          ["naval", "海军基地/港口"],
          ["army", "陆军/防卫部"],
          ["missile", "导弹/防空阵地"],
          ["radar", "雷达/预警站"],
          ["defense_line", "防线"],
          ["island", "外岛防卫"],
          ["hq", "指挥机构"],
          ["garrison", "驻屯地"],
        ],
      },
      { name: "region", label: "地区", type: "text" },
      { name: "lat", label: "纬度 lat", type: "number", required: true },
      { name: "lng", label: "经度 lng", type: "number", required: true },
      { name: "line", label: "防线/区域折线 (可选，每行 `经度,纬度`)", type: "line" },
      { name: "summary", label: "摘要", type: "textarea" },
      { name: "details", label: "详细说明", type: "textarea" },
      { name: "status", label: "状态", type: "text", placeholder: "现役/建设中/示意…" },
      { name: "confidence", label: "可信度", type: "select", options: CONF },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
  units: {
    label: "部队 / 单位",
    fields: [
      { name: "siteId", label: "驻地点位", type: "site" },
      { name: "name", label: "名称", type: "text", required: true },
      { name: "nameEn", label: "英文名", type: "text" },
      { name: "affiliation", label: "归属", type: "select", required: true, options: AFF },
      { name: "branch", label: "军种", type: "text" },
      { name: "echelon", label: "层级", type: "text", placeholder: "联队/旅/司令部" },
      { name: "strength", label: "兵力规模", type: "text" },
      { name: "equipmentSummary", label: "主要装备", type: "text" },
      { name: "notes", label: "备注", type: "textarea" },
      { name: "confidence", label: "可信度", type: "select", options: CONF },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
  equipment: {
    label: "装备目录 (常规/特殊)",
    fields: [
      { name: "slug", label: "英文标识(slug，唯一)", type: "text", required: true },
      { name: "name", label: "名称", type: "text", required: true },
      { name: "nameEn", label: "英文名", type: "text" },
      { name: "operator", label: "使用方", type: "select", required: true, options: AFF },
      {
        name: "tier",
        label: "类别",
        type: "select",
        required: true,
        options: [
          ["conventional", "常规装备"],
          ["special", "特殊/战局关键装备"],
        ],
      },
      { name: "category", label: "装备类型", type: "text", placeholder: "战斗机/反舰导弹…" },
      { name: "origin", label: "来源国", type: "text" },
      { name: "manufacturer", label: "制造商", type: "text" },
      { name: "summary", label: "简介", type: "textarea" },
      { name: "impact", label: "对战局的影响", type: "textarea" },
      { name: "orderedQty", label: "订购数量", type: "number" },
      { name: "deliveredQty", label: "已交付数量", type: "number" },
      {
        name: "status",
        label: "采购状态",
        type: "select",
        required: true,
        options: [
          ["planned", "规划中"],
          ["approved", "已获批"],
          ["ordered", "已签约/待交付"],
          ["partial", "部分交付"],
          ["delivered", "全部交付"],
          ["in_service", "现役"],
          ["delayed", "延迟"],
        ],
      },
      { name: "contractDate", label: "签约/获批时间", type: "text", placeholder: "2024-10" },
      { name: "deliveryWindow", label: "交付期", type: "text" },
      { name: "valueUsdM", label: "金额(百万美元)", type: "number" },
      { name: "confidence", label: "可信度", type: "select", options: CONF },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
  deployments: {
    label: "装备布置 (装备 → 点位)",
    fields: [
      { name: "equipmentId", label: "装备", type: "equipment", required: true },
      { name: "siteId", label: "点位", type: "site", required: true },
      { name: "quantity", label: "数量", type: "number" },
      { name: "asOf", label: "时间点", type: "text", placeholder: "2025-03" },
      { name: "note", label: "说明", type: "textarea" },
      { name: "confidence", label: "可信度", type: "select", options: CONF },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
  deliveries: {
    label: "到货 / 交付记录",
    fields: [
      { name: "equipmentId", label: "装备", type: "equipment", required: true },
      { name: "date", label: "日期", type: "text", required: true, placeholder: "2025-07 或 2025-07-12" },
      { name: "qty", label: "数量", type: "number" },
      { name: "note", label: "说明", type: "textarea" },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
  events: {
    label: "时间线事件 (政策/发言/军售/军演…)",
    fields: [
      { name: "date", label: "日期 YYYY-MM-DD", type: "text", required: true, placeholder: "2025-12-17" },
      {
        name: "country",
        label: "主体",
        type: "select",
        required: true,
        options: [
          ["TW", "台湾"],
          ["US", "美国"],
          ["JP", "日本"],
          ["CN", "大陆/解放军"],
        ],
      },
      {
        name: "kind",
        label: "类型",
        type: "select",
        required: true,
        options: [
          ["policy", "政策"],
          ["statement", "发言"],
          ["arms_sale", "军售/采购"],
          ["military", "军事动向"],
          ["exercise", "演习/军演"],
          ["deployment", "部署/驻扎"],
        ],
      },
      { name: "title", label: "标题", type: "text", required: true },
      { name: "summary", label: "摘要", type: "textarea" },
      { name: "actor", label: "发言人/机构", type: "text" },
      {
        name: "importance",
        label: "重要性",
        type: "select",
        options: [
          ["3", "高"],
          ["2", "中"],
          ["1", "低"],
        ],
      },
      { name: "siteId", label: "关联点位 (可选)", type: "site" },
      { name: "confidence", label: "可信度", type: "select", options: CONF },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
  media: {
    label: "图片 / 视频",
    fields: [
      { name: "entity", label: "关联对象", type: "entity", required: true },
      {
        name: "kind",
        label: "媒体类型",
        type: "select",
        required: true,
        options: [
          ["image", "图片 (URL)"],
          ["video", "视频文件 (mp4 URL)"],
          ["youtube", "YouTube / B站 等嵌入链接"],
        ],
      },
      { name: "url", label: "媒体地址 URL", type: "text", required: true },
      { name: "thumbUrl", label: "缩略图 URL (可选)", type: "text" },
      { name: "caption", label: "说明", type: "textarea" },
      { name: "credit", label: "来源/版权", type: "text" },
    ],
  },
  records: {
    label: "记录 / 变更日志",
    fields: [
      { name: "entity", label: "关联对象", type: "entity", required: true },
      { name: "date", label: "日期", type: "text", required: true, placeholder: "2025-07" },
      { name: "title", label: "标题", type: "text", required: true },
      { name: "body", label: "内容", type: "textarea" },
      { name: "confidence", label: "可信度", type: "select", options: CONF },
      { name: "sourceUrl", label: "来源链接", type: "text" },
    ],
  },
};
