# 更新记录

## 2026-12 · 第十四批：城战轻型装备保有量（`#/citykit`）与既有信息完善

- 新页面 `#/citykit`（8 个标签页：概览 / 防空 / 反坦克 / 班组便携火炮 / 小型无人机 / 按使用单位 / 采购与交付时间线 / 口径冲突与来源），数据 `src/data/citykit.ts`：35 项装备、50 条使用单位记录、20 条时间线、6 项口径冲突、27 条来源。
- 核心数字：刺针新批 2,621 枚/763 具（陆军 2,235、海军 295、宪兵 91）；红隼逐案订购至少 12,125 具；标枪约 1,150 + 1,050 在途；TOW 4,650+ + 1,545 在途；120 毫米迫击炮 700+（+361）；班用机枪新购 2,060 挺；战斗相关无人机约 5,000 架 vs 48,750 架计划；人携式反无人机 635 套被排除。无公开数字的班组武器一律写「数量未公布」。
- **完善已有信息**：`inventory.ts` 的刺针、复仇者、标枪、TOW、反装甲火箭、迫击炮、陆军无人机条目改为新口径（并更换复仇者为台湾现场照片）；概览数字卡新增 4 张；`urban.ts` 的标枪/红隼/刺针/M-ACE 由「数量未公布」改为具体数字并链到新页；`drone.ts` 的 48,750 架条目补 A–E 分型。
- 导航、全站搜索（「城战装备」）、首页卡片已接入；页面标题更新。
- 工程（本仓库合并时处理）：
  - 该包仍不带 `himars-live.webm`，叠加式合并后 341/341 张图、13/13 段视频完整。
  - `package.json` 的 `build` 第九次被改回 `vite build`，已恢复 `node tools/build.mjs`。
  - README 同步：`index.html` 约 25.1 MB（gzip 17.2 MB）+ `videos/` 约 42 MB，图库 341 张。
- 新增 19 张照片（322 → 341，`credits.json` 同步）；`tools/fetch-batch14-images.mjs`、`tools/export-citykit.mjs`；`data-export/citykit-*.csv|json`；`docs/research/batch14-citykit.md`。
- 抓图逐张看图：剔除 5 张（越战小艇上的 81 毫米迫击炮、模型车上的 106 毫米无后座力炮、重复的复仇者、雷虎救援直升机、非台军型号的 20 毫米炮），换词重抓后保留。

## 2026-12 · 第十三批：滩头稳固之后的城镇防御、巷战战术、平民影响与武器（`#/urban`）

- 新页面 `#/urban`（9 个标签页），数据 `src/data/urban.ts`：5 个阶段、12 项战术、19 项武器、8 项平民影响、8 个演训节点、6 条外界评估、3 条对解放军城镇作战的公开研判、2 条中国政府发言原文、25 条来源。
- 导航、全站搜索（武器/战术/平民影响）与首页卡片已接入。
- 新增 22 张照片（300 → 322，`credits.json` 同步）；`tools/fetch-batch13-images.mjs`、`tools/export-urban.mjs`；`data-export/urban-*.csv|json`；`docs/research/batch13-urban-defense.md`。
- 说明：抓图脚本抓回的图逐张看图，剔除热力图、乡村景象、博物馆展品、他国部队、与题不符的炮管等后重抓，宁缺毋滥。
- 工程（本仓库合并时处理）：
  - 该包仍不带 `himars-live.webm`（第十一批补回的那段），叠加式合并后 13/13 段视频、322/322 张图完整。
  - `package.json` 的 `build` 第八次被改回 `vite build`，已恢复 `node tools/build.mjs`。
  - README 同步：`index.html` 约 23.9 MB（gzip 16.3 MB）+ `videos/` 约 42 MB，图库 322 张。


## 2026-12 · 第十二批：台军现役装备保有量与部署（`#/inventory`）

