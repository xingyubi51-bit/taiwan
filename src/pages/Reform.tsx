import { useMemo, useState } from "react";
import {
  BUDGET_ROWS,
  FOCUS_SHIFTS,
  GOV_LOGIC,
  REFORM_AS_OF,
  REFORM_GAPS,
  REFORM_SOURCES,
  REFORM_TIMELINE,
  REFORM_VOICES,
  REF_KINDS,
  REF_KIND_COLOR,
  SPECIAL_ITEMS,
  STRUCT_CHANGES,
  type RefKind,
} from "../data/reform";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "timeline", label: "时间线 2022→2026" },
  { k: "structure", label: "编制与兵力变化" },
  { k: "focus", label: "侧重方向转变" },
  { k: "budget", label: "预算与特别条例" },
  { k: "gaps", label: "短板与外界评估" },
  { k: "voice", label: "中国政府表态" },
  { k: "sources", label: "来源与边界" },
] as const;

const sortKey = (d: string) => d.slice(0, 10).padEnd(10, "-");

function Stat({ n, unit, label, sub }: { n: string; unit?: string; label: string; sub?: string }) {
  return (
    <Card className="p-3">
      <div className="text-2xl font-extrabold tracking-tight text-white">
        {n}
        {unit && <span className="ml-1 text-sm font-medium text-slate-400">{unit}</span>}
      </div>
      <div className="mt-0.5 text-[13px] text-slate-200">{label}</div>
      {sub && <div className="mt-0.5 text-[11px] leading-snug text-slate-500">{sub}</div>}
    </Card>
  );
}

