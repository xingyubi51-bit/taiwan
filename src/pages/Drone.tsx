import { useMemo, useState } from "react";
import { DRONE_DOMAINS, DRONE_SOURCES, DRONE_STATUS, DRONE_SYSTEMS, DRONE_UNITS, DRONE_VIEW, LAYERS, PLA_DRONES, type DroneDomain, type DroneStatus, type DroneSys } from "../data/drone";
import { REFORM_VOICES } from "../data/reform";
import { byId } from "../data/ranges";
import { RangeMini } from "../components/RangeViz";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "inventory", label: "台方无人装备清单" },
  { k: "units", label: "部队与编制" },
  { k: "layers", label: "分层与射程" },
  { k: "pla", label: "解放军无人化与反无人机" },
  { k: "voice", label: "中国政府表态" },
  { k: "sources", label: "来源与边界" },
] as const;

const IMG_NOTE: Record<string, string> = {
  "b9-fpv": "乌克兰志愿者交付 FPV 无人机的照片，仅作类型参考，非台军装备",
  "b9-quadcopter": "美军在联合演训中验证小型无人机的照片，仅作类型参考",
  "b9-usv": "美军在菲律宾准备并发射无人水面艇，仅作类型参考，非台方艇型",
  "b9-ugv": "美军 FireAnt 地面无人车，仅作类型参考",
  "b9-counterdrone": "俄军「机动反无人机组」机枪手，仅作「步兵动能反无人机」类型参考",
  "b9-stinger-team": "FIM-92 刺针发射试验照片，仅作类型参考",
  "b9-vbat": "Shield AI V-BAT 外形图",
  "b9-gj11": "公开展出的攻击-11 无人机",
  "b9-wz7": "珠海航展上的无侦-7",
  "b9-hq22": "红旗-22 防空导弹发射车，仅作防空装备参考",
  altius: "ALTIUS 系列图片（非台军实物）",
  "arms-switchblade": "美军使用的 Switchblade 300，仅作外形参考",
  mq9b: "MQ-9B 外形",
};

function Stat({ n, unit, label }: { n: string; unit?: string; label: string }) {
  return (
    <Card className="p-3">
      <div className="text-2xl font-extrabold text-white">
        {n}
        {unit && <span className="ml-1 text-sm font-medium text-slate-400">{unit}</span>}
      </div>
      <div className="mt-0.5 text-[12.5px] leading-snug text-slate-300">{label}</div>
    </Card>
  );
}

