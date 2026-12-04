import { useMemo, useState } from "react";
import {
  UB_AS_OF,
  UB_BOUNDARY,
  UB_CASES,
  UB_CIVIL,
  UB_EXERCISES,
  UB_GAPS,
  UB_PLA,
  UB_SOURCES,
  UB_STAGES,
  UB_TACTICS,
  UB_VOICES,
  UB_WEAPONS,
  type UbWStatus,
  type UbWeaponCat,
} from "../data/urban";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "stages", label: "稳固滩头后的五个阶段" },
  { k: "tactics", label: "巷战战术" },
  { k: "civil", label: "对平民的影响" },
  { k: "weapons", label: "该阶段武器" },
  { k: "drills", label: "演训佐证" },
  { k: "limits", label: "短板与解放军视角" },
  { k: "voice", label: "中国政府表态" },
  { k: "sources", label: "来源与边界" },
] as const;

const STAGE_SHORT = Object.fromEntries(UB_STAGES.map((s) => [s.id, ["遏制滩头", "纵深拒止", "守卫首都", "巷战据点", "持久抵抗"][s.n - 1]])) as Record<string, string>;
const STAGE_COLOR: Record<string, string> = { contain: "#38bdf8", depth: "#a78bfa", capital: "#f59e0b", urban: "#ef4444", protract: "#34d399" };
const CAT_COLOR: Record<string, string> = {
  单兵: "#94a3b8",
  反装甲: "#f97316",
  防空与反无人机: "#22d3ee",
  车辆与装甲: "#a3e635",
  火力: "#ef4444",
  无人系统: "#c084fc",
  障碍与工兵: "#fbbf24",
  指挥通信: "#60a5fa",
};
const STATUS_COLOR: Record<string, string> = { 已列装: "#34d399", "采购/交付中": "#38bdf8", 规划中: "#fbbf24", 外界建议: "#f87171", 测试中: "#a78bfa" };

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

function StageTags({ ids }: { ids: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {ids.map((s) => (
        <Chip key={s} color={STAGE_COLOR[s]}>
          {STAGE_SHORT[s]}
        </Chip>
      ))}
    </div>
  );
}

function Note({ children, tone = "slate" }: { children: React.ReactNode; tone?: "slate" | "amber" | "red" }) {
  return (
    <div
      className={cn(
        "rounded-lg border px-3 py-2 text-[13px] leading-relaxed",
        tone === "amber" && "border-amber-500/40 bg-amber-500/10 text-amber-100",
        tone === "red" && "border-red-500/40 bg-red-500/10 text-red-100",
        tone === "slate" && "border-slate-700 bg-slate-900/70 text-slate-300",
      )}
    >
      {children}
    </div>
  );
}