function Overview({ go }: { go: (t: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat n="1" unit="年" label="义务役期限（2024-01 起）" sub="此前 4 个月；基础训练 8 周，含机枪、无人机、反装甲与刺针" />
        <Stat n="3" unit="个作战区" label="陆军无人机营（2026-05）" sub="另有台东、花莲无人机中队；无人系统训练指挥部（2026-04）" />
        <Stat n="208,200" unit="架" label="原规划「滨海攻击型」无人机" sub="另 1,446 架监侦、1,320 艘自杀无人艇（行政院 2026-06 草案）" />
        <Stat n="7,800" unit="亿 NT$" label="特别条例通过版（原案 1.25 万亿）" sub="国产与商购项目被删，只保留对美军售" />
        <Stat n="3 人" label="每辆 HIMARS / M109 车组" sub="取代牵引炮每门 9–11 人；节省员额用于增编火箭炮营" />
        <Stat n="2,032" unit="架" label="ALTIUS-700M / 600ISR 决标" sub="2026 年第四季起交货，至 2033-06" />
        <Stat n="< 50" unit="km" label="台方国产无人机的作战距离" sub="对照台湾海峡最窄约 130 km、平均约 180 km" />
        <Stat n="3 次" label="陆军 26 套反无人机系统验收失败" sub="2026-07 解约，现有装备全部来自中科院" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="mb-2 font-semibold text-white">一、改了什么</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-300">
            <li>兵员：义务役恢复一年，后备召集延长到 14 天，后备旅全旅动员，四类兵力分工（主战 / 守备 / 民防 / 后备）。</li>
            <li>编制：装甲、机步旅统称联合兵种旅；反装甲排升为旅直属连；陆军成立无人机营；陆战队战车营改无人机营；海军成立滨海作战指挥部；空军警卫与宪兵扩编。</li>
            <li>装备：从大型平台转向 HIMARS、ATACMS、鱼叉岸舰、刺针、标枪、巡飞弹与无人机；拟以 T-Dome（「台湾之盾」）串联防空。</li>
            <li>训练：汉光 41/42 号无脚本、城镇化、全社会，把无人机引入侦察、目标获得与反无人机。</li>
          </ul>
        </Card>
        <Card>
          <h3 className="mb-2 font-semibold text-white">二、为什么改</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-300">
            <li>俄乌冲突：乌克兰的无人机、便携反装甲/防空武器与动员体系，成为台方公开引用的样板。</li>
            <li>2022-08 起：东部战区围台演训常态化，历次演训科目由封控、联合火力延伸到「立体慑阻」。</li>
            <li>兵员约束：募兵与留任困难，因此强调「以火力与科技降低对兵员数量的依赖」。</li>
            <li>政治约束：台湾地区立法机构在朝野博弈中大幅删改特别条例，国产无人机项目一度被排除。</li>
          </ul>
        </Card>
        <Card className="border-red-500/30">
          <h3 className="mb-2 font-semibold text-white">三、中国政府怎么看</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-300">
            <li>台湾问题纯属中国内政；解放军围台演训「合理合法、光明正大」，针对「台独」分裂势力与外部干涉。</li>
            <li>台方扩编与军购被定性为「以武谋独」「以武拒统」，国防部称其「蚍蜉撼树、不自量力」。</li>
            <li>对无人机「地狱景象」：「要人间烟火还是地狱景象？相信台湾老百姓有自己的选择。」</li>
            <li>同时不承诺放弃使用武力，但绝非针对台湾同胞。</li>
          </ul>
          <button onClick={() => go("voice")} className="mt-2 text-xs text-sky-400 underline">
            阅读官方发言原文 →
          </button>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Photo k="b9-m142" alt="M142 HIMARS 发射" ratio="aspect-[16/10]" note="美军 M142 HIMARS 发射，仅作外形参考（台方车组 3 人）" />
        <Photo k="b9-fpv" alt="FPV 无人机交付仪式" ratio="aspect-[16/10]" note="乌克兰志愿者交付 FPV 无人机，反映台方公开引用的战场样板，非台军装备" />
        <Photo k="b9-mp" alt="台湾宪兵" ratio="aspect-[16/10]" note="台湾宪兵（2012 年照片，装备较旧），宪兵现正转型为摩托化步兵" />
      </div>

      <Card>
        <h3 className="mb-2 font-semibold text-white">相关页面</h3>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link to="/drone" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">🛩 无人系统与新时代无人战争准备</Link>
          <Link to="/arms?tab=squad" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">🔫 小班组与单兵武器的新变化</Link>
          <Link to="/range" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">📏 远程武器射程可视化</Link>
          <Link to="/pla?tab=evo" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">⭐ 解放军十年演变与围台演训</Link>
          <Link to="/mobilize" className="rounded-lg border border-slate-700 px-3 py-1.5 text-sky-300 hover:border-sky-500">📣 动员方案</Link>
        </div>
      </Card>
    </div>
  );
}

function Timeline() {
  const [kind, setKind] = useState<RefKind | "">("");
  const [asc, setAsc] = useState(false);
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const l = REFORM_TIMELINE.filter((e) => (!kind || e.kind === kind) && (!q || (e.title + e.body).includes(q)));
    return [...l].sort((a, b) => (asc ? 1 : -1) * sortKey(a.date).localeCompare(sortKey(b.date)));
  }, [kind, asc, q]);
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <FilterPill active={!kind} onClick={() => setKind("")}>全部 {REFORM_TIMELINE.length}</FilterPill>
        {REF_KINDS.map((k) => (
          <FilterPill key={k} active={kind === k} color={REF_KIND_COLOR[k]} onClick={() => setKind(kind === k ? "" : k)}>
            {k}
          </FilterPill>
        ))}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="关键词…" className="ml-auto w-36 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-sm text-slate-100" />
        <button className="text-xs text-sky-400 underline" onClick={() => setAsc(!asc)}>{asc ? "旧→新" : "新→旧"}</button>
      </div>
      <ol className="relative space-y-3 border-l border-slate-800 pl-5">
        {list.map((e) => (
          <li key={e.date + e.title} className="relative">
            <span className="absolute -left-[27px] top-3 h-3 w-3 rounded-full border-2 border-slate-950" style={{ background: REF_KIND_COLOR[e.kind] }} />
            <Card>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <time className="font-mono text-slate-400">{e.date}</time>
                <Chip color={REF_KIND_COLOR[e.kind]}>{e.kind}</Chip>
                <ConfBadge c={e.conf} />
              </div>
              <h3 className="mt-1 text-[15px] font-semibold leading-snug text-white">{e.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{e.body}</p>
              <div className="mt-1.5 text-xs text-slate-500">
                {e.src} {e.url && <Source url={e.url} />}
              </div>
            </Card>
          </li>
        ))}
        {!list.length && <p className="py-8 text-center text-sm text-slate-500">没有符合条件的条目。</p>}
      </ol>
    </div>
  );
}

function Structure() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">下列「编制与兵力变化」均来自台方公开说明或岛内外媒体报道；其中部分来自匿名防务官员，规划不等于已实施，请看可信度标签。</p>
      {STRUCT_CHANGES.map((s) => (
        <Card key={s.unit}>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold text-white">{s.unit}</h3>
            <ConfBadge c={s.conf} />
          </div>
          <div className="mt-2 grid gap-2 md:grid-cols-2">
            <div className="rounded-lg border border-slate-800 p-3 text-[13px]">
              <div className="mb-1 text-[11px] text-slate-500">调整前</div>
              <p className="leading-relaxed text-slate-300">{s.before}</p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 text-[13px]">
              <div className="mb-1 text-[11px] text-emerald-400">调整后 / 规划</div>
              <p className="leading-relaxed text-slate-100">{s.after}</p>
            </div>
          </div>
          <div className="mt-2 grid gap-2 md:grid-cols-2 text-[12.5px]">
            <p className="text-slate-400"><span className="text-slate-500">台方给出的理由：</span>{s.why}</p>
            <p className="text-amber-200/90"><span className="text-slate-500">对单兵与小班组的影响：</span>{s.small}</p>
          </div>
          <div className="mt-1.5 text-xs text-slate-500">{s.src} {s.url && <Source url={s.url} />}</div>
        </Card>
      ))}
    </div>
  );
}

