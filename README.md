# 台海态势 · 公开信息图谱

基于**公开信息**整理的台湾兵力部署、防线配置、重要装备采购/到货/布置，以及台、美、日、大陆的政策与军事动向时间线（2016 年起）。
所有条目都带有「可信度」标签与来源字段；地图上每个点位可展开查看部队、装备、记录、照片与视频。

> ⚠️ 仓库内为**示例骨架数据**：坐标为近似位置，部分条目标注「待核实」。本项目用于信息整理与可视化练习，请在后续用权威公开来源核对、补充与纠错。

---

## 功能

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `/` | 统计概览、全部页面网址、最新时间线、关键装备进度 |
| 3D 实景地图 | `/map` | MapLibre GL 三维地形/影像底图，叠加点位、防线、驻军；可叠加实时军用航空器（ADS-B 公开源） |
| 台湾兵力与防线 | `/sites?aff=TW` | 空军基地、海军基地、外岛、陆军、雷达、导弹阵地、滩岸防线 |
| 常规装备 | `/equipment?tier=conventional` | F-16V、M1A2T、AH-64E 等：订购、到货、布置情况 |
| 特殊装备 | `/equipment?tier=special` | 岸基反舰导弹、HIMARS、防空反导、潜舰、巡飞弹、预警雷达等 |
| 时间线 | `/timeline` | 台、美、日、大陆的政策、发言、军售、军演与部署 |
| 美国 | `/us` | 法律框架、政策演变、军售、中国周边美军基地 |
| 日本 | `/japan` | 安保政策、自卫队西南诸岛驻扎、装备与动向 |
| 数据录入 | `/admin` | 手动补录点位、部队、装备、到货、时间线、图片/视频与记录 |

## 技术栈

- **Next.js 16**（App Router，全部数据页 `force-dynamic`）
- **React 19** + **TypeScript 5**
- **Tailwind CSS 4**（`@tailwindcss/postcss`）
- **Drizzle ORM 0.45** + **PostgreSQL**（`pg` 连接池）
- **MapLibre GL 6**（底图：OpenFreeMap Liberty / Esri 影像 / Terrarium 高程，均无需密钥）

## 目录结构

```
src/
├── app/
│   ├── page.tsx                # 首页
│   ├── map/                    # 3D 地图页
│   ├── sites/                  # 点位列表 + /sites/[slug] 详情
│   ├── equipment/              # 装备列表 + /equipment/[slug] 详情
│   ├── timeline/  us/  japan/  # 时间线与国家页
│   ├── admin/                  # 数据录入页
│   └── api/
│       ├── map/                # GET /api/map        地图点位 + 装备 JSON
│       ├── sites/[slug]/       # GET 单点位 JSON
│       ├── live/aircraft/      # GET 实时军用航空器（adsb.lol，12s 内存缓存）
│       ├── admin/[entity]/     # GET/POST/DELETE 数据录入（可选 ADMIN_TOKEN 鉴权）
│       └── health/             # 健康检查（探测数据库连通性）
├── components/                 # MapView、SiteDetailView、AdminClient 等
├── db/
│   ├── schema.ts               # Drizzle 表结构（sites/units/equipment/deployments/deliveries/events/media/records）
│   └── index.ts                # 连接池与 drizzle 实例
└── lib/
    ├── data.ts                 # 服务端查询函数
    ├── seed.ts                 # 首次访问自动写入示例数据（幂等，带 advisory lock）
    ├── seed-data.ts            # 示例数据集（点位/装备/事件/媒体…）
    ├── admin-fields.ts         # 管理页表单字段配置
    └── constants.ts             # 枚举、中文标签与配色
```

## 本地开发

前置：Node.js ≥ 20、PostgreSQL ≥ 14（本地或云端均可）。

```bash
# 1. 安装依赖
npm install

# 2. 配置环境变量
cp .env.example .env.local     # Windows: copy .env.example .env.local
# 编辑 .env.local 里的 DATABASE_URL

# 3. 建库（示例，任选其一）
createdb app_db
# 或：psql -U postgres -c "CREATE DATABASE app_db;"

# 4. 同步表结构（Drizzle 直接推送到数据库）
npx drizzle-kit push

# 5. 启动开发服务器
npm run dev        # http://localhost:3000
```

首次访问任意页面时，`ensureSeeded()` 会自动把 `src/lib/seed-data.ts` 中的示例数据写入数据库（只执行一次，可在 `seed_state` 表中查看记录）。如果库里已有数据，就不会重复写入。

常用脚本：

```bash
npm run dev        # 开发
npm run build      # 生产构建
npm run start      # 运行生产构建
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## 环境变量

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | PostgreSQL 连接串，例如 `postgresql://user:pass@host:5432/app_db?sslmode=require` |
| `ADMIN_TOKEN` | ❌ | 设置后 `/admin` 的写入/删除需携带 `x-admin-token` 头；**公网部署时务必设置** |

## 部署

应用需要**可写数据库**，所以不能直接放在 GitHub Pages（纯静态托管）上。推荐组合：

### 方案 A：Vercel + 云端 PostgreSQL（最省事）

1. 在 [Neon](https://neon.tech)、[Supabase](https://supabase.com) 或 Railway 建一个 PostgreSQL，拿到连接串（记得带 `?sslmode=require`）。
2. Vercel → New Project → 导入本仓库（框架自动识别为 Next.js）。
3. 在 Project Settings → Environment Variables 添加 `DATABASE_URL`（以及 `ADMIN_TOKEN`）。
4. 本地把同一个 `DATABASE_URL` 写进 `.env.local`，执行 `npx drizzle-kit push` 建表；之后首次访问会自动写入示例数据。
5. Deploy。构建只做编译，不会连接数据库（所有数据页都是动态渲染）。

### 方案 B：任意 Node 主机 / Docker

```bash
npm ci
npm run build
npm run start      # 默认 3000 端口，可用 PORT 覆盖
```

需要把 `DATABASE_URL` 注入运行环境，并在首次部署后执行一次 `npx drizzle-kit push`。

## API

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 数据库连通性检查，返回 `{ ok: true }` |
| GET | `/api/map` | 地图点位与关联装备 |
| GET | `/api/sites/:slug` | 单点位详情 |
| GET | `/api/live/aircraft` | 实时军用航空器（公开 ADS-B 源，可能不完整） |
| GET | `/api/admin/:entity` | 读取某实体列表（`sites`/`units`/`equipment`/`deployments`/`deliveries`/`events`/`media`/`records`/`options`） |
| POST | `/api/admin/:entity` | 新增一条记录（需要 `ADMIN_TOKEN` 时校验 `x-admin-token`） |
| DELETE | `/api/admin/:entity?id=1` | 删除一条记录（同上） |

## 后续可完善的方向

- [ ] 用权威公开来源逐条核对示例数据，补充 `sourceUrl`，替换「待核实」条目
- [ ] 为 `/admin` 增加登录体系（目前仅靠可选 `ADMIN_TOKEN` 头校验）
- [ ] 增加数据导入/导出（JSON / CSV）与批量编辑
- [ ] 时间线按年份/国家/类型做筛选与可视化
- [ ] 地图上增加图层开关（基地/防线/雷达/演习区）与历史回放
- [ ] 增加 `/api/live/aircraft` 的失败降级与来源标注
- [ ] 单元测试（Vitest）与 CI（lint + typecheck + build）

## 说明

本项目仅整理**公开可获取**的信息，用于信息可视化与研究性展示，不代表任何官方立场，也不构成任何形式的建议。数据可能存在滞后或误差，请以权威来源为准。