function Overview({ go }: { go: (t: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat n="21.2 万" unit="架/艘" label="特别条例原案无人载具总数：无人机 211,990 架 + 无人艇 1,320 艘" />
        <Stat n="< 1 万" unit="架" label="台军目前「与作战相关」的无人机库存（DSET 估计，约 5,000）" />
        <Stat n="3" unit="个作战区" label="陆军无人机营；另有训练指挥部与专案小组" />
        <Stat n="2" unit="项" label="反无人机采购案：合计约 NT$53 亿，其中陆军 26 套已解约" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {DRONE_VIEW.map((v) => (
          <Card key={v.t}>
            <h3 className="mb-1.5 font-semibold text-white">{v.t}</h3>
            <p className="text-[13.5px] leading-relaxed text-slate-300">{v.b}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Photo k="b9-fpv" alt="FPV 无人机" note={IMG_NOTE["b9-fpv"]} />
        <Photo k="b9-vbat" alt="V-BAT" note={IMG_NOTE["b9-vbat"]} />
        <Photo k="b9-usv" alt="无人水面艇" note={IMG_NOTE["b9-usv"]} />
      </div>
      <Card>
        <h3 className="mb-2 font-semibold text-white">快速入口</h3>
        <div className="flex flex-wrap gap-2 text-sm">
          <button onClick={() => go("inventory")} className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">台方无人装备清单 →</button>
          <button onClick={() => go("layers")} className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">分层与射程 →</button>
          <Link to="/range?w=fpv-front,switchblade300,coastal-fpv,vbat,albatross2,altius600m" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">在射程地图上对比 →</Link>
          <Link to="/arms?tab=squad" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">小班组武器新变化 →</Link>
          <Link to="/reform" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">台军改革总览 →</Link>
          <Link to="/industry" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">战时生产与产业 →</Link>
        </div>
      </Card>
    </div>
  );
}

function DroneCard({ d, open, onToggle }: { d: DroneSys; open: boolean; onToggle: () => void }) {
  const rw = d.rangeId ? byId(d.rangeId) : undefined;
  return (
    <Card className={cn("p-0", open && "sm:col-span-2 xl:col-span-3")}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full flex-col gap-2 p-4 text-left">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip color={DRONE_STATUS[d.status]}>{d.status}</Chip>
          <Chip>{d.domain}</Chip>
          <Chip color="#a78bfa">{d.cls}</Chip>
          <ConfBadge c={d.conf} />
        </div>
        <h3 className="text-[15px] font-semibold leading-snug text-white">{d.name}</h3>
        <p className="text-[12.5px] text-slate-400">
          {d.owner} · {d.role}
        </p>
        <p className="line-clamp-2 text-[12.5px] text-slate-300">{d.qty}</p>
        <span className="text-[11px] text-sky-400">{open ? "收起 ▲" : "展开 ▼"}</span>
      </button>
      {open && (
        <div className={cn("grid gap-4 px-4 pb-4", d.img && "md:grid-cols-[1fr_16rem]")}>
          <div className="space-y-3 text-[13px]">
            <dl className="divide-y divide-slate-800 rounded-lg border border-slate-800 bg-slate-950/40">
              {[
                ["数量与进度", d.qty],
                ["性能（公开报道）", d.perf],
                ["使用单位", d.owner],
                ["任务", d.role],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-2 px-3 py-1.5">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="text-slate-200">{v}</dd>
                </div>
              ))}
            </dl>
            {d.note && <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-[12.5px] leading-relaxed text-amber-200">说明：{d.note}</p>}
            {rw && <RangeMini items={[rw]} />}
            <div className="text-xs text-slate-400">
              来源：{d.src} <Source url={d.url} />
            </div>
          </div>
          {d.img && <Photo k={d.img} alt={d.name} note={IMG_NOTE[d.img]} ratio="aspect-[4/3]" />}
        </div>
      )}
    </Card>
  );
}

function Inventory() {
  const [dom, setDom] = useState<DroneDomain | "">("");
  const [st, setSt] = useState<DroneStatus | "">("");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = useMemo(() => DRONE_SYSTEMS.filter((d) => (!dom || d.domain === dom) && (!st || d.status === st)), [dom, st]);
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <FilterPill active={!dom} onClick={() => setDom("")}>全部领域 {DRONE_SYSTEMS.length}</FilterPill>
        {DRONE_DOMAINS.map((d) => (
          <FilterPill key={d} active={dom === d} onClick={() => setDom(dom === d ? "" : d)}>
            {d}
          </FilterPill>
        ))}
        <span className="mx-1 text-slate-700">|</span>
        {(Object.keys(DRONE_STATUS) as DroneStatus[]).map((s) => (
          <FilterPill key={s} active={st === s} color={DRONE_STATUS[s]} onClick={() => setSt(st === s ? "" : s)}>
            {s}
          </FilterPill>
        ))}
      </div>
      <p className="mb-3 text-[12.5px] text-slate-500">数量均为台方规划、决标或媒体报道，不等于到位；点击卡片查看性能、来源，并对有射程数据的机型显示射程示意。</p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((d) => (
          <DroneCard key={d.id} d={d} open={openId === d.id} onToggle={() => setOpenId(openId === d.id ? null : d.id)} />
        ))}
      </div>
    </div>
  );
}

function Units() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">台军的无人系统单位：先编制、后装备。下表只写公开的单位名称与职能，不含驻地与部署。</p>
      {DRONE_UNITS.map((u) => (
        <Card key={u.unit}>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold text-white">{u.unit}</h3>
            <Chip>{u.when}</Chip>
            <ConfBadge c={u.conf} />
          </div>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{u.detail}</p>
          <div className="mt-1 text-xs text-slate-500">
            {u.src} <Source url={u.url} />
          </div>
        </Card>
      ))}
    </div>
  );
}