- 新页面 `#/inventory`（5 个标签页）：概览、保有量清单、部署与所属部队（按地区/按部队）、在途与订购、来源与口径。
- 73 项装备、125 条部署记录；每项含保有量、口径、在途订购、可信度、部署位置（县市/基地级）、所属部队与上级、配图与来源。
- 新增 25 张照片（275 → 300，`credits.json` 同步）；`data-export/inventory.json`、`inventory.csv`、`inventory-deploy.csv`；`docs/research/batch12-inventory.md`。
- 工程（本仓库合并时处理）：
  - 该包本身**少了 3 张图**（`c-lantern`、`kuanghua6`、`us-reagan`，`credits.json` 有署名但没有文件）和上次补回的 `himars-live.webm`；因为本仓库还在，叠加式合并后 300/300 张图、13/13 段视频均完整（`check-assets` 通过）。
  - `package.json` 的 `build` 第七次被改回 `vite build`，已恢复 `node tools/build.mjs`。
  - README 同步：产物 `index.html` 约 20.9 MB（gzip 14.9 MB）+ `videos/` 约 42 MB，图库 300 张。


## 2026-12 · 第十一批：抗登陆装备视频库（`#/avideo`）

- 新页面 `#/avideo`（8 个标签页）：概览、▶ 视频库（可离线）、★ 武器观看指引、在研与扩编、影像时间线、视频与报道链接、中国政府立场、来源、许可与边界。
- **视频改为本地文件**：13 段 webm 放在 `public/videos/`（约 42 MB），页面优先播放本地文件，缺失时才回落到 Wikimedia Commons 原址；视频独立成文件，不占首屏。
- 新增 13 张照片（262 → 275，`credits.json` 同步）；`data-export` 新增 6 个文件（batch11*、batch11-*.csv）；`docs/research/batch11-anti-landing-video.md`。
- 工程（本仓库合并时处理）：
  - 包里的 `package.json` 第六次把 `build` 改回 `vite build`，已恢复 `node tools/build.mjs`。
  - **补回缺失的 `himars-live.webm`**：manifest 与 README 都声明 13 段可离线，但包里只有 12 段（缺 13 MB 那一段），页面会静默回落到远端。已按 manifest 的 `remote` 地址下载补齐，并验证本地播放成功。
  - `tools/check-assets.mjs` 新增**视频清单校验**：manifest 声明的本地文件缺失即失败，防止再次静默回落。
  - CI 工作流改为上传整个 `dist/`（原来是单个 HTML），并分别打印 HTML 与视频体积。
  - README 同步：产物是 `dist/` 目录（index.html 约 19 MB + videos/ 约 42 MB），部署要传整个目录。

## 2026-12 · 第十批：抗登陆杀伤链（`#/antilanding`）

- 新页面 `#/antilanding`（10 个标签页）：概览、五阶段损耗链（装载启运 → 海上输送 → 抢滩 → 滩头阵地 → 后勤续航）、★ 重点武器（26 项，可按重点 / 研发中 / 阶段 / 类别筛选）、战术与打法（11 条）、风险矩阵、扩编与增购计划（9 项，含折线图）、研发中（10 项，五级成熟度）、中国政府表态与立场（官方原文 7 条 + 口径逻辑）、制约因素与解放军公开可见的投送后勤依托、来源与边界。
- 重点标注规则：在任一阶段被编者评为「重大」即标 ★（影响等级为相对排序，不是作战结论）。
- 数据：`src/data/antilanding.ts`、`src/data/antilanding2.ts`；页面 `src/pages/AntiLanding.tsx`；全站搜索新增「抗登陆」类；首页入口与资料库长文 +2（15 → 17 篇）。
- 新增 11 张照片（251 → 262，`credits.json` 同步，`tools/fetch-batch10-images.mjs`）；`data-export` 新增 8 个文件（antilanding-*.csv、batch10.json，`node tools/export-batch10.mjs`）；研究笔记 `docs/research/batch10-anti-landing.md`。
- 工程：本批在新环境中重建，`package.json` 的 `build` 脚本为 `vite build`（`tools/build.mjs` 重试包装器仍保留，Windows 上可手动运行 `node tools/build.mjs`）。
  → 合并进本仓库时已改回 `node tools/build.mjs`；产物 19.7 MB，裸 `vite build` 在 Windows 上仍有原生崩溃风险。

## 2026-12-03 · 第九批：台方军事改革 / 无人系统 / 射程可视化 / 小班组