function Focus() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">「侧重方向」指台方公开的作战构想、采购取向和训练重点在俄乌冲突与围台演训常态化前后的变化；右侧一栏并列中国政府与解放军同期的表述或变化，便于对照。</p>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-800 lg:block">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2">维度</th>
              <th className="px-3 py-2">2022 年之前</th>
              <th className="px-3 py-2">2022 年之后（至 2026-12）</th>
              <th className="px-3 py-2">推动因素</th>
              <th className="px-3 py-2 text-red-300">中国政府 / 解放军同期</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 align-top">
            {FOCUS_SHIFTS.map((f) => (
              <tr key={f.dim}>
                <td className="px-3 py-2 font-medium text-white">{f.dim}</td>
                <td className="px-3 py-2 text-slate-400">{f.before}</td>
                <td className="px-3 py-2 text-slate-100">{f.after}</td>
                <td className="px-3 py-2 text-slate-400">{f.driver}</td>
                <td className="px-3 py-2 text-red-200/90">{f.pla}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 lg:hidden">
        {FOCUS_SHIFTS.map((f) => (
          <Card key={f.dim}>
            <h3 className="font-semibold text-white">{f.dim}</h3>
            <dl className="mt-2 space-y-1.5 text-[13px]">
              <div><dt className="text-[11px] text-slate-500">2022 年之前</dt><dd className="text-slate-400">{f.before}</dd></div>
              <div><dt className="text-[11px] text-emerald-400">2022 年之后</dt><dd className="text-slate-100">{f.after}</dd></div>
              <div><dt className="text-[11px] text-slate-500">推动因素</dt><dd className="text-slate-400">{f.driver}</dd></div>
              <div><dt className="text-[11px] text-red-300">中国政府 / 解放军同期</dt><dd className="text-red-200/90">{f.pla}</dd></div>
            </dl>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Budget() {
  const max = Math.max(...BUDGET_ROWS.map((b) => b.yi));
  return (
    <div className="space-y-5">
      <Card>
        <h3 className="mb-3 font-semibold text-white">金额对照（新台币 亿元）</h3>
        <div className="space-y-3">
          {BUDGET_ROWS.map((b) => (
            <div key={b.label}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                <span className="text-slate-200">{b.label}</span>
                <span className="font-mono text-slate-300">{b.yi.toLocaleString()} 亿</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400" style={{ width: Math.max(1.5, (b.yi / max) * 100) + "%" }} />
              </div>
              <p className="mt-1 text-[12px] leading-snug text-slate-500">
                {b.note} · <ConfBadge c={b.conf} /> · {b.src} <Source url={b.url} />
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-slate-500">各项口径不同（总预算、特别条例上限、一般预算分年上限、决标金额），不可直接相加；NT$ 与美元折算按各来源当时报道。</p>
      </Card>

      <div>
        <h3 className="mb-2 font-semibold text-white">特别条例原案的 7 类采购（台方公开版，2026-01 / 04）</h3>
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full min-w-[760px] text-left text-[13px]">
            <thead className="bg-slate-900 text-xs text-slate-400">
              <tr>
                <th className="px-3 py-2">类别</th>
                <th className="px-3 py-2">品项</th>
                <th className="px-3 py-2">数量</th>
                <th className="px-3 py-2">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 align-top">
              {SPECIAL_ITEMS.map((s) => (
                <tr key={s.cat}>
                  <td className="whitespace-nowrap px-3 py-2 font-medium text-white">{s.cat}</td>
                  <td className="px-3 py-2 text-slate-300">{s.items}</td>
                  <td className="px-3 py-2 text-slate-300">{s.qty}</td>
                  <td className="px-3 py-2 text-slate-400">{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[12px] text-slate-500">来源：RFI 2026-01-19；联合新闻网 2026-04-21；大纪元 2026-09-03。数量为台方规划与美方知会国会的最大范围，不等于到位。</p>
      </div>
    </div>
  );
}

function Gaps() {
  return (
    <div className="space-y-3">
      <p className="text-[13px] text-slate-400">以下是岛内外媒体、智库与审计报告公开指出的差距。有些来自综述转述，已标「待核实」。把这些放在一起看，是为了说明：编制与采购的「纸面规划」与形成实际战斗力之间还有很长的路。</p>
      {REFORM_GAPS.map((g) => (
        <Card key={g.topic}>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold text-white">{g.topic}</h3>
            <ConfBadge c={g.conf} />
          </div>
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-300">{g.finding}</p>
          <div className="mt-1 text-xs text-slate-500">{g.src} <Source url={g.url} /></div>
        </Card>
      ))}
    </div>
  );
}

function Voice() {
  return (
    <div className="space-y-4">
      <Card className="border-red-500/30">
        <h3 className="mb-2 font-semibold text-white">官方口径的逻辑（编者归纳，非官方原文）</h3>
        <ul className="space-y-2 text-[13.5px] leading-relaxed text-slate-300">
          {GOV_LOGIC.map((g) => (
            <li key={g.t}>
              <strong className="text-slate-100">{g.t}。</strong>
              {g.b}
            </li>
          ))}
        </ul>
      </Card>
      <p className="text-[13px] text-slate-400">以下为国务院台办、国防部发言原文摘录，保留原文用词，并附来源链接。</p>
      {REFORM_VOICES.map((v) => (
        <Card key={v.date + v.who + v.text.slice(0, 8)}>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <time className="font-mono text-slate-400">{v.date}</time>
            <Chip color="#ef4444">{v.who}</Chip>
          </div>
          {v.q && <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">问：{v.q}</p>}
          <blockquote className="mt-2 border-l-2 border-red-500/60 pl-3 text-[14px] leading-relaxed text-slate-200">{v.text}</blockquote>
          {v.note && <p className="mt-2 text-[12px] text-amber-200/80">{v.note}</p>}
          <div className="mt-2 text-xs text-slate-500">
            {v.src} · <Source url={v.url} />
          </div>
        </Card>
      ))}
      <p className="text-xs text-slate-500">
        更多发言见 <Link to="/pla?tab=voice" className="text-sky-400 underline">解放军东部战区 · 中国政府表态</Link> 与 <Link to="/arms?tab=voice" className="text-sky-400 underline">单兵与分队武器 · 中国政府表态</Link>。
      </p>
    </div>
  );
}

function Sources() {
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="mb-2 font-semibold text-white">边界与说明</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-slate-300">
          <li>数据核对至 {REFORM_AS_OF}。所有编制与采购信息来自公开报道、台方公开说明和智库；匿名官员消息一律标「待核实」或「媒体报道」。</li>
          <li>不含坐标、营区街道、部队内部代号与作战方案；对部队只写到公开的编制与职能。</li>
          <li>台方数字多为「规划」「上限」「决标」，实际交付与成军以后续公布为准。</li>
          <li>用语遵循 docs/WORDING.md：对岛内机构使用「台湾地区防务部门」「台湾地区立法机构」等规范称谓，中国政府立场保持官方原文。</li>
        </ul>
      </Card>
      <ul className="space-y-2">
        {REFORM_SOURCES.map((s) => (
          <li key={s.url} className={cn("rounded-lg border border-slate-800 px-3 py-2 text-[13px]")}>
            <a href={s.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">{s.name}</a>
            <span className="ml-2 text-slate-500">{s.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Reform() {
  const { query } = useRoute();
  const [tab, setTab] = useState<string>(query.get("tab") ?? "overview");
  const go = (t: string) => {
    setTab(t);
    replaceQuery("/reform", { tab: t === "overview" ? undefined : t });
  };
  return (
    <div>
      <PageHeader
        title="台军 2022 年后的改革：编制、兵力、武器与侧重方向"
        sub="俄乌冲突爆发、东部战区围台演训常态化之后，台军在编制、兵员、装备采购和作战重心上的转变；包括无人化准备与预算博弈，并附中国政府的发言原文与外界指出的短板。"
      />
      <div role="tablist" className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-800 pb-px">
        {TABS.map((t) => (
          <button key={t.k} role="tab" aria-selected={tab === t.k} onClick={() => go(t.k)} className={cn("whitespace-nowrap rounded-t-lg px-3 py-2 text-sm transition", tab === t.k ? "bg-slate-800 font-medium text-white" : "text-slate-400 hover:text-slate-100")}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview go={go} />}
      {tab === "timeline" && <Timeline />}
      {tab === "structure" && <Structure />}
      {tab === "focus" && <Focus />}
      {tab === "budget" && <Budget />}
      {tab === "gaps" && <Gaps />}
      {tab === "voice" && <Voice />}
      {tab === "sources" && <Sources />}
    </div>
  );
}