const SCALE_MAX = 180;
const REF_IDS = ["fpv-front", "switchblade300", "gmlrs", "coastal-fpv", "vbat", "hcds", "hf3", "albatross2", "altius600m", "chien-hsiang", "atacms"];

function Layers() {
  const p = (km: number) => Math.min(100, (km / SCALE_MAX) * 100);
  return (
    <div className="space-y-5">
      <Card>
        <h3 className="mb-1 font-semibold text-white">离岸距离分层（概念示意，距「滩头」0–180 km）</h3>
        <p className="mb-3 text-[12.5px] text-slate-400">
          分层取自美方「无人地狱」设想与台方公开讨论：外层 40–80 km 与更远的远程打击消耗集中的运输船队，近海 5–40 km 用水雷与中近程巡飞弹，最后 0–5 km 靠 FPV、单兵反装甲与防空。这是概念，不是部署。
        </p>
        <div className="relative h-14 overflow-hidden rounded-lg border border-slate-800">
          {LAYERS.map((l) => (
            <div key={l.name} className="absolute top-0 h-full border-r border-slate-950/60 px-1 py-1 text-[10px] leading-tight text-white" style={{ left: p(l.from) + "%", width: p(l.to) - p(l.from) + "%", background: l.color + "55" }} title={l.name}>
              <span className="hidden sm:inline">{l.name.split(" · ")[1]}</span>
            </div>
          ))}
          <div className="absolute top-0 h-full border-l-2 border-dashed border-amber-300" style={{ left: p(130) + "%" }} title="海峡最窄约 130 km" />
        </div>
        <div className="relative mt-1 h-4 text-[10px] text-slate-500">
          {[0, 5, 40, 80, 130, 180].map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: p(t) + "%" }}>
              {t}
            </span>
          ))}
        </div>
        <div className="mt-1 text-right text-[11px] text-amber-300/80">┆ 130 km：海峡最窄处</div>

        <div className="mt-4 space-y-2">
          {REF_IDS.map((id) => {
            const w = byId(id);
            if (!w) return null;
            const over = w.km > SCALE_MAX;
            return (
              <div key={id} className="grid grid-cols-[10rem_1fr_5rem] items-center gap-2 text-[12px] sm:grid-cols-[14rem_1fr_6rem]">
                <span className="truncate text-slate-300" title={w.name}>{w.name.replace(/（.*?）|\(.*?\)/g, "")}</span>
                <div className="relative h-3 rounded bg-slate-800">
                  <div className="h-full rounded" style={{ width: p(w.km) + "%", background: w.side === "TW" ? "#38bdf8" : "#ef4444", opacity: 0.85 }} />
                  {over && <span className="absolute right-1 top-[-2px] text-[10px] text-slate-200">▶</span>}
                  <div className="absolute top-0 h-full border-l border-dashed border-amber-300/80" style={{ left: p(130) + "%" }} />
                </div>
                <span className="font-mono text-slate-400">{w.km} km{over ? "↗" : ""}</span>
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-[11px] text-slate-500">条形越过虚线（130 km）才有可能「一跳」跨过海峡；多数国产 Group 1 机型停在前两层。▶ 表示超出 180 km 刻度。数值为公开估计，见 <Link to="/range" className="text-sky-400 underline">射程可视化</Link>。</p>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {LAYERS.map((l) => (
          <Card key={l.name} className="border-l-4" >
            <div style={{ borderColor: l.color }} className="border-l-0">
              <h3 className="font-semibold" style={{ color: l.color }}>{l.name}（{l.from}–{l.to} km）</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{l.desc}</p>
              <p className="mt-1 text-[12px] text-slate-500">对应手段：{l.tools}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Pla() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">中国政府对无人化的公开态度是：既展示无人作战群，也强调「无人作战不是无人战争」；同时同步发展反无人机。以下均注明来源与可信度。</p>
      <div className="grid gap-3 md:grid-cols-2">
        {PLA_DRONES.map((x) => (
          <Card key={x.topic} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold text-white">{x.topic}</h3>
              <ConfBadge c={x.conf} />
            </div>
            <p className="text-[13px] leading-relaxed text-slate-300">{x.fact}</p>
            {x.img && <Photo k={x.img} alt={x.topic} note={IMG_NOTE[x.img]} ratio="aspect-[16/8]" />}
            <div className="text-xs text-slate-500">
              {x.src} {x.url && <Source url={x.url} />}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Voice() {
  const list = REFORM_VOICES.filter((v) => /无人/.test(v.q ?? "") || /无人|地狱/.test(v.text));
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">与无人机、无人艇有关的中国政府发言原文摘录（完整列表见 <Link to="/reform?tab=voice" className="text-sky-400 underline">台军改革 · 中国政府表态</Link>）。</p>
      {list.map((v) => (
        <Card key={v.date + v.who + v.text.slice(0, 8)}>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <time className="font-mono text-slate-400">{v.date}</time>
            <Chip color="#ef4444">{v.who}</Chip>
          </div>
          {v.q && <p className="mt-2 text-[12.5px] text-slate-500">问：{v.q}</p>}
          <blockquote className="mt-2 border-l-2 border-red-500/60 pl-3 text-[14px] leading-relaxed text-slate-200">{v.text}</blockquote>
          <div className="mt-2 text-xs text-slate-500">
            {v.src} · <Source url={v.url} />
          </div>
        </Card>
      ))}
    </div>
  );
}

function Sources() {
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="mb-2 font-semibold text-white">边界</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-300">
          <li>全部为公开报道与智库数据；匿名官员与综述转述的内容标「待核实」。不含部署位置、坐标与作战方案。</li>
          <li>台方「规划数量」「预算上限」不是已到位数量；2026 年国产项目在立法程序中反复变动，请以官方公报为准。</li>
          <li>图片多为同类型外军或公开场合的照片，已在图注中说明，不当作台军实物。</li>
        </ul>
      </Card>
      <ul className="space-y-2">
        {DRONE_SOURCES.map((s) => (
          <li key={s.url} className="rounded-lg border border-slate-800 px-3 py-2 text-[13px]">
            <a href={s.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">{s.name}</a>
            <span className="ml-2 text-slate-500">{s.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Drone() {
  const { query } = useRoute();
  const [tab, setTab] = useState<string>(query.get("tab") ?? "overview");
  const go = (t: string) => {
    setTab(t);
    replaceQuery("/drone", { tab: t === "overview" ? undefined : t });
  };
  return (
    <div>
      <PageHeader
        title="无人系统 · 新时代无人战争的准备"
        sub="台军在无人机、无人艇、反无人机、部队编成与训练上的准备，以及解放军的无人化与反无人机；对每个机型给出数量、进度、性能与射程示意。"
      />
      <div role="tablist" className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-800 pb-px">
        {TABS.map((t) => (
          <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => go(t.k)} className={cn("whitespace-nowrap rounded-t-lg px-3 py-2 text-sm transition", tab === t.k ? "bg-slate-800 font-medium text-white" : "text-slate-400 hover:text-slate-100")}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview go={go} />}
      {tab === "inventory" && <Inventory />}
      {tab === "units" && <Units />}
      {tab === "layers" && <Layers />}
      {tab === "pla" && <Pla />}
      {tab === "voice" && <Voice />}
      {tab === "sources" && <Sources />}
    </div>
  );
}
