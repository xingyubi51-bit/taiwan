import { useMemo } from "react";
import { COUNTRIES, DATA_AS_OF } from "../data/core";
import { EQUIPMENT } from "../data/equipment";
import { KEY_FIGURES } from "../data/stats";
import { SITES } from "../data/sites";
import { Link } from "../lib/router";
import { mergedEvents, useCustom } from "../lib/store";
import { Card, EventList, Photo, ProgressBar, SectionTitle, StatusBadge } from "../components/ui";
import { getImg } from "../lib/images";

const ENTRIES = [
  { to: "/avideo", t: "抗登陆装备视频库（第十一批）", d: "13 段可离线播放的自由许可视频、24 条视频与报道链接、16 份武器观看指引；空射雄三、奋进魔鬼鱼、劲蜂四、Barracuda 等新增在研与进度更新", icon: "▶" },
  { to: "/antilanding", t: "抗登陆杀伤链：运输·抢滩·滩头·后勤", d: "台方哪些武器与战术可能在登陆各阶段造成重大损耗（★ 重点标注）；扩编增购计划、研发中项目、制约因素与中国政府表态", icon: "⚓" },
  { to: "/reform", t: "台军 2022 年后改革", d: "俄乌冲突与围台演训常态化之后，台军编制、兵员、武器与侧重方向的转变；无人机营、联合兵种旅、特别条例与中国政府表态", icon: "🧭" },
  { to: "/urban", t: "滩头稳固后：城镇防御与巷战", d: "假设解放军稳固滩头，台方公开的纵深抵抗五阶段、12 项巷战战术、对平民的影响、19 项该阶段武器，附演训佐证与外界评论", icon: "🏙" },
  { to: "/citykit", t: "城战轻型装备保有量：防空 · 反坦克 · 班组火炮 · 小型无人机", d: "刺针 2,621 枚新批与分配、红隼至少 12,125 具、标枪/TOW 在途、迫击炮与班用机枪、约 5,000 架战斗相关无人机与 48,750 架计划；含使用单位对照、时间线与口径冲突", icon: "🎯" },
  { to: "/inventory", t: "台军装备保有量与部署", d: "陆海空军与导弹/无人系统 73 项装备的现役数量、在途订购、部署位置与所属部队，附配图与来源", icon: "📋" },
  { to: "/drone", t: "无人系统与无人战争准备", d: "台方无人机/无人艇/反无人机清单、部队编成、分层与射程，对照解放军无人作战群与反无人机", icon: "🛩" },
  { to: "/range", t: "远程武器射程可视化", d: "解放军、台方、日美远程武器的公开射程圈，可选起点、可点击地图自定义；单兵武器用近距离同心圈", icon: "📏" },
  { to: "/sim", t: "地图动画推演", d: "汉光四阶段、援台通道、日本南西部署、动员与疏迁、各滩岸方向防备部队，含部队番号", icon: "🎬" },
  { to: "/units", t: "部队番号库", d: "台军联队/大队/舰队/旅，日本自卫队与美军驻日单位的番号与驻地", icon: "🎖" },
  { to: "/landing", t: "滩岸与台方防备", d: "公开研判的 20 来处滩岸/港口：有利与限制因素、台方防备与工事", icon: "⛱" },
  { to: "/aid", t: "援台方案与公开文件", d: "TERA / TSCI / FY26 NDAA、CSIS 推演、通道设想与中国政府立场", icon: "📦" },
  { to: "/pla", t: "解放军东部战区", d: "中国政府表态原文、93 条部队编成与驻地、装备部署、2015→2026 十年架构变化", icon: "⭐" },
  { to: "/mobilize", t: "动员方案与防备手段", d: "全动署、后备旅全旅动员、汉光四阶段、公开的工事与审计短板", icon: "📣" },
  { to: "/industry", t: "战时生产与产量", d: "48,750 架 / 20 万架无人机目标、兵工厂疏迁、民间集群与风险", icon: "🏭" },
  { to: "/media", t: "视频与图片素材", d: "美日台公开视频（Commons）与新增照片，均标明出处与许可", icon: "🎞" },
  { to: "/arms", t: "单兵与分队武器", d: "解放军与台方从单兵防护、反坦克/防空、班级无人机到连营旅火力的配置、性能数据与目标；含中国政府表态", icon: "🔫" },
  { to: "/mainland", t: "两岸专题", d: "一个中国原则、历史脉络、同根同源、经贸与惠台措施、宝岛风物", icon: "🤝" },
  { to: "/map", t: "3D 实景地图", d: "地形 / 卫星底图，点位、防线、驻军与实时军用航空器", icon: "🗺" },
  { to: "/sites?aff=TW", t: "台湾兵力与防线", d: "空军基地、海军港口、外岛、雷达、导弹阵地", icon: "🛡" },
  { to: "/equipment?tier=conventional", t: "常规装备", d: "F-16V、M1A2T、AH-64E：订购、到货、布置", icon: "✈" },
  { to: "/equipment?tier=special", t: "特殊装备", d: "岸基反舰、HIMARS、防空反导、潜舰、无人系统", icon: "🚀" },
  { to: "/timeline", t: "时间线 2016–2026", d: "台、美、日、陆的政策、发言、军售、军演", icon: "⏱" },
  { to: "/stats", t: "数据图表", d: "解放军军机架次、军售积压、预算与演习对照", icon: "📊" },
  { to: "/us", t: "美国", d: "法律框架、对台政策、军售、岛链基地", icon: "🇺🇸" },
  { to: "/japan", t: "日本", d: "安保文件、西南诸岛、反击能力、中日关系", icon: "🇯🇵" },
  { to: "/china", t: "大陆 / 解放军", d: "对台政策、环台军演、海警与装备动向", icon: "🇨🇳" },
  { to: "/library", t: "资料库", d: "专题长文、历史危机脉络、名词表与全部图片", icon: "📚" },
  { to: "/data", t: "数据中心", d: "导出 JSON/CSV、补录点位与事件、来源署名", icon: "🗂" },
];