- 新页面 `#/reform`（8 个标签页）：2022→2026 改革时间线、编制与兵力变化、侧重方向转变、预算与特别条例、短板与外界评估、中国政府表态、来源与边界。
- 新页面 `#/drone`（7 个标签页）：台方无人装备清单、部队与编制、分层与射程、解放军无人化与反无人机、表态与来源。
- 新页面 `#/range`：射程/航程可视化（`src/components/RangeViz.tsx`、`src/data/ranges.ts`），支持 `?w=id1,id2&o=起点&v=视窗` 分享参数。
- `#/arms` 新增「新时代小班组」标签页（`src/data/squad.ts`、`src/pages/Squad.tsx`）：权重指数、班内武器编配、采购对照。
- 新增 18 张照片（233 → 251，`credits.json` 同步）；`data-export` 新增 15 个文件（reform-* / drone-* / range-* / squad-* / batch9.json）；`docs/research/batch9-taiwan-reform-drones.md`。
- 工程：本批包的 `package.json` 第四次把 `build` 改回 `vite build`，已恢复为 `node tools/build.mjs`；本包未包含 `.gitignore`，仓库原有文件保留未受影响。
- README 更新：产物体积 18.8 MB / gzip 12.7 MB、图库 251 张。

## 2026-12-03 · 第八批：单兵与分队武器（`#/arms`）

- 新增 `#/arms` 页（8 个标签页）：概览、武器图鉴（63 项：解放军 32 + 台方 31）、班·排·连·营配置、单兵装具对照、目标类型对照、采购与列装目标、中国政府表态、来源与边界。
- 新增 `src/data/arms.ts`、`armsPla.ts`、`armsMisc.ts`、`src/pages/Arms.tsx`；新增 24 张装备照片（209 → 233，`credits.json` 同步）。
- `data-export` 新增 8 个文件（arms-batch8.json / arms-pla / arms-tw / arms-toe / arms-compare / arms-targets / arms-tw-goals / arms-voices）；`docs/research/batch8-arms.md`。
- 工程：本批包的 `package.json` 第三次把 `build` 改回 `vite build`，已恢复为 `node tools/build.mjs`；本包未包含 `.github/`，仓库里的 CI 工作流未受影响（合并是叠加式的）。
- README 补上 `#/arms` 行，产物体积更新为 17.4 MB / gzip 11.7 MB。

## 2026-12-03 · 工程：恢复 build 包装器（本批包又把它改回 `vite build`）

- 第七批包的 `package.json` 再次把 `build` 写成 `vite build`；`tools/build.mjs` 本体仍在包里，已把脚本指回它。
- 提醒：这类自动生成的包每次都会重写 `package.json`，合并后必须检查这一行。产物已到 15.7 MB，`vite build` 在 Windows 上很可能原生崩溃。
- README 同步：图库 209 张、产物 15.7 MB / gzip 10.5 MB，并写清「合并后要恢复 build 脚本」这一点。

## 2026-12-03 · 第七批：基地与武器部署 / 十年演变 / 视频与社交媒体

- 新增 `#/pla` 三个标签页：基地与武器（46 处）、十年演变矩阵、视频与分析（31 条）；数据 `plaBases.ts`、`plaEvolution.ts`、`plaMedia.ts`。
- 中国政府发言 +6（东部战区 2024-05、2025-12-30 三条；海警东海分局 2025-12-29、2026-11-30）。
- 图片 +16（抓图脚本 `tools/fetch-pla7-images.mjs`，人工看图剔除 5 张错配）；图库累计 209 张。
- 导出 `data-export/pla-batch7.json` 与 6 个 CSV；`docs/research/batch7-*.md` 保存检索摘录。
- 工程：恢复从 `xingyubi51-bit/taiwan` 仓库导入的完整源码（含全部图片与资料）；`npm run build` 通过，产物 `dist/index.html` 约 15.7 MB。

## 2026-12-03 · 工程：构建脚本加自动重试（配合体积继续增长）

- 第六批包把 `package.json` 的 `build` 又改回了 `vite build`，会把上一轮的栈溢出修复丢掉；已恢复并升级为 `node tools/build.mjs`。
- 新增 `tools/build.mjs`：用 `--stack-size=60000` 启动 Vite，识别单文件内联阶段的原生崩溃（Windows `0xC0000005` / `0xC00000FD`，Linux `SIGSEGV`/`SIGABRT`）并**自动重试最多 3 次**；真正的构建错误（退出码 1）立即失败。
- README 同步：图库 193 张、产物体积 14.7 MB / gzip 9.7 MB、build 说明改为包装器。