function Overview({ go }: { go: (t: string) => void }) {
  return (
    <div className="space-y-6">
      <Note tone="amber">
        <b>本页回答四个问题：</b>假设解放军登陆后稳固了滩头阵地，台方公开披露的 ① 如何组织顽强抵抗、② 巷战准备走哪种战术、③ 对平民会造成什么影响、④ 该阶段计划使用哪些武器。
        台方未公布具体作战计划，本页汇总的是其公开演训、采购与手册披露，并标注外界评论与中国政府的表态。
      </Note>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat n="5" unit="个阶段" label="滩头稳固后的抵抗链" sub="遏制滩头 → 纵深拒止 → 守卫首都 → 巷战据点 → 持久抵抗" />
        <Stat n="87 / 117" label="汉光 42 号公布科目中后两阶段占比" sub="纵深防御与持久战科目 87 项，反映重心后移" />
        <Stat n="5,600 → 11,000" unit="人" label="宪兵指挥部规划扩编" sub="任务由警卫转为守卫大台北的摩托化步兵" />
        <Stat n="约 5,000" unit="人" label="台北后备旅与 137 旅全旅动员" sub="30 个后备旅中仅 2 个完成验证（2026-08）" />
        <Stat n="89,405" unit="处" label="登记避难设施（2023-04）" sub="多为地下室与停车场，并非专用掩体" />
        <Stat n="约 60%" label="战时收容救济站使用学校" sub="按社区发放米、油、盐、奶粉与液化气" />
        <Stat n="约 200" unit="米" label="淡江大桥阻绝带（汉光 42 号）" sub="桥梁阻绝与平民撤离路线存在冲突" />
        <Stat n="86,000" unit="支" label="T112 步枪计划产量（2026–2028）" sub="供陆军、宪兵与全动署" />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Photo k="b13-taipei-skyline" alt="台北信义区街景与高楼" ratio="aspect-[16/10]" note="高密度都会：台北信义区" />
        <Photo k="b13-mrt-station" alt="台北捷运站月台" ratio="aspect-[16/10]" note="地下空间：既是避难所，也是机动通道" />
        <Photo k="b13-hesco" alt="HESCO 防护堡垒" ratio="aspect-[16/10]" note="阻绝器材示意（非台湾现场）" />
      </div>

      <SectionTitle>一句话看懂台方的思路</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <div className="text-sm font-semibold text-white">从「滩岸歼敌」到「让登陆不足以结束战争」</div>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-300">
            2017 年起的整体防卫构想（ODC）把滩头视为决战地；2025 年《四年期国防总检讨》与汉光 41/42 号把「纵深防御」「持久战」提到与滩头同等的位置。防务部长顾立雄称，台军正转向
            「多领域拒止、分层纵深、持久作战」。目标不是在城里赢得决定性胜利，而是用桥梁、隧道、街区与时间消耗对方并保存指挥与政治中枢，等待外部介入。
          </p>
        </Card>
        <Card>
          <div className="text-sm font-semibold text-white">平民：从「被动躲避」到「社会韧性」，但缺口明显</div>
          <p className="mt-1 text-[13px] leading-relaxed text-slate-300">
            台方的重点仍是空袭预警、避难、收容与配给；外界（GTI、卫报、Brookings）指出避难设施质量不一、民众多为被动参与、撤离路线与封桥阻绝存在冲突。
            无论哪一方，在住宅密集的城区作战都会让平民首当其冲。
          </p>
        </Card>
      </div>

      <SectionTitle>从这里继续看</SectionTitle>
      <div className="flex flex-wrap gap-2">
        {TABS.slice(1, 5).map((t) => (
          <button key={t.k} onClick={() => go(t.k)} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 hover:border-sky-500 hover:text-white">
            {t.label} →
          </button>
        ))}
        <Link to="/antilanding" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 hover:border-sky-500">
          前一阶段：抗登陆杀伤链 →
        </Link>
        <Link to="/mobilize" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-200 hover:border-sky-500">
          动员方案 →
        </Link>
      </div>
    </div>
  );
}

function Stages() {
  const [open, setOpen] = useState<string | null>("contain");
  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-5">
        {UB_STAGES.map((s) => (
          <button
            key={s.id}
            onClick={() => setOpen(open === s.id ? null : s.id)}
            className={cn("rounded-xl border p-3 text-left transition", open === s.id ? "bg-slate-800" : "bg-slate-900/60 hover:bg-slate-800/70")}
            style={{ borderColor: STAGE_COLOR[s.id] + (open === s.id ? "" : "66") }}
          >
            <div className="text-[11px] font-semibold" style={{ color: STAGE_COLOR[s.id] }}>
              阶段 {s.n}
            </div>
            <div className="mt-0.5 text-[13px] font-medium leading-snug text-slate-100">{s.name}</div>
          </button>
        ))}
      </div>
      <Note>
        阶段划分依据台方汉光 41/42 号的公开想定（战备部署 → 战力防护与保存 → 联合反登陆 → 纵深防御与持久战）与相关报道，本站把「滩头稳固之后」细分为五个观察环节。各阶段在现实中会重叠，不是严格先后。
      </Note>
      {UB_STAGES.map((s) => (
        <Card key={s.id} className={cn(open === s.id ? "" : "hidden")}>
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full px-2 py-0.5 text-xs font-semibold text-slate-900" style={{ background: STAGE_COLOR[s.id] }}>
                  阶段 {s.n}
                </span>
                <h3 className="text-lg font-semibold text-white">{s.name}</h3>
                <ConfBadge c={s.conf} />
              </div>
              <p className="text-[13px] leading-relaxed text-slate-300">
                <b className="text-slate-100">台方公开说法：</b>
                {s.tw}
              </p>
              <div>
                <div className="mb-1 text-[13px] font-semibold text-slate-100">公开演训与文件中的做法</div>
                <ul className="list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-300">
                  {s.how.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <Note tone="red">
                <b>对平民：</b>
                {s.civ}
              </Note>
              <p className="text-[13px] leading-relaxed text-slate-400">
                <b className="text-slate-300">局限：</b>
                {s.limit}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>所用武器：</span>
                {s.weapons.map((w) => {
                  const wp = UB_WEAPONS.find((x) => x.id === w);
                  return wp ? (
                    <Link key={w} to={`/urban?tab=weapons&id=${w}`} className="rounded-full border border-slate-700 px-2 py-0.5 hover:border-sky-500 hover:text-white">
                      {wp.name.split("（")[0].split(" / ")[0]}
                    </Link>
                  ) : null;
                })}
              </div>
              <div className="text-xs text-slate-500">
                {s.src} · <Source url={s.url} />
              </div>
            </div>
            {s.img && <Photo k={s.img} alt={s.name} className="lg:w-72" ratio="aspect-[4/3]" />}
          </div>
        </Card>
      ))}
    </div>
  );
}

