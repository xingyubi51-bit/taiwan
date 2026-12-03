# 台海态势 · 两岸专题与公开信息图谱（2016 – 2026-12）

基于**公开信息**整理的台湾兵力部署、防线配置、重要装备采购/到货/布置，以及台、美、日、大陆的政策与军事动向时间线。
每条数据都带「可信度」标签（官方/多源确认 · 媒体报道 · 待核实）与来源链接，所有图片附 Wikimedia Commons 署名与许可。

> 数据核对至 **2026-12-03**。坐标为公开地图近似位置；防线为人工示意，不代表实际工事。本项目以大陆视角整理，内容依据公开史料与官方文件，用语规范见 `docs/WORDING.md`。

## 页面

| 路径（hash 路由） | 内容 |
| --- | --- |
| `#/` | 首页：关键数字、最新动态、装备进度 |
| `#/mainland` | **两岸专题**：一个中国原则、历史脉络、同根同源、经贸与惠台措施、宝岛风物图集 |
| `#/map` | 3D 地图（MapLibre：地形/卫星/3D 建筑/防线/实时军机），按阵营·类型·装备筛选；无 WebGL/无网络自动提供「示意图」模式 |
| `#/sites`、`#/sites/:slug` | 兵力与防线：台/美/日 90 个点位，驻军、装备布置、记录、相关事件、附近点位 |
| `#/equipment`、`#/equipment/:slug` | 61 项装备：订购、到货、布置、最新进展 |
| `#/timeline` | 161 条事件，按国家/类型/年份/重大事件/关键词筛选，年份分布条 |
| `#/stats` | 解放军军机架次、军售积压、台/陆/日预算、所谓「邦交国」变化、汉光年表、环台演习对照图表 |
| `#/us` `#/japan` `#/china` `#/taiwan` | 各方法律政策框架、2025–2026 最新动向、关键事实、观察点 |
| `#/library`、`#/library?tab=glossary`、`#/library?tab=gallery` | 资料库：7 篇专题长文、38 条名词表、106 张图库（含署名与许可） |
| `#/data` | 数据中心：导出 JSON/CSV、补录自定义点位/事件/备注（存本机）、来源与图片署名 |

全站搜索：按 `/` 或 `Ctrl/⌘ + K`。

## 本次更新（相对原仓库 xingyubi51-bit/taiwan）

- 数据更新到 2026 年 12 月初：F-16V Block 70 首批抵台（5/66）、M1A2T 108 辆交付完毕、MQ-9B 抵台、海鲲号 26 次出海、
  2025-12 美国 111 亿美元军售与「正义使命-2025」、2026-05 台湾地区立法机构 7,800 亿特别条例、2027 国防预算 1.1225 兆、
  日本 25 式地对舰导弹/HVGP 部署、日本防卫白皮书、习近平—特朗普 2026 年两次会晤、2026-10/11 未命名大规模行动、2026-11-28 地方选举等。
- 点位 50 → 66，装备 22 → 42，事件 62 → 124，部队/布置/到货/记录大幅扩充；新增统计图表页与「台湾」页。
- **所有图片本地化**（`src/assets/img`，67 张，来自 Wikimedia Commons，逐张保留作者/许可/链接），不再依赖外链库存图。
- 技术栈由 Next.js + PostgreSQL 改为 **纯前端 Vite + React + Tailwind**，数据内置于 `src/data`，构建为单个 `dist/index.html`，无需数据库即可部署到任何静态托管。
  原 `/admin` 录入功能改为「数据中心」（浏览器本地存储 + JSON 备份/恢复）。
- 适应性与操作性：移动端抽屉导航/底部详情抽屉、粘性筛选条、筛选状态写入 URL、可分享链接、全站搜索、图片点击放大、键盘可操作地图标记、减少动态效果偏好、WebGL 缺失降级。

## 2026-12 扩充内容（第三批 · 大陆视角）