## 2026-12-03 · 第六批：解放军东部战区专题

- 新增 `#/pla` 页面、`pla.ts` / `plaUnits.ts` / `plaWeapons.ts` 数据、21 张照片、`tools/fetch-pla-images.mjs`、`data-export/pla-*`、`docs/research/`。
- 全站「大陆方面」等表述统一为「中国政府」。
- 详见 README「第六批」。

## 2026-12-03 · 工程：加入 CI（类型检查 + 图片一致性 + 构建）

- 新增 `.github/workflows/build.yml`：push 到 `main` / PR / 手动触发时，跑 `npm ci` → `tsc --noEmit` → `tools/check-assets.mjs` → `npm run build`，并把 `dist/index.html` 作为 artifact 上传（14 天）。
- 新增 `tools/check-assets.mjs`：校验 `src/data/credits.json` 的图片 key 与 `src/assets/img/` 文件一一对应。缺文件即失败——专门防「内容包只带单文件产物、不带源码图片」导致的静默缺图。
- README 增加 CI 徽章与「持续集成」小节。

## 2026-12-03 · 接收第五批包时的工程处理

- 第五批包把工程放在 `taiwan-atlas/` 子目录、外层套了一个 Next.js 预览外壳，且**源码里没有 `src/assets/img`**（图片只存在于 `public/atlas/index.html` 的单文件产物里）。
- 处理：只把 `taiwan-atlas/` 的内容并入仓库根目录（保持仓库一直是「Vite 工程在根目录」的结构），未引入 Next.js 外壳与 13.4 MB 的预构建 HTML。
- 缺的 9 张图（`tw-drone`、`tw-taidex`、`tw-t112`、`tw-airraid`、`tw-aidc`、`tw-shelter`、`jp-naha`、`jp-camp-naha`、`tw-cm32`）已从 `public/atlas/index.html` 的 base64 数据中还原：172 张全部解出，其中与仓库已有一致的 163 张逐张校验哈希相同，说明还原无误。
- 重新构建产物 13,441.53 kB，与包内预构建的 `public/atlas/index.html`（13,441,527 B）一致，可印证合并完整。

## 2026-12-03 · 内容扩充（第五批 · 动员 / 战时生产 / 防备部队对应 / 番号补全）

- 部队番号 67 → 142；新增 `src/data/oob5.ts`（台军旅与大队、军备局工厂、日本自卫队与美军补充），在 `oob.ts` 中合并导出。
- 新页面 `#/mobilize`、`#/industry`；新数据 `src/data/mobilize.ts`、`src/data/industry.ts`。
- 动画推演新增场景 D（动员与疏迁）、E（四处红滩与东部的防备部队对应）。
- 援台方案新增 4 份文件与 1 条通道；视频 +3、图片 +9、外部链接 +6；`data-export/` 新增 6 个文件。
- 用语：新增「台湾地区经济/内政/交通/审计部门」等写法，已写入 `docs/WORDING.md`。
- 工程：`tools/export-entry.ts` 增加动员与产业导出；构建仍为单文件 `dist/index.html`（约 13.4 MB）。

## 2026-12-03 · 构建修复（单文件构建栈溢出）+ 文档校正

单文件产物涨到约 12 MB 后，`vite build` 会在 `vite-plugin-singlefile` 的内联阶段直接崩溃：进程以 `STATUS_STACK_OVERFLOW` 退出，
没有任何错误日志（Windows 上表现为 exit 134 / 0xC00000FD），看起来像"构建偶发失败"。

- 原因：V8 默认栈太小，插件处理十几 MB 的字符串时发生原生栈溢出。
- 修复：`package.json` 的 `build` 脚本改为 `node --stack-size=20000 node_modules/vite/bin/vite.js build`，构建恢复正常（约 12.5 MB / gzip 8.2 MB）。
  第五批后体积增至 13.4 MB，栈参数已提高到 `--stack-size=60000`；偶尔仍会失败，重跑即可。
- 若图片继续增加，建议改成图片 WebP 压缩或外置资源，避免单文件继续膨胀。