export default function Home() {
  const custom = useCustom();
  const events = useMemo(() => mergedEvents(custom), [custom]);
  const latest = events.slice(0, 8);
  const hero = getImg("hero-taiwan");
  const tracked = EQUIPMENT.filter((e) => e.orderedQty && e.operator === "TW" && ["partial", "delayed", "ordered", "delivered", "approved"].includes(e.status)).slice(0, 8);
  const counts = { sites: SITES.length + custom.sites.length, equip: EQUIPMENT.length, events: events.length };

  return (
    <div>
      <section className="relative overflow-hidden rounded-2xl border border-slate-800">
        {hero && <img src={hero.url} alt="卫星视角下的台湾岛与台湾海峡" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
        <div className="relative px-5 py-10 sm:px-10 sm:py-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            数据已更新至 {DATA_AS_OF}
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">台海态势 · 两岸专题与公开信息图谱</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            以中国政府视角，系统梳理台湾自古属于中国的历史与法理依据、一个中国原则的国际共识、两岸同根同源与融合发展，并基于公开信息整理台湾地区防务动向、外部势力涉台军事动向与政策时间线。每条数据都带「可信度」标签与来源链接，所有图片附署名。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/mainland" className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-900/40 transition hover:bg-red-500">
              进入两岸专题
            </Link>
            <Link to="/map" className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:bg-sky-400">
              打开 3D 地图
            </Link>
            <Link to="/timeline" className="rounded-lg border border-slate-600 bg-slate-900/60 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-400">
              查看最新动态
            </Link>
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              ["点位 / 防线", counts.sites],
              ["装备条目", counts.equip],
              ["时间线事件", counts.events],
            ].map(([k, v]) => (
              <div key={String(k)}>
                <dt className="text-xs text-slate-400">{k}</dt>
                <dd className="text-2xl font-bold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <SectionTitle>关键数字（截至 2026 年 12 月初）</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {KEY_FIGURES.map((k) => (
          <Card key={k.label} className="!p-3.5">
            <div className="text-xs text-slate-400">{k.label}</div>
            <div className="mt-1 text-xl font-bold text-white sm:text-2xl">{k.value}</div>
            <div className="mt-1 text-[11px] leading-snug text-slate-500">{k.sub}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>页面入口</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {ENTRIES.map((e) => (
          <Link key={e.to} to={e.to} className="group rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:-translate-y-0.5 hover:border-sky-600/60 hover:bg-slate-900">
            <div className="text-2xl">{e.icon}</div>
            <div className="mt-2 font-semibold text-slate-100 group-hover:text-sky-300">{e.t}</div>
            <div className="mt-1 text-xs leading-relaxed text-slate-400">{e.d}</div>
          </Link>
        ))}
      </div>

      <div className="mt-2 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionTitle right={<Link to="/timeline" className="text-sm text-sky-400 hover:underline">全部 →</Link>}>最新动态</SectionTitle>
          <EventList events={latest} showSite />
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
            {Object.entries(COUNTRIES).map(([k, v]) => (
              <span key={k} className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full" style={{ background: v.color }} />
                {v.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <SectionTitle right={<Link to="/equipment" className="text-sm text-sky-400 hover:underline">全部 →</Link>}>台湾关键装备进度</SectionTitle>
          <div className="space-y-2.5">
            {tracked.map((e) => (
              <Link key={e.slug} to={`/equipment/${e.slug}`} className="block rounded-xl border border-slate-800 bg-slate-900/50 p-3 transition hover:border-slate-600">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium text-slate-100">{e.name}</span>
                  <StatusBadge s={e.status} />
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <ProgressBar value={e.deliveredQty ?? 0} max={e.orderedQty ?? 1} />
                  <span className="shrink-0 text-xs tabular-nums text-slate-400">
                    {e.deliveredQty ?? "—"}/{e.orderedQty}
                    {e.unit ? " " + e.unit : ""}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-4">
            <Photo k="f16v" alt="台军空军 F-16V 战机" note="台军空军 F-16V（Block 20 升级型）" />
          </div>
        </div>
      </div>
    </div>
  );
}