* 新增 `#/mainland` 两岸专题：基本立场、事实速览、历史脉络（230 年—2025 年共 31 个节点）、8 篇专题、33 张图的风物与历史图集。
* 资料库：专题 7 → 15 篇，名词表 38 → 58 条；时间线 161 → 178 条；本地图片 106 → 139 张（均保留 Commons 署名）。
* 全站统一为大陆口径用语（`docs/WORDING.md`），`tools/normalize-wording.mjs` 可重复执行；台湾页、大陆页、日本涉台错误言论、钓鱼岛等条目重写。
* 说明：已移除 `reference/`（原 Next.js 仓库存档，含未规范的旧表述）。

## 2026-12 扩充内容（第二批）

* 点位 66 → **90**：台中港/台北港、台湾地区防务部门、台湾地区领导人办公室、中科院、彭佳屿；座间、厚木、珍珠港、印太司令部、苏比克湾及菲律宾 EDCA 五处场地；筑城、千岁、小松、百里、下地岛、大凑、相浦、鹿屋等日本基地。
* 装备 → **61**：E-2K、T-5 勇鹰、光华六号、康定级、P-3C、UH-60M；F-35B(岩国)、MV-22、乔治·华盛顿号、第 15 驱逐舰分舰队；大鲸级、最上级、10 式、16 式、P-1、V-22、E-2D、AAV-7、03 式中 SAM。
* 事件 124 → **161**：所谓「邦交国」变化、美国与日本法案/2+2/机构调整、汉光演习、东海与西太平洋的新事件。
* 新增 **资料库** 页（专题长文 / 名词表 / 图库）；统计页增加台/陆/日预算对照、所谓「邦交国」变化、汉光年表、1995–96 危机。
* 新增 **38 张**本地图片（共 106 张），逐张保留 Commons 署名；`data-export/` 与 `docs/SOURCES.md` 同步更新。
* 新增 `tools/export-data.mjs`：一条命令重新生成完整 JSON 与各表 CSV。

## 开发

```bash
npm install
npm run dev        # 本地开发
npm run build      # 生成 dist/index.html（单文件，含全部图片与数据）
npm run preview    # 本地预览构建产物
node tools/export-data.mjs   # 重新导出 data-export/（JSON + CSV）
```

## 部署

构建产物只有 `dist/index.html` 一个文件（约 5.9 MB，gzip 约 3.4 MB），**不需要数据库和 Node 服务端**，任何静态托管都能用：

- **GitHub Pages**：把 `dist/index.html` 推到 `gh-pages` 分支，或加一个 Actions 工作流跑 `npm ci && npm run build` 再发布 `dist`；仓库设置 → Pages 选对应来源。
- **Cloudflare Pages / Netlify / Vercel**：导入本仓库，构建命令 `npm run build`，输出目录 `dist`。
- **自己服务器 / 内网**：把 `dist/index.html` 丢到任意 Web 目录即可；甚至可以直接双击本地打开（地图底图与实时军机需要联网）。

注意：`dist/` 已在 `.gitignore` 里，仓库只存源码；上线时由构建生成。

## 目录

```
src/
  data/            # 全部数据（sites / orgs / equipment / events / records / stats / countries / credits.json）
  assets/img/      # 本地图片（Wikimedia Commons，署名见 credits.json 与「数据中心 → 来源与署名」）
  lib/             # router（hash 路由）、store（自定义数据 + 索引 + 导出）、images
  components/      # Shell（导航/搜索）、ui（徽章/照片/事件列表）
  pages/           # Home / MapPage / Sites / Equipment / Timeline / Country / Stats / DataCenter
data-export/       # 完整数据集 JSON 及各表 CSV 快照
docs/              # CHANGELOG、来源清单
tools/             # 图片抓取脚本（Commons 搜索 + 许可过滤 + 压缩）
```

## 更新数据的方法

1. 编辑 `src/data/*.ts`（事件加在 `events.ts` 的数组里即可，会自动排序）。
2. 新增图片：放入 `src/assets/img/xxx.jpg` 并在 `src/data/credits.json` 增加同名 key 的署名信息，再在条目的 `img` 字段引用。
3. `npm run build` 验证。

## 图片与数据许可

图片版权归原作者所有，按各自 Wikimedia Commons 许可（CC BY / CC BY-SA / CC0 / 公有领域）使用，详见署名表。
文字数据为对公开报道的整理与概括，请以原始来源为准。