同时修正文档中因 `normalize-wording.mjs` 重复执行产生的「所谓「所谓「邦交国」」」嵌套引号（README / CHANGELOG / SOURCES / WORDING 共 7 处；界面文本未受影响），并更新 README 里过期的数据统计与产物体积。

## 2026-12-03 · 内容扩充（第三批 · 中国政府视角）

### 表述统一
- 全站（数据、页面、README、文档）按中国政府口径统一用语，详见 `docs/WORDING.md`；新增 `tools/normalize-wording.mjs` 批量规范脚本。
- 台湾页改为「台湾地区」，中国政府页改为「大陆 / 对台方针」并重写框架、动向与观察点；日本涉台错误言论、钓鱼岛、海峡中线等条目改写。
- 资料库原有专题（地理、历史脉络、台湾防务路线、海上执法、解放军、对台军售）按中国政府口径重写要点。

### 新内容
- **新页面 `#/mainland` 两岸专题**：基本立场与方针、事实速览、31 个节点的历史脉络（230 年—2025 年）、8 篇专题长文入口、33 张图的「宝岛风物与历史图集」。
- **资料库**：新增 8 篇专题（一个中国原则、自古以来、从《马关条约》到台湾光复、对台方针沿革、同根同源、两岸经贸、惠台利民、宝岛风物），名词表 +20（历史/法理、两岸交流两个新分类）。
- **时间线**：+17 条（习马会、十九大/二十大报告、31 条/26 条措施、居住证、白皮书、融合发展示范区、台湾光复纪念日、2008–2010 大三通与 ECFA 等）。
- **图片**：新增 33 张（共 139 张），含台湾山水、城市、历史照片及福建对照图，署名写入 `src/data/credits.json`。
- 数据导出：`data-export/` 重新生成，新增 `mainland-history.json`。

## 2026-12-03 · 内容扩充（第二批）

### 数据
- **点位 66 → 90**：台湾 7（台中港、台北港、陆军官校、台湾地区防务部门、台湾地区领导人办公室、中科院、彭佳屿），美军/菲律宾 9（座间、厚木、珍珠港、印太司令部、苏比克湾、麦克坦、鲁姆比亚、巴拉巴克、加穆），日本 8（筑城、千岁、小松、百里、下地岛、大凑、相浦、鹿屋）。
- **装备 42 → 61**：台湾 6、美军 4、日本 9（详见 `src/data/extra/equipment.ts`）。
- **时间线 124 → 161**：2016–2025 的邦交变化、法案与外交事件、汉光演习、日美 2+2、日本领空事件、双航母活动等。
- **部队 / 布置 / 到货 / 记录**：新增 14 个单位、13 条布置、5 条交付、17 条记录。
- **统计**：台湾国防预算（USD / NT$）、中国官方国防预算、日本防卫预算、所谓「邦交国」时间线、汉光 38–42 年表、1995–96 第三次台海危机条目。
- **国别页**：美国/日本/大陆/台湾各增 3 条框架说明。

### 新页面
- `#/library` 资料库：7 篇专题长文、38 条名词表、106 张图库（含署名与许可）。

### 图片
- 新增 38 张（Wikimedia Commons，CC BY / CC BY-SA / CC0 / 公有领域），署名写入 `src/data/credits.json`。
- 未找到合适许可图片的条目（陆军官校、雷霆 2000）不配图，避免错配；被剔除的错配图：台北港（渔港）、加穆（公路）、施瓦布营区（礼堂讲座）。
- 个别图为同型号参考照，已在对应装备页用「图注」标明（康定级、P-3C）。

### 工程
- 扩充数据放在 `src/data/extra/*`，由原数据文件在末尾并入，原有条目不变。
- 新增 `tools/export-data.mjs`、`tools/export-entry.ts`：重新生成 `data-export/`。
- 保留 `tools/fetch-commons-images.mjs` 作为抓图脚本（读取 `list.json`）。

## 2026-12-03 · 构建产物修复（单文件构建下 3D 地图空白）

生产构建（`vite build` + `vite-plugin-singlefile`）与开发模式表现不一致，本次修复两处，保证 `dist/index.html` 里地图可用：

