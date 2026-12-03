import { useMemo, useState } from "react";
import {
  AL_AS_OF,
  AL_CATS,
  AL_CAT_COLOR,
  AL_STATUS_COLOR,
  AL_SYSTEMS,
  AL_SYS_BY_ID,
  LEVEL_COLOR,
  LEVEL_LABEL,
  PHASES,
  PHASE_IDS,
  isKey,
  keyPhases,
  peak,
  type AlCat,
  type AlStatus,
  type AlSystem,
  type Level,
  type PhaseId,
} from "../data/antilanding";
import { AL_BOUNDARY, AL_CONSTRAINTS, AL_LOGIC, AL_PLANS, AL_RD, AL_TACTICS, AL_VOICES, PLA_LOGISTICS, RD_STAGES } from "../data/antilanding2";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "phases", label: "五阶段损耗链" },
  { k: "weapons", label: "★ 重点武器" },
  { k: "tactics", label: "战术与打法" },
  { k: "matrix", label: "风险矩阵" },
  { k: "plans", label: "扩编与增购计划" },
  { k: "rd", label: "研发中" },
  { k: "voice", label: "中国政府表态与立场" },
  { k: "limits", label: "制约因素与解放军依托" },
  { k: "sources", label: "来源与边界" },
] as const;
type TabKey = (typeof TABS)[number]["k"];

const phaseName = (id: PhaseId) => PHASES.find((p) => p.id === id)!.name;
const KEY_COUNT = AL_SYSTEMS.filter(isKey).length;
const RD_COUNT = AL_SYSTEMS.filter((s) => s.rd).length;

function Star({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 rounded-full border border-red-500/60 bg-red-500/15 px-2 py-0.5 text-[11px] font-semibold text-red-300", className)} title="至少在一个阶段被评为「重大」影响">
      ★ 重点标注
    </span>
  );
}

function LevelCell({ l, small }: { l: Level; small?: boolean }) {
  return (
    <span
      className={cn("inline-flex items-center justify-center rounded text-[11px] font-medium", small ? "h-5 min-w-9 px-1" : "h-6 min-w-12 px-1.5")}
      style={{ background: LEVEL_COLOR[l] + (l === 0 ? "" : "44"), color: l === 0 ? "#475569" : l === 1 ? "#cbd5e1" : l === 2 ? "#fcd34d" : "#fca5a5", border: `1px solid ${LEVEL_COLOR[l]}88` }}
    >
      {l === 3 ? "★ " : ""}
      {LEVEL_LABEL[l]}
    </span>
  );
}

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

