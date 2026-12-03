import Link from "next/link";
import { FullUrl } from "@/components/FullUrl";
import { EventItem } from "@/components/EventList";
import { EquipmentCard } from "@/components/EquipmentCard";
import { getStats, listEquipment, listEvents, listSites } from "@/lib/data";

export const dynamic = "force-dynamic";

const SECTIONS = [
  { path: "/map", title: "3D 实景地图", desc: "在线 3D 城市/道路/建筑/地形底图，点击基地、防线、驻军查看详情、照片与视频；可叠加实时军用航空器。" },
  { path: "/sites?aff=TW", title: "台湾兵力与防线", desc: "空军基地、海军基地、外岛、陆军、雷达、导弹阵地与滩岸防线。" },
  { path: "/equipment?tier=conventional", title: "常规装备", desc: "F-16V、M1A2T、AH-64E 等：订购、到货、布置情况。" },
  { path: "/equipment?tier=special", title: "特殊/战局关键装备", desc: "岸基反舰导弹、HIMARS、防空反导、潜舰、巡飞弹、预警雷达等。" },
  { path: "/timeline", title: "政策与发言时间线 (2016 起)", desc: "台、美、日、大陆的政策、发言、军售、军演与部署。" },
  { path: "/us", title: "美国对台政策与美军基地", desc: "法律框架、政策演变、军售，以及中国周边美军基地配置。" },
  { path: "/japan", title: "日本对台与军事政策", desc: "安保政策、自卫队驻扎（西南诸岛）、装备与重要动向。" },
  { path: "/admin", title: "数据录入 / 补充", desc: "手动添加点位、部队、装备、到货、时间线、图片/视频与记录。" },
];

export default async function Home() {
  const [stats, recent, special, tw] = await Promise.all([
    getStats(),
    listEvents({ limit: 6 }),
    listEquipment({ operator: "TW", tier: "special" }),
    listSites({ affiliation: "TW" }),
  ]);
  const siteMap = Object.fromEntries((await listSites({})).map((s) => [s.id, { name: s.name, slug: s.slug }]));

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-8">
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/40 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-widest text-sky-400">Open-Source Intelligence · 公开信息</p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">台海态势 · 公开信息图谱</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">
          基于公开信息整理的台湾兵力部署、防线配置、重要装备采购/到货/布置，以及台、美、日、大陆政策与军事动向时间线（自 2016 年起）。
          所有条目带有「可信度」标签与来源字段，地图上的每个点都可展开查看部队、装备、记录、照片与视频。
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/map" className="rounded-lg bg-sky-500 px-4 py-2 font-medium text-slate-950 hover:bg-sky-400">
            进入 3D 地图 →
          </Link>
          <Link href="/admin" className="rounded-lg border border-slate-600 px-4 py-2 text-slate-200 hover:bg-slate-800">
            补充数据
          </Link>
        </div>
        <p className="mt-4 text-xs text-amber-300/90">
          ⚠ 当前内容为「示例骨架数据」，坐标为近似位置、部分条目标注为「待核实」，请在后续用权威来源核对与补充。
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          ["地图点位", stats.sites],
          ["台湾点位", stats.tw_sites],
          ["部队/单位", stats.units],
          ["装备条目", stats.equipment],
          ["时间线事件", stats.events],
        ].map(([k, v]) => (
          <div key={String(k)} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-center">
            <div className="text-3xl font-bold text-white">{v}</div>
            <div className="text-xs text-slate-400">{k}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-1 text-xl font-semibold text-white">全部页面网址</h2>
        <p className="mb-4 text-sm text-slate-500">以下为完整网址（含域名与路径），可直接复制分享。</p>
        <div className="grid gap-3 md:grid-cols-2">
          {SECTIONS.map((s) => (
            <div key={s.path} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <Link href={s.path} className="font-semibold text-white hover:text-sky-300">
                {s.title}
              </Link>
              <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
              <div className="mt-2 text-xs">
                <FullUrl path={s.path} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-xs text-slate-400">
          <div className="mb-1 font-semibold text-slate-300">单个点位 / 装备的网址格式</div>
          <div>
            点位：<FullUrl path="/sites/kadena" />
          </div>
          <div>
            在地图中直接定位到某点位：<FullUrl path="/map?site=leshan-radar" />
          </div>
          <div>
            装备：<FullUrl path="/equipment/f-16v" />
          </div>
          <div>
            JSON 接口：<FullUrl path="/api/map" />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-xl font-semibold text-white">最新时间线</h2>
          <Link href="/timeline" className="text-sm text-sky-400 hover:underline">
            查看全部 →
          </Link>
        </div>
        <ul className="space-y-2.5">
          {recent.map((e) => (
            <EventItem key={e.id} e={e} siteName={e.siteId ? siteMap[e.siteId]?.name : undefined} siteSlug={e.siteId ? siteMap[e.siteId]?.slug : undefined} />
          ))}
        </ul>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-xl font-semibold text-white">台湾特殊/战局关键装备 · 采购进度</h2>
          <Link href="/equipment?tier=special" className="text-sm text-sky-400 hover:underline">
            查看全部 →
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {special.slice(0, 4).map((e) => (
            <EquipmentCard key={e.id} e={e} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold text-white">台湾主要点位</h2>
        <div className="flex flex-wrap gap-2">
          {tw.map((s) => (
            <Link key={s.id} href={`/sites/${s.slug}`} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300 hover:border-emerald-500 hover:text-white">
              {s.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