- **MapLibre worker 加载失败**：单文件构建只产出 `index.html`，不产出 `maplibre-gl-worker.mjs`，MapLibre 按 `import.meta.url` 找不到 worker，控制台报 `Worker failed to load`，地图初始化失败。
  → `src/pages/MapPage.tsx` 用 `import workerSource from "maplibre-gl/dist/maplibre-gl-worker.mjs?raw"` 把 worker 源码内联成 Blob URL，创建地图前调用 `maplibregl.setWorkerUrl(url)`。
- **地图容器高度塌陷为 0**：MapLibre 自带的 `.maplibregl-map { position: relative }` 与 Tailwind 的 `.absolute` 同权重、打包后后加载，导致容器 `inset-0` 失效、高度 0，地图区域一片空白。
  → `src/index.css` 增加 `.maplibregl-map.map-fill { position: absolute; inset: 0; }`，`MapPage` 的地图容器加上 `map-fill` 类。

验证（构建产物，Chromium 无头）：`tsc --noEmit` 通过、`vite build` 通过；首页/地图/点位/装备/时间线/图表/台湾/美国/日本/大陆/数据中心/点位详情/装备详情 13 个页面 + 390×844 移动端 + 断网「示意图」兜底模式，均无控制台报错，地图正常渲染地形、点位、防线与底图。

补充：README 增加「部署」章节（静态托管即可），并新增 `.gitignore`（忽略 `node_modules`、`dist`、`.env*`）。

## 2026-12-03 · 数据扩充与重构

### 新增/更新的主要信息（均附来源，详见 `src/data/events.ts` 与 `records.ts`）

**台湾装备与预算**
- F-16V Block 70：2026-10-02 首批 2 架、11-08 第二批 3 架抵志航基地（5/66）；早期机缺 Viper Shield；JSOW 2027–28。
- M1A2T：2026-04-27 最后 28 辆抵台北港，108/108。
- MQ-9B：2026-06 两架在台组装，2026-09-14 花莲首飞。
- 海鲲号：2026-01-29 首次潜航；2026-06 鱼雷发射试验；2026-11-24 第 26 次出海；预计 2026-12/2027-01 交付。
- HCDS 运输合同至 2028-07；HIMARS 第二批 18 具预计 2026 年底前；82 具新购合同 39.2 亿美元（2032 完成）。
- 新增条目：M109A7、标枪/TOW-2B、ALTIUS-700M/600、战术任务网络、国产无人机特别条例、强弓/台湾之盾、F-16V(Block 20)、IDF、幻象 2000、基隆级、成功级、沱江级、海龙级、CM-11 等。
- 特别预算：2025-11 提案 1.25 兆 → 2026-05-08 台湾地区立法机构通过 7,800 亿 → 2026-06 无人机专案 2,100 亿 → 2026-08 2027 预算 1.1225 兆（3.01% GDP）。

**美国**：2025-12 史上最大对台军售 111 亿美元；FY2026 NDAA（TSCI 10 亿、无人系统共同生产）；2026-05 北京峰会、第二包约 140 亿美元「搁置」；2026-09 习近平访白宫。

**日本**：高市早苗「存亡危机事态」答询与中日摩擦；FY2026 防卫预算 9.04 兆日元；2026-03-31 25 式地对舰导弹/HVGP 部署；与那国 03 式防空导弹计划；装备出口放宽；防卫白皮书；三份安保文件年底修订。

**大陆**：「海峡雷霆-2025A」「正义使命-2025」；福建舰入列；2026-04 习近平会见郑丽文；海警台湾以东「专项执法」；2026-10/11 未命名大规模行动；达城湾浮桥登陆演练；2026 年解放军军机架次较 2025 同期下降约一半但有突发高峰。

### 结构调整
- Next.js + PostgreSQL → 静态 Vite SPA，数据内置，单文件构建。
- 地图、列表、详情、时间线全部重做响应式布局；新增统计图表页、全站搜索、数据中心。
- 图片本地化并保留署名；移除原库存图（与主题无关的示意图）。

### 已知限制
- 解放军营区位置未标注；防线为示意。
- 部分数字口径不同（ADIZ 进入 vs. 周边总架次）；图表下方均注明来源。
- 「待核实」条目（如东引、澎湖雄风三型部署、衡山指挥所、F-15EX 到位）需随官方发布修正。
- M109A7 金额、ALTIUS 追加金额为依公开总额推算，已在条目中标注。
- 实时军机图层依赖 adsb.lol 的浏览器可访问性，可能因跨域或网络被拦截。