function PhaseStrip({ onPick }: { onPick?: (id: PhaseId) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-5">
      {PHASES.map((p, i) => {
        const key = AL_SYSTEMS.filter((s) => s.lv[i] >= 3).length;
        return (
          <button key={p.id} type="button" onClick={() => onPick?.(p.id)} className="relative rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left transition hover:border-sky-500/60">
            <div className="text-lg font-bold text-sky-300">
              {p.no} {p.name}
            </div>
            <div className="mt-1 text-[12px] leading-snug text-slate-400">{p.scope}</div>
            <div className="mt-2 text-xs text-red-300">★ 重大影响：{key} 项</div>
            {i < 4 && <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 text-slate-600 sm:block">▶</span>}
          </button>
        );
      })}
    </div>
  );
}

function Overview({ go }: { go: (t: TabKey) => void }) {
  const topKey = AL_SYSTEMS.filter(isKey).sort((a, b) => keyPhases(b).length - keyPhases(a).length).slice(0, 6);
  return (
    <div className="space-y-6">
      <Card className="border-sky-900/60 bg-gradient-to-br from-slate-900 to-sky-950/40">
        <p className="text-sm leading-relaxed text-slate-300">
          本专题从中国政府视角，梳理台方公开采购与研发中的哪些武器与战术，被外界与台方自己认为可能在<b className="text-white">登陆运输、抢滩、滩头阵地与后勤</b>四个环节造成重大损耗。内容均为公开信息，数据核对至 {AL_AS_OF}。
          中国政府的一贯立场：台湾问题纯属中国内政，统一大势不可阻挡；台军「以武谋独」「倚美谋独」买再多武器也是螳臂当车，针对的是「台独」分裂势力与外部势力干涉，绝非针对广大台湾同胞。
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          「影响等级」是编者综合公开研判的相对排序（一般 / 较大 / 重大），不是仿真或作战结论；不含坐标与作战细节。
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-6">
        <Stat n={String(AL_SYSTEMS.length)} unit="项" label="收录武器 / 系统" sub="含研发中与试验阶段" />
        <Stat n={String(KEY_COUNT)} unit="项 ★" label="重点标注（重大）" sub="至少一阶段评「重大」" />
        <Stat n={String(AL_TACTICS.length)} unit="条" label="战术与打法" sub={`${AL_TACTICS.filter((t) => t.lv === 3).length} 条评「重大」`} />
        <Stat n={String(RD_COUNT)} unit="项" label="研发 / 试验中" sub="如快驰、自主水雷" />
        <Stat n="1,320" unit="艘" label="快驰无人艇（规划）" sub="2031 年前，NT$296.6 亿" />
        <Stat n="208,200" unit="架" label="滨海攻击无人机（规划）" sub="预算被削约 45%" />
      </div>

      <div>
        <SectionTitle>五阶段损耗链</SectionTitle>
        <PhaseStrip onPick={() => go("phases")} />
      </div>

      <div>
        <SectionTitle right={<button onClick={() => go("weapons")} className="text-xs text-sky-400 underline">查看全部 →</button>}>
          最受关注的 ★ 武器
        </SectionTitle>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {topKey.map((s) => (
            <Card key={s.id} className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold leading-snug text-white">{s.name}</h3>
                <Star />
              </div>
              <div className="flex flex-wrap gap-1">
                {keyPhases(s).map((p) => (
                  <Chip key={p} color="#ef4444">
                    {phaseName(p)}
                  </Chip>
                ))}
                <Chip color={AL_STATUS_COLOR[s.status]}>{s.status}</Chip>
              </div>
              <p className="text-[12px] leading-relaxed text-slate-400 line-clamp-4">{s.how}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <h3 className="mb-2 text-sm font-semibold text-white">三条主线</h3>
          <ul className="space-y-2 text-[13px] leading-relaxed text-slate-300">
            <li>
              <b className="text-sky-300">水雷 + 反舰 + 无人艇</b>：集中在海上输送与抢滩，外界认为是对运输与后勤船舶最「划算」的组合。
            </li>
            <li>
              <b className="text-sky-300">HIMARS + 炮兵 + 布雷火箭 + 反装甲</b>：集中在抢滩与滩头阵地，构成近岸杀伤区。
            </li>
            <li>
              <b className="text-sky-300">监侦无人机 + 指管网络</b>：不直接杀伤，但决定其余武器能否「看见」目标。
            </li>
          </ul>
        </Card>
        <Card>
          <h3 className="mb-2 text-sm font-semibold text-white">阅读提示</h3>
          <ul className="list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-300">
            <li>数量多为「订购 / 规划」，交付与人员、预算、电子战都会打折扣（见「制约因素」）。</li>
            <li>「正在扩编」与「研发中」分别见「扩编与增购计划」「研发中」标签页。</li>
            <li>射程圈可到 <Link to="/range" className="text-sky-400 underline">射程可视化</Link> 查看；滩岸条目见 <Link to="/landing" className="text-sky-400 underline">滩岸与防备</Link>。</li>
            <li>官方发言摘录不改写，保留原词。</li>
            <li>
              每个重点武器的视频、报道链接与「看什么」见 <Link to="/avideo?tab=guides" className="text-sky-400 underline">抗登陆视频库 · 武器观看指引</Link>；新增在研项目见 <Link to="/avideo?tab=rd" className="text-sky-400 underline">在研与扩编</Link>。
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function PhasesTab({ openSys }: { openSys: (id: string) => void }) {
  const [cur, setCur] = useState<PhaseId>("transit");
  const idx = PHASE_IDS.indexOf(cur);
  const phase = PHASES[idx];
  const ranked = AL_SYSTEMS.filter((s) => s.lv[idx] > 0).sort((a, b) => b.lv[idx] - a.lv[idx]);
  const tactics = AL_TACTICS.filter((t) => t.phases.includes(cur));
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PHASES.map((p) => (
          <FilterPill key={p.id} active={cur === p.id} onClick={() => setCur(p.id)} color="#38bdf8">
            {p.no} {p.name}
          </FilterPill>
        ))}
      </div>
      <Card>
        <h2 className="text-xl font-bold text-white">
          {phase.no} {phase.name}
        </h2>
        <p className="mt-1 text-sm text-slate-400">{phase.scope}</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-slate-800 p-3">
            <div className="mb-1 text-xs font-semibold text-amber-300">中国政府 / 解放军视角</div>
            <p className="text-[13px] leading-relaxed text-slate-300">{phase.pla}</p>
          </div>
          <div className="rounded-lg border border-slate-800 p-3">
            <div className="mb-1 text-xs font-semibold text-sky-300">台方公开思路</div>
            <p className="text-[13px] leading-relaxed text-slate-300">{phase.tw}</p>
          </div>
          <div className="rounded-lg border border-red-900/60 bg-red-950/20 p-3">
            <div className="mb-1 text-xs font-semibold text-red-300">最脆弱的环节（外界研判）</div>
            <p className="text-[13px] leading-relaxed text-slate-300">{phase.weak}</p>
          </div>
        </div>
      </Card>

      <SectionTitle>本阶段影响最大的武器（按等级）</SectionTitle>
      <div className="grid gap-2 md:grid-cols-2">
        {ranked.map((s) => (
          <button key={s.id} type="button" onClick={() => openSys(s.id)} className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-3 text-left hover:border-sky-600/60">
            <LevelCell l={s.lv[idx]} />
            <div className="min-w-0">
              <div className="text-[13px] font-medium leading-snug text-slate-100">{s.name}</div>
              <div className="mt-0.5 flex flex-wrap gap-1">
                <Chip color={AL_STATUS_COLOR[s.status]}>{s.status}</Chip>
                {s.rd && <Chip color="#a78bfa">研发/试验</Chip>}
              </div>
            </div>
          </button>
        ))}
      </div>

      <SectionTitle>本阶段相关战术</SectionTitle>
      <div className="grid gap-2 md:grid-cols-2">
        {tactics.map((t) => (
          <Card key={t.id} className="p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="text-[13px] font-semibold leading-snug text-white">{t.name}</div>
              <LevelCell l={t.lv} small />
            </div>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-400">{t.why}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SysCard({ s, open, onToggle }: { s: AlSystem; open: boolean; onToggle: () => void }) {
  const key = isKey(s);
  return (
    <div id={"sys-" + s.id} className="scroll-mt-20">
    <Card className={cn("flex flex-col gap-3", key && "border-red-900/70")}>
      <div className="flex flex-col gap-3 sm:flex-row">
        {s.img && <Photo k={s.img} alt={s.name} className="w-full shrink-0 sm:w-56" ratio="aspect-[16/10]" />}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {key && <Star />}
            <Chip color={AL_CAT_COLOR[s.cat]}>{s.cat}</Chip>
            <Chip color={AL_STATUS_COLOR[s.status]}>{s.status}</Chip>
            {s.rd && <Chip color="#a78bfa">研发 / 试验中</Chip>}
            <ConfBadge c={s.conf} />
          </div>
          <h3 className="mt-1.5 text-base font-semibold leading-snug text-white">{s.name}</h3>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {PHASES.map((p, i) => (
              <div key={p.id} className="text-center">
                <div className="mb-0.5 truncate text-[10px] text-slate-500">{p.name.replace("（水际与滩岸）", "")}</div>
                <LevelCell l={s.lv[i]} small />
              </div>
            ))}
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{s.how}</p>
        </div>
      </div>
      <div className="grid gap-2 text-[12.5px] leading-relaxed md:grid-cols-2">
        <div className="rounded-lg bg-slate-950/50 p-2.5">
          <div className="text-[11px] font-semibold text-emerald-300">现有 / 订购</div>
          <div className="text-slate-300">{s.qty}</div>
        </div>
        <div className="rounded-lg bg-slate-950/50 p-2.5">
          <div className="text-[11px] font-semibold text-amber-300">扩编 / 增购 / 研发计划</div>
          <div className="text-slate-300">{s.plan}</div>
        </div>
      </div>
      <button type="button" onClick={onToggle} className="self-start text-xs text-sky-400 underline">
        {open ? "收起详情 ▲" : "展开：射程、制约、中国政府视角 ▼"}
      </button>
      {open && (
        <div className="space-y-2 border-t border-slate-800 pt-3 text-[13px] leading-relaxed">
          <p>
            <b className="text-slate-100">射程 / 规格：</b>
            <span className="text-slate-300">{s.range}</span>
          </p>
          <p>
            <b className="text-slate-100">制约与弱点：</b>
            <span className="text-slate-300">{s.limit}</span>
          </p>
          <p className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-2.5">
            <b className="text-amber-300">中国政府视角：</b>
            <span className="text-slate-200">{s.pla}</span>
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {s.rangeId && (
              <Link to={`/range?w=${s.rangeId}`} className="text-sky-400 underline">
                射程可视化 →
              </Link>
            )}
            {s.eq && (
              <Link to={`/equipment/${s.eq}`} className="text-sky-400 underline">
                装备详情 →
              </Link>
            )}
            <span className="text-slate-500">来源：{s.src}</span>
            <Source url={s.url} />
          </div>
        </div>
      )}
    </Card>
    </div>
  );
}

function WeaponsTab({ focus }: { focus?: string }) {
  const { query } = useRoute();
  const [onlyKey, setOnlyKey] = useState(query.get("key") === "1");
  const [cat, setCat] = useState<AlCat | "all">("all");
  const [status, setStatus] = useState<AlStatus | "all" | "rd">((query.get("rd") === "1" ? "rd" : "all") as never);
  const [phase, setPhase] = useState<PhaseId | "all">("all");
  const [openId, setOpenId] = useState<string | null>(focus ?? null);
  const list = useMemo(
    () =>
      AL_SYSTEMS.filter((s) => (!onlyKey || isKey(s)) && (cat === "all" || s.cat === cat) && (status === "all" || (status === "rd" ? !!s.rd : s.status === status)) && (phase === "all" || s.lv[PHASE_IDS.indexOf(phase)] >= 2)).sort(
        (a, b) => peak(b) - peak(a) || keyPhases(b).length - keyPhases(a).length,
      ),
    [onlyKey, cat, status, phase],
  );
  return (
    <div className="space-y-3">
      <Card className="space-y-2 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">重点</span>
          <FilterPill active={onlyKey} onClick={() => setOnlyKey(!onlyKey)} color="#ef4444">
            只看 ★ 重大（{KEY_COUNT}）
          </FilterPill>
          <FilterPill active={status === "rd"} onClick={() => setStatus(status === "rd" ? "all" : "rd")} color="#a78bfa">
            只看研发 / 试验中（{RD_COUNT}）
          </FilterPill>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">阶段（≥较大）</span>
          <FilterPill active={phase === "all"} onClick={() => setPhase("all")}>
            全部
          </FilterPill>
          {PHASES.map((p) => (
            <FilterPill key={p.id} active={phase === p.id} onClick={() => setPhase(p.id)}>
              {p.name.replace("（水际与滩岸）", "")}
            </FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">类别</span>
          <FilterPill active={cat === "all"} onClick={() => setCat("all")}>
            全部
          </FilterPill>
          {AL_CATS.map((c) => (
            <FilterPill key={c} active={cat === c} onClick={() => setCat(c)} color={AL_CAT_COLOR[c]}>
              {c}
            </FilterPill>
          ))}
        </div>
      </Card>
      <div className="text-xs text-slate-500">共 {list.length} 项 · 按最高影响等级排序</div>
      {list.map((s) => (
        <SysCard key={s.id} s={s} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? null : s.id)} />
      ))}
      {list.length === 0 && <p className="py-8 text-center text-sm text-slate-500">没有符合条件的条目。</p>}
    </div>
  );
}

function TacticsTab() {
  const [open, setOpen] = useState<string>(AL_TACTICS[0].id);
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-400">
        战术来自台方公开表述与外界研判；「为何可能造成重大损失」是外界与编者的分析，不是对作战结果的预测。台方并未公布战时具体计划，条目可信度已逐项标注。
      </p>
      {AL_TACTICS.map((t) => {
        const o = open === t.id;
        return (
          <Card key={t.id} className={cn(t.lv === 3 && "border-red-900/70")}>
            <button type="button" onClick={() => setOpen(o ? "" : t.id)} className="w-full text-left" aria-expanded={o}>
              <div className="flex flex-wrap items-center gap-1.5">
                {t.lv === 3 && <Star />}
                <LevelCell l={t.lv} small />
                {t.phases.map((p) => (
                  <Chip key={p}>{phaseName(p)}</Chip>
                ))}
                <ConfBadge c={t.conf} />
              </div>
              <h3 className="mt-1.5 text-base font-semibold text-white">{t.name}</h3>
            </button>
            {o && (
              <div className="mt-3 space-y-2 text-[13px] leading-relaxed">
                <p>
                  <b className="text-sky-300">台方公开说法：</b>
                  <span className="text-slate-300">{t.tw}</span>
                </p>
                <p className="rounded-lg border border-red-900/50 bg-red-950/20 p-2.5">
                  <b className="text-red-300">为何可能造成重大损失（外界研判）：</b>
                  <span className="text-slate-200">{t.why}</span>
                </p>
                <p>
                  <b className="text-slate-100">依托武器：</b>
                  {t.uses.map((u) => (
                    <span key={u} className="mr-2 inline-block rounded bg-slate-800 px-1.5 py-0.5 text-xs text-slate-200">
                      {AL_SYS_BY_ID[u]?.name.split(/[（(]/)[0] ?? u}
                    </span>
                  ))}
                </p>
                <p className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-2.5">
                  <b className="text-amber-300">中国政府视角：</b>
                  <span className="text-slate-200">{t.pla}</span>
                </p>
                <p>
                  <b className="text-slate-100">制约：</b>
                  <span className="text-slate-300">{t.limit}</span>
                </p>
                <div className="text-xs text-slate-500">
                  来源：{t.src} <Source url={t.url} />
                </div>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function MatrixTab({ openSys }: { openSys: (id: string) => void }) {
  const rows = [...AL_SYSTEMS].sort((a, b) => peak(b) - peak(a) || b.lv.reduce<number>((x, y) => x + y, 0) - a.lv.reduce<number>((x, y) => x + y, 0));
  const sums = PHASE_IDS.map((_, i) => AL_SYSTEMS.reduce((a, s) => a + s.lv[i], 0));
  const maxSum = Math.max(...sums);
  return (
    <div className="space-y-4">
      <Card className="p-3">
        <div className="mb-2 text-sm font-semibold text-white">各阶段综合压力（所有武器影响等级之和，编者指数）</div>
        <div className="space-y-1.5">
          {PHASES.map((p, i) => (
            <div key={p.id} className="flex items-center gap-2 text-xs">
              <div className="w-28 shrink-0 text-slate-300">
                {p.no} {p.name.replace("（水际与滩岸）", "")}
              </div>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500" style={{ width: (sums[i] / maxSum) * 100 + "%" }} />
              </div>
              <div className="w-8 text-right font-mono text-slate-400">{sums[i]}</div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-slate-500">这是便于比较的相对指数，不代表实际损失量。数值越高，表示公开信息中针对该阶段的手段越多、越集中。</p>
      </Card>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="p-2">武器 / 系统</th>
              {PHASES.map((p) => (
                <th key={p.id} className="p-2 text-center">
                  {p.no} {p.name.replace("（水际与滩岸）", "")}
                </th>
              ))}
              <th className="p-2">状态</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-slate-800 hover:bg-slate-900/60">
                <td className="p-2">
                  <button type="button" className="text-left text-slate-100 hover:text-sky-300" onClick={() => openSys(s.id)}>
                    {isKey(s) && <span className="mr-1 text-red-400">★</span>}
                    {s.name.split(/[（(]/)[0]}
                  </button>
                </td>
                {s.lv.map((l, i) => (
                  <td key={i} className="p-2 text-center">
                    <LevelCell l={l} small />
                  </td>
                ))}
                <td className="p-2">
                  <Chip color={AL_STATUS_COLOR[s.status]}>{s.status}</Chip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Spark({ series, color = "#38bdf8" }: { series: { y: number; n: number }[]; color?: string }) {
  const W = 240;
  const H = 64;
  const pad = 6;
  const ys = series.map((p) => p.y);
  const x0 = Math.min(...ys);
  const x1 = Math.max(...ys);
  const ymax = Math.max(...series.map((p) => p.n), 1);
  const X = (y: number) => pad + ((y - x0) / Math.max(1, x1 - x0)) * (W - 2 * pad);
  const Y = (n: number) => H - pad - (n / ymax) * (H - 2 * pad);
  const d = series.map((p, i) => `${i ? "L" : "M"}${X(p.y).toFixed(1)},${Y(p.n).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H + 14}`} className="w-full max-w-xs" role="img" aria-label="累计数量折线">
      <path d={`${d} L${X(x1)},${H - pad} L${X(x0)},${H - pad} Z`} fill={color} opacity={0.12} />
      <path d={d} fill="none" stroke={color} strokeWidth={2} />
      {series.map((p) => (
        <g key={p.y}>
          <circle cx={X(p.y)} cy={Y(p.n)} r={3} fill={color} />
          <text x={X(p.y)} y={H + 10} textAnchor="middle" fontSize={8} fill="#64748b">
            {p.y}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PlansTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400">
        下列为台方公开的「订购 / 规划」节奏。图中以台方公布或外界报道的节点连线，<b className="text-slate-200">标注「编者估算」的中间点不是官方时间表</b>。立法机构 2026 年对特别条例与总预算的调整，会使多数节奏向后推移。
      </p>
      <div className="grid gap-3 lg:grid-cols-2">
        {AL_PLANS.map((p) => {
          const sys = p.link ? AL_SYS_BY_ID[p.link] : undefined;
          const last = p.series[p.series.length - 1];
          return (
            <Card key={p.id} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-white">{p.item}</h3>
                {sys && isKey(sys) && <Star />}
              </div>
              <div className="flex items-end gap-3">
                <Spark series={p.series} color={sys && isKey(sys) ? "#f87171" : "#38bdf8"} />
                <div className="shrink-0 text-right">
                  <div className="text-2xl font-extrabold text-white">{last.n.toLocaleString()}</div>
                  <div className="text-[11px] text-slate-500">
                    {p.unit}（{last.y}）
                  </div>
                </div>
              </div>
              <div className="text-[13px] text-slate-200">
                <b className="text-emerald-300">目标：</b>
                {p.target}
              </div>
              <ul className="list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-slate-300">
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="text-[12.5px] text-slate-300">
                <b className="text-sky-300">预算：</b>
                {p.budget}
              </div>
              <div className="text-[12.5px] text-slate-300">
                <b className="text-amber-300">风险：</b>
                {p.risk}
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <ConfBadge c={p.conf} />
                <span>{p.src}</span>
                <Source url={p.url} />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function RdTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400">
        正在研发或试验、可能在未来数年改变「运输—抢滩—后勤」损耗的项目。「成熟度」仅依据公开信息粗分五级，从概念到量产交付；越靠右，越接近实际威胁。
      </p>
      <div className="grid gap-3 lg:grid-cols-2">
        {AL_RD.map((r) => {
          const sys = r.link ? AL_SYS_BY_ID[r.link] : undefined;
          return (
            <Card key={r.id} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-white">{r.name}</h3>
                {sys && isKey(sys) && <Star />}
              </div>
              <div>
                <div className="grid grid-cols-5 gap-1">
                  {RD_STAGES.map((s, i) => (
                    <div key={s} className={cn("rounded px-1 py-1 text-center text-[10.5px]", i <= r.stage ? "bg-violet-500/30 text-violet-200" : "bg-slate-800 text-slate-500", i === r.stage && "ring-1 ring-violet-400")}>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[12.5px] text-slate-300">
                <b className="text-emerald-300">目标：</b>
                {r.target}
              </p>
              <p className="text-[12.5px] text-slate-300">
                <b className="text-sky-300">进度：</b>
                {r.timeline}
              </p>
              <p className="text-[12.5px] text-slate-300">
                <b className="text-slate-100">研制：</b>
                {r.partner}
              </p>
              <p className="rounded-lg border border-red-900/50 bg-red-950/20 p-2 text-[12.5px] text-slate-200">
                <b className="text-red-300">可能的影响：</b>
                {r.threat}
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <ConfBadge c={r.conf} />
                <span>{r.src}</span>
                <Source url={r.url} />
              </div>
            </Card>
          );
        })}
      </div>
      <Card className="border-amber-900/50 bg-amber-950/10 text-[13px] leading-relaxed text-slate-300">
        <b className="text-amber-300">中国政府立场：</b>
        美台在武器研发、联合生产上的勾连，属于外部势力对中国内政的干涉，中国政府坚决反对；NCSIST 与 Anduril、Kratos 等美国公司的合作，被中国政府视为「以武谋独」「倚美谋独」的组成部分。
      </Card>
    </div>
  );
}

function VoiceTab() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        {AL_LOGIC.map((l) => (
          <Card key={l.h}>
            <div className="text-sm font-semibold text-amber-300">{l.h}</div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{l.p}</p>
          </Card>
        ))}
      </div>
      <SectionTitle>官方发言摘录（原文不改写）</SectionTitle>
      <div className="space-y-3">
        {AL_VOICES.map((v) => (
          <Card key={v.date + v.who}>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <time className="font-mono text-slate-400">{v.date}</time>
              <Chip color="#f59e0b">{v.who}</Chip>
            </div>
            {v.q && <p className="mt-2 text-[12px] text-slate-500">问：{v.q}</p>}
            <blockquote className="mt-2 border-l-2 border-amber-500/60 pl-3 text-[13.5px] leading-relaxed text-slate-200">{v.text}</blockquote>
            <div className="mt-2 text-xs text-slate-500">
              {v.src} <Source url={v.url} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function LimitsTab() {
  return (
    <div className="space-y-5">
      <div>
        <SectionTitle>制约因素：纸面数字 ≠ 战力</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {AL_CONSTRAINTS.map((c) => (
            <Card key={c.h} className="space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{c.h}</h3>
                <ConfBadge c={c.conf} />
              </div>
              <p className="text-[13px] leading-relaxed text-slate-300">{c.body}</p>
              <div className="flex flex-wrap gap-1">
                {c.affects.map((a) => (
                  <Chip key={a}>{AL_SYS_BY_ID[a]?.name.split(/[（(]/)[0]}</Chip>
                ))}
              </div>
              <div className="text-xs text-slate-500">
                {c.src} <Source url={c.url} />
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div>
        <SectionTitle>解放军公开可见的投送与后勤依托（外界观察，非官方清单）</SectionTitle>
        <p className="mb-3 text-sm text-slate-400">每一类依托各自对应台方哪些手段——这正是中国政府在军事准备中需要统筹的环节。官方未公布数量与部署，下文不推断。</p>
        <div className="grid gap-3 md:grid-cols-2">
          {PLA_LOGISTICS.map((p) => (
            <Card key={p.name} className="flex flex-col gap-2 sm:flex-row">
              {p.img && <Photo k={p.img} alt={p.name} note={p.imgNote} className="w-full shrink-0 sm:w-40" ratio="aspect-[4/3]" />}
              <div className="min-w-0 text-[12.5px] leading-relaxed">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-white">{p.name}</h3>
                  <ConfBadge c={p.conf} />
                </div>
                <p className="text-slate-400">用途：{p.role}</p>
                <p className="mt-1 text-slate-300">公开信息：{p.public}</p>
                <p className="mt-1 text-red-300/90">面对的台方手段：{p.exposure}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function SourcesTab() {
  const srcs = useMemo(() => {
    const m = new Map<string, { src: string; url: string }>();
    AL_SYSTEMS.forEach((s) => m.set(s.url, { src: s.src, url: s.url }));
    AL_TACTICS.forEach((s) => m.set(s.url, { src: s.src, url: s.url }));
    AL_PLANS.forEach((s) => m.set(s.url, { src: s.src, url: s.url }));
    AL_RD.forEach((s) => m.set(s.url, { src: s.src, url: s.url }));
    AL_VOICES.forEach((s) => m.set(s.url, { src: s.src, url: s.url }));
    AL_CONSTRAINTS.forEach((s) => m.set(s.url, { src: s.src, url: s.url }));
    return [...m.values()];
  }, []);
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="mb-2 text-sm font-semibold text-white">边界与说明</h3>
        <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-slate-300">
          {AL_BOUNDARY.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </Card>
      <Card>
        <h3 className="mb-2 text-sm font-semibold text-white">来源（{srcs.length}）</h3>
        <ul className="space-y-1 text-[12.5px]">
          {srcs.map((s) => (
            <li key={s.url} className="flex flex-wrap gap-2">
              <span className="text-slate-400">{s.src}</span>
              <a href={s.url} target="_blank" rel="noreferrer" className="break-all text-sky-400 underline">
                {s.url}
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export default function AntiLanding() {
  const { query } = useRoute();
  const init = (query.get("tab") as TabKey) || "overview";
  const [tab, setTabState] = useState<TabKey>(TABS.some((t) => t.k === init) ? init : "overview");
  const [focus, setFocus] = useState<string | undefined>(query.get("sys") ?? undefined);

  const setTab = (t: TabKey) => {
    setTabState(t);
    replaceQuery("/antilanding", { tab: t === "overview" ? undefined : t });
    window.scrollTo({ top: 0 });
  };
  const openSys = (id: string) => {
    setFocus(id);
    setTabState("weapons");
    replaceQuery("/antilanding", { tab: "weapons", sys: id });
    setTimeout(() => document.getElementById("sys-" + id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  return (
    <div>
      <PageHeader
        title="抗登陆杀伤链专题：运输 · 抢滩 · 滩头 · 后勤"
        sub={`从中国政府视角整理台方哪些武器与战术可能在登陆各阶段造成重大损耗，并标注扩编增购计划与在研项目。数据核对至 ${AL_AS_OF} · 公开信息 · 不含坐标与作战细节。`}
        right={
          <div className="flex flex-wrap gap-2">
            <Chip color="#ef4444">★ {KEY_COUNT} 项重点标注</Chip>
            <Chip color="#a78bfa">{RD_COUNT} 项研发 / 试验中</Chip>
            <Link to="/avideo" className="rounded-full border border-sky-500/60 bg-sky-500/10 px-2 py-0.5 text-[11px] text-sky-300 hover:bg-sky-500/20">▶ 抗登陆视频库（第十一批）</Link>
          </div>
        }
      />
      <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.k}
            role="tab"
            aria-selected={tab === t.k}
            onClick={() => setTab(t.k)}
            className={cn("shrink-0 rounded-lg border px-3 py-1.5 text-sm transition", tab === t.k ? "border-sky-500 bg-sky-500/15 text-white" : "border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200")}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview go={setTab} />}
      {tab === "phases" && <PhasesTab openSys={openSys} />}
      {tab === "weapons" && <WeaponsTab key={focus ?? ""} focus={focus} />}
      {tab === "tactics" && <TacticsTab />}
      {tab === "matrix" && <MatrixTab openSys={openSys} />}
      {tab === "plans" && <PlansTab />}
      {tab === "rd" && <RdTab />}
      {tab === "voice" && <VoiceTab />}
      {tab === "limits" && <LimitsTab />}
      {tab === "sources" && <SourcesTab />}
    </div>
  );
}