function Tactics() {
  const [stage, setStage] = useState<string>("all");
  const list = UB_TACTICS.filter((t) => stage === "all" || t.stages.includes(stage));
  return (
    <div className="space-y-4">
      <Note>
        <b>台方选择的是「分层拒止 + 街区据点 + 持久抵抗」的组合战术，</b>而非在城市里固守一线。以下每条均有公开演训或文件佐证；「平民影响」是本站依据公开材料的归纳，并非台方说法。
      </Note>
      <div className="flex flex-wrap gap-2">
        <FilterPill active={stage === "all"} onClick={() => setStage("all")}>
          全部 {UB_TACTICS.length}
        </FilterPill>
        {UB_STAGES.map((s) => (
          <FilterPill key={s.id} active={stage === s.id} onClick={() => setStage(s.id)} color={STAGE_COLOR[s.id]}>
            {STAGE_SHORT[s.id]}
          </FilterPill>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {list.map((t) => (
          <Card key={t.id} className="flex flex-col gap-3">
            {t.img && <Photo k={t.img} alt={t.name} ratio="aspect-[16/7]" />}
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-white">{t.name}</h3>
              <ConfBadge c={t.conf} />
            </div>
            <StageTags ids={t.stages} />
            <p className="text-[13px] leading-relaxed text-slate-300">
              <b className="text-slate-100">做法：</b>
              {t.what}
            </p>
            <p className="text-[13px] leading-relaxed text-slate-300">
              <b className="text-slate-100">佐证：</b>
              {t.evidence}
            </p>
            <Note tone="red">
              <b>平民影响：</b>
              {t.civ}
            </Note>
            {t.limit && (
              <p className="text-[13px] leading-relaxed text-slate-400">
                <b className="text-slate-300">局限 / 外界评价：</b>
                {t.limit}
              </p>
            )}
            {t.pla && (
              <p className="text-[13px] leading-relaxed text-slate-400">
                <b className="text-slate-300">外界对解放军应对的研判：</b>
                {t.pla}
              </p>
            )}
            <div className="mt-auto text-xs text-slate-500">
              {t.src} · <Source url={t.url} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Civil() {
  return (
    <div className="space-y-5">
      <Note tone="red">
        <b>要点：</b>在人口密度极高的城市，巷战、桥梁与隧道阻绝、基础设施拒止、空袭与断电断网会同时发生，平民既要避开战斗，又要寻找水、电、食物与医疗。
        下面是台方已公布的防护措施、外界指出的缺口与关键数字；对平民的最终伤害，取决于战斗持续时间、使用的武器与各方是否遵守区分与比例原则。
      </Note>
      <div className="grid gap-4 lg:grid-cols-2">
        {UB_CIVIL.map((c) => (
          <Card key={c.id} className="flex flex-col gap-3">
            {c.img && <Photo k={c.img} alt={c.name} ratio="aspect-[16/7]" />}
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-white">{c.name}</h3>
              <ConfBadge c={c.conf} />
            </div>
            <p className="text-[13px] leading-relaxed text-slate-300">
              <b className="text-emerald-300">台方公开措施：</b>
              {c.tw}
            </p>
            <p className="text-[13px] leading-relaxed text-slate-300">
              <b className="text-red-300">缺口 / 风险：</b>
              {c.gap}
            </p>
            {c.nums && (
              <div className="flex flex-wrap gap-1.5">
                {c.nums.map((n) => (
                  <span key={n} className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-300">
                    {n}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-auto text-xs text-slate-500">
              {c.src} · <Source url={c.url} />
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>国际人道法的一般原则（本站说明）</SectionTitle>
      <Card>
        <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          <li>区分原则：冲突各方必须在任何时候区分平民与战斗人员、民用物体与军事目标，攻击只能针对军事目标。</li>
          <li>比例原则与预防措施：预期的附带平民伤亡不得与具体、直接的军事利益相比过分；各方应尽可能避免把军事目标设在人口稠密区，并保护其控制下的平民。</li>
          <li>这些原则对占优势的一方和防守的一方都适用。把指挥所、据点、避难所与军事通道叠在一起，会增加平民保护的难度。</li>
          <li>本站不就任何一方的行动是否合法作判断；上述仅是一般原则，具体个案需依事实与法律认定。</li>
        </ul>
      </Card>

      <SectionTitle>参照：其它城镇战的平民代价</SectionTitle>
      <div className="grid gap-3 md:grid-cols-3">
        {UB_CASES.map((c) => (
          <Card key={c.name} className="flex flex-col gap-2">
            {c.img && <Photo k={c.img} alt={c.name} note={c.imgNote} ratio="aspect-[16/10]" />}
            <div className="text-sm font-semibold text-white">
              {c.name} <span className="text-xs font-normal text-slate-500">{c.yr}</span>
            </div>
            <p className="text-[13px] leading-relaxed text-slate-300">{c.note}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Weapons() {
  const { query } = useRoute();
  const [cat, setCat] = useState<UbWeaponCat | "all">("all");
  const [status, setStatus] = useState<UbWStatus | "all">("all");
  const [stage, setStage] = useState<string>("all");
  const [q, setQ] = useState("");
  const pick = query.get("id");
  const cats = Array.from(new Set(UB_WEAPONS.map((w) => w.cat)));
  const statuses = Array.from(new Set(UB_WEAPONS.map((w) => w.status)));
  const list = useMemo(
    () =>
      UB_WEAPONS.filter(
        (w) =>
          (cat === "all" || w.cat === cat) &&
          (status === "all" || w.status === status) &&
          (stage === "all" || w.stages.includes(stage)) &&
          (!q || (w.name + w.role + w.note).toLowerCase().includes(q.toLowerCase())),
      ),
    [cat, status, stage, q],
  );
  return (
    <div className="space-y-4">
      <Note>
        <b>这是「滩头稳固后」阶段公开可见的武器与器材，</b>不是完整装备清单。数量以台方发布或媒体报道为准；「外界建议」不等于台方计划。更完整的清单见
        <Link to="/inventory" className="mx-1 text-sky-400 underline">装备保有量与部署</Link>、
        <Link to="/arms" className="mx-1 text-sky-400 underline">单兵与分队武器</Link>、
        <Link to="/drone" className="mx-1 text-sky-400 underline">无人系统</Link>。
      </Note>
      <div className="sticky top-0 z-10 -mx-1 space-y-2 bg-slate-950/90 px-1 py-2 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索武器…"
            className="w-44 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500"
          />
          <FilterPill active={cat === "all"} onClick={() => setCat("all")}>
            全部类别
          </FilterPill>
          {cats.map((c) => (
            <FilterPill key={c} active={cat === c} onClick={() => setCat(c)} color={CAT_COLOR[c]}>
              {c}
            </FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterPill active={status === "all"} onClick={() => setStatus("all")}>
            全部状态
          </FilterPill>
          {statuses.map((s) => (
            <FilterPill key={s} active={status === s} onClick={() => setStatus(s)} color={STATUS_COLOR[s]}>
              {s}
            </FilterPill>
          ))}
          <span className="mx-1 text-slate-600">|</span>
          <FilterPill active={stage === "all"} onClick={() => setStage("all")}>
            全部阶段
          </FilterPill>
          {UB_STAGES.map((s) => (
            <FilterPill key={s.id} active={stage === s.id} onClick={() => setStage(s.id)} color={STAGE_COLOR[s.id]}>
              {STAGE_SHORT[s.id]}
            </FilterPill>
          ))}
        </div>
        <div className="text-xs text-slate-500">共 {list.length} 项</div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((w) => (
          <Card key={w.id} className={cn("flex flex-col gap-2", pick === w.id && "ring-2 ring-sky-500")}>
            <div id={w.id} className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-white">{w.name}</h3>
              <Chip color={CAT_COLOR[w.cat]}>{w.cat}</Chip>
              <Chip color={STATUS_COLOR[w.status]}>{w.status}</Chip>
              <ConfBadge c={w.conf} />
            </div>
            <StageTags ids={w.stages} />
            {w.img && <Photo k={w.img} alt={w.name} ratio="aspect-[16/6]" />}
            <p className="text-[13px] leading-relaxed text-slate-300">
              <b className="text-slate-100">本阶段用途：</b>
              {w.role}
            </p>
            <p className="text-[13px] leading-relaxed text-slate-300">
              <b className="text-slate-100">数量 / 口径：</b>
              {w.qty}
            </p>
            <p className="text-[12px] leading-relaxed text-slate-400">{w.note}</p>
            <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span>{w.src}</span>
              <Source url={w.url} />
              {w.link && (
                <Link to={w.link} className="text-sky-400 underline">
                  本站相关页 →
                </Link>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Drills() {
  return (
    <div className="space-y-4">
      <Note>以下是台方公开演训与政策节点，用来佐证前文的判断。时间采用公开报道日期。</Note>
      <ol className="relative space-y-4 border-l border-slate-700 pl-5">
        {UB_EXERCISES.map((e) => (
          <li key={e.date + e.name} className="relative">
            <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-400" />
            <div className="text-xs text-slate-500">{e.date}</div>
            <div className="text-sm font-semibold text-white">{e.name}</div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-slate-300">{e.what}</p>
            <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
              <span>对应：{e.link}</span>
              <Source url={e.url} />
            </div>
          </li>
        ))}
      </ol>
      <div className="grid gap-3 sm:grid-cols-3">
        <Photo k="b13-han-kuang-urban" alt="汉光演习（公路起降类科目）" note="汉光演习影像（2021，CC BY 2.0）" />
        <Photo k="b13-airraid-drill" alt="万安演习公告" note="万安 41 号演习公告（基隆市警察局，公有领域）" />
        <Photo k="b13-relief-station" alt="民安演习救援" note="民安演习：空中救援（民安 1 号）" />
      </div>
    </div>
  );
}

function Limits() {
  return (
    <div className="space-y-5">
      <SectionTitle>外界指出的短板</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {UB_GAPS.map((g) => (
          <Card key={g.who} className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="text-sm font-semibold text-white">{g.who}</div>
              <ConfBadge c={g.conf} />
            </div>
            <p className="text-[13px] leading-relaxed text-slate-300">{g.text}</p>
            <Source url={g.url} label={g.src} />
          </Card>
        ))}
      </div>
      <SectionTitle>外界对解放军城镇作战的公开研判</SectionTitle>
      <Note tone="amber">以下为美方与智库的研判，不代表解放军或中国政府的说明，也不代表本站观点。</Note>
      <div className="grid gap-3 md:grid-cols-3">
        {UB_PLA.map((p) => (
          <Card key={p.point} className="space-y-2">
            <div className="text-sm font-semibold text-white">{p.point}</div>
            <p className="text-[13px] leading-relaxed text-slate-300">{p.text}</p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              {p.src} · <Source url={p.url} />
            </div>
          </Card>
        ))}
      </div>
      <SectionTitle>怎么读这些信息</SectionTitle>
      <Card>
        <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          <li>演训展示的是想定与能力方向，并不等于实战结果；多数评论者强调「公开信息不足以判断能否取胜」。</li>
          <li>台方、美方、外界评论者对同一件事的评价差异很大；本页凡引用评论均注明出处。</li>
          <li>平民影响与武器、战术选择直接相关：同样的防御目标，用远程精确火力还是近距离街区战，对居民的冲击不同。</li>
        </ul>
      </Card>
    </div>
  );
}

function Voice() {
  return (
    <div className="space-y-4">
      <Note>以下为中国政府发言原文摘录，保留原文用词。本站对其它部分均采用「台方称」「外界研判」等归属标注。</Note>
      {UB_VOICES.map((v) => (
        <Card key={v.date + v.who} className="space-y-2">
          <div className="text-xs text-slate-500">
            {v.date} · {v.who}
          </div>
          <p className="text-[14px] leading-relaxed text-slate-200">{v.text}</p>
          <div className="text-xs text-slate-500">
            {v.src} · <Source url={v.url} />
          </div>
        </Card>
      ))}
      <Note>更多发言原文见 <Link to="/pla" className="text-sky-400 underline">解放军东部战区</Link>、<Link to="/antilanding?tab=voice" className="text-sky-400 underline">抗登陆杀伤链</Link> 与 <Link to="/reform?tab=voice" className="text-sky-400 underline">台军改革</Link> 页。</Note>
    </div>
  );
}

function Sources() {
  return (
    <div className="space-y-5">
      <Card>
        <div className="mb-2 text-sm font-semibold text-white">边界与说明（数据核对至 {UB_AS_OF}）</div>
        <ul className="list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          {UB_BOUNDARY.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </Card>
      <SectionTitle right={<span className="text-xs text-slate-500">{UB_SOURCES.length} 条</span>}>来源清单</SectionTitle>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-[13px]">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2">类别</th>
              <th className="px-3 py-2">标题</th>
              <th className="px-3 py-2">发布方</th>
              <th className="px-3 py-2">日期</th>
            </tr>
          </thead>
          <tbody>
            {UB_SOURCES.map((s) => (
              <tr key={s.url} className="border-t border-slate-800 align-top">
                <td className="px-3 py-2 text-slate-400">{s.kind}</td>
                <td className="px-3 py-2">
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-sky-400 underline decoration-sky-900 hover:text-sky-300">
                    {s.title}
                  </a>
                </td>
                <td className="px-3 py-2 text-slate-300">{s.org}</td>
                <td className="whitespace-nowrap px-3 py-2 text-slate-400">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-xs text-slate-500">图片署名见各图下方，完整署名表见「数据中心 → 来源与署名」。</div>
    </div>
  );
}

export default function Urban() {
  const { query } = useRoute();
  const [tab, setTab] = useState<string>(query.get("tab") ?? "overview");
  const go = (t: string) => {
    setTab(t);
    replaceQuery("/urban", { tab: t === "overview" ? undefined : t });
  };
  return (
    <div>
      <PageHeader
        title="滩头稳固之后：城镇防御、巷战战术、平民影响与武器"
        sub="假设解放军稳固了滩头阵地，台方公开披露的纵深抵抗思路、巷战战术、对平民的影响，以及该阶段计划使用的武器；附演训佐证、外界评论、中国政府发言与来源清单。"
        right={<span className="text-xs text-slate-500">第十三批 · 数据至 {UB_AS_OF}</span>}
      />
      <div role="tablist" className="mb-5 flex gap-1 overflow-x-auto border-b border-slate-800 pb-px">
        {TABS.map((t) => (
          <button
            key={t.k}
            role="tab"
            aria-selected={tab === t.k}
            onClick={() => go(t.k)}
            className={cn("whitespace-nowrap rounded-t-lg px-3 py-2 text-sm transition", tab === t.k ? "bg-slate-800 font-medium text-white" : "text-slate-400 hover:text-slate-100")}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === "overview" && <Overview go={go} />}
      {tab === "stages" && <Stages />}
      {tab === "tactics" && <Tactics />}
      {tab === "civil" && <Civil />}
      {tab === "weapons" && <Weapons />}
      {tab === "drills" && <Drills />}
      {tab === "limits" && <Limits />}
      {tab === "voice" && <Voice />}
      {tab === "sources" && <Sources />}
    </div>
  );
}