## 第四批（2026-12）· 部队番号 / 滩岸防备 / 援台方案 / 动画推演

- 新增页面：`/sim` 地图动画推演（3 个场景、13 个步骤；SVG + 平滑视角缩放、路线粒子、射程圈、番号标注，可点击查看番号库）、`/units` 部队番号库（67 条）、`/landing`（18 处滩岸/港口条目 + 四层防备）、`/aid`（9 份公开文件 + 5 类通道）、`/media`（7 段视频 + 24 张新图）。
- 日本方面更新：第15旅团→第15师团（2027-03 前，普通科连队 2 个、约 3900 人）；第7地对舰导弹连队（2024-03-21，勝连；4 个中队分驻濑户内/宫古/石垣/胜连）；第5地对舰导弹连队 2026-03-31 配备 25 式；石垣第304电子战中队（拟）、与那国第303/305电子战中队（拟）；航自南西航空方面队（第9航空团、南西航空警戒管制团第53–56警戒队、南西高射群第16–19高射队）。
- 台方更新：汉光 42 号（2026-08-05—14）四阶段想定；滨海作战指挥部（2026-07-01）；南北后备旅全旅动员（台北后备旅、137 旅，约 5000 人）；雷霆2000 桃园演练；喜树海滩火炮演习；台方公开 4 处「红滩」。
- 美方更新：FY26 NDAA（TSCI 10 亿美元、第 383/1265/1266/1271 条）；CRS：PDA 3 批共 15 亿美元、2025-12 八项军售 111 亿美元；2026-05 台方 248 亿美元特别预算。
- 数据导出：`export-entry.ts` 增加 oob/landings/aid-docs/aid-routes/videos。
- 已知限制：部队驻地为县市/基地级近似；台军旅级以下编制变动快，旧资料（2011 年前后）与现状存在差异，已在条目标注；视频需联网。


## 第九批（2026-12）· 台军改革 / 无人系统 / 小班组武器 / 射程可视化

- 新增页面：`#/reform`（台军 2022 年后改革：时间线 35 条、编制变化 10 项、侧重转变 9 维、预算与特别条例、短板、中国政府表态 8 条）、`#/drone`（台方无人装备 21 项、无人单位 9 个、分层与射程、解放军无人化与反无人机）、`#/range`（远程武器射程可视化：54 项武器、18 个参考起点、10 个预设；海峡地图 + 近距离同心圈 + 对数射程尺）、`#/arms?tab=squad`（新时代小班组：权重指数、班排连营变化、小编队类型、采购、外军例证）。
- 射程示意已嵌入：单兵与分队武器卡片、解放军装备卡片、装备详情页（凡名称匹配到射程库的武器都会显示对数射程尺并可跳转到地图）。
- 新增 18 张 Wikimedia Commons 图片（`tools/fetch-batch9-images.mjs`）；署名并入 `credits.json`。
- 数据导出：`node tools/export-batch9.mjs` → `data-export/batch9.json` 与 15 个 CSV；研究笔记 `docs/research/batch9-taiwan-reform-drones.md`。
- 用语：台方机构一律用「台湾地区防务部门」「台湾地区立法机构」；中国政府发言保持官方原文。


## 第十一批（2026-12）· 抗登陆装备视频库

- 新增 `#/avideo`：13 段本地可离线视频（`public/videos/`，Commons 公有领域 / CC BY）、24 条视频与报道链接、16 份武器观看指引（含 ★ 重点标注与五阶段影响）、7 项新增在研 / 进度更新（空射型雄三、奋进魔鬼鱼、劲蜂四、Barracuda、HCDS 试验等）、13 条影像时间线、中国政府立场。
- 新增 `tools/fetch-batch11-videos.mjs`、`tools/export-batch11.mjs`、`docs/research/batch11-anti-landing-video.md`；`data-export/batch11*`。
- 已知问题：视频未逐帧观看，只核对海报帧；P-3C、云豹两条的海报帧与标题不符，已在卡片注明。
- 构建：`npm run build` 生成单文件 `dist/index.html`，视频在 `dist/videos/`（单独打开 index.html 时视频回退 Commons 原文件）。
