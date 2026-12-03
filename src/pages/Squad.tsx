import { BUY_ROWS, EVIDENCE, LEVEL_ROWS, PLA_SQUAD, SQUAD_AS_OF, SQUAD_VIEW, TEAM_TYPES, WEIGHTS } from "../data/squad";
import { byId } from "../data/ranges";
import { RangeLocal, RangeMini } from "../components/RangeViz";
import { Card, Chip, ConfBadge, Photo, SectionTitle, Source } from "../components/ui";
import { Link } from "../lib/router";

const NOTE: Record<string, string> = {
  "b9-javelin-team": "印度陆军士兵发射标枪的照片，仅作类型参考",
  "b9-stinger-team": "FIM-92 刺针发射试验，仅作类型参考",
  "b9-fpv": "乌克兰志愿者交付 FPV 无人机，仅作类型参考，非台军装备",
  "b9-quadcopter": "美军联合演训中验证小型无人机，仅作类型参考",
  "b9-counterdrone": "俄军「机动反无人机组」机枪手，仅作类型参考",
};

const P_LABEL = ["2016–2021", "2022–2024", "2025–2026"];
const P_COLOR = ["#64748b", "#38bdf8", "#f59e0b"];

function WeightChart() {
  return (
    <Card>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold text-white">小编队与单兵武器的「权重指数」变化（编者判断，0–10）</h3>
        <div className="flex gap-3 text-[11px] text-slate-400">
          {P_LABEL.map((l, i) => (
            <span key={l} className="flex items-center gap-1">
              <span className="h-2 w-3 rounded-sm" style={{ background: P_COLOR[i] }} />
              {l}
            </span>
          ))}
        </div>
      </div>
      <p className="mb-3 text-[12px] leading-snug text-amber-200/80">说明：这是对「在台方公开的编制、采购与训练中，这类武器对小分队战斗力的相对重要性」的判断性示意，不是官方统计；用于看变化方向，不用于比较绝对值。</p>
      <div className="space-y-3">
        {WEIGHTS.map((w) => (
          <div key={w.cat}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
              <span className="text-slate-200">{w.cat}</span>
              <span className="font-mono text-xs text-slate-400">
                {w.p1} → {w.p2} → <strong className="text-amber-300">{w.p3}</strong>
              </span>
            </div>
            {[w.p1, w.p2, w.p3].map((v, i) => (
              <div key={i} className="mb-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full" style={{ width: v * 10 + "%", background: P_COLOR[i] }} />
              </div>
            ))}
            <p className="mt-1 text-[11.5px] leading-snug text-slate-500">{w.why}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function Squad() {
  const squadRange = ["fpv-front", "stinger", "javelin", "tow2b", "switchblade300"].map((id) => byId(id)!).filter(Boolean);
  return (
    <div className="space-y-2">
      <p className="text-[13px] leading-relaxed text-slate-400">
        俄乌冲突之后，单兵与小编队（2–12 人）武器在战争中的权重明显上升：标枪、刺针、FPV 与巡飞弹、手持反无人机，使一个小组就能影响一辆车、一架飞机甚至一个据点的存亡。本页整理台方 2022 年后在单兵、班、排、连、营各层级的变化与扩编，并对照解放军与中国政府的表述。数据核对至 {SQUAD_AS_OF}。
      </p>

      <div className="grid gap-3 lg:grid-cols-3">
        {SQUAD_VIEW.map((v) => (
          <Card key={v.t}>
            <h3 className="mb-1.5 font-semibold text-white">{v.t}</h3>
            <p className="text-[13px] leading-relaxed text-slate-300">{v.b}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>权重指数：谁变重要了</SectionTitle>
      <WeightChart />

      <SectionTitle>台方各层级的变化（2016–2021 → 2022–2026 → 规划）</SectionTitle>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[900px] text-left text-[13px]">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2">层级</th>
              <th className="px-3 py-2">此前</th>
              <th className="px-3 py-2">2022 年后已发生</th>
              <th className="px-3 py-2">规划 / 拟议</th>
              <th className="px-3 py-2">来源</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 align-top">
            {LEVEL_ROWS.map((r) => (
              <tr key={r.level}>
                <td className="whitespace-nowrap px-3 py-2 font-medium text-white">{r.level}</td>
                <td className="px-3 py-2 text-slate-400">{r.before}</td>
                <td className="px-3 py-2 text-slate-100">{r.after}</td>
                <td className="px-3 py-2 text-emerald-300/90">{r.plan}</td>
                <td className="px-3 py-2">
                  <ConfBadge c={r.conf} />
                  <div className="mt-1 text-[11px] text-slate-500">{r.src}</div>
                  <Source url={r.url} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>小编队类型：台方与解放军对照</SectionTitle>
      <p className="mb-2 text-[12px] text-slate-500">人数为类型参考，不是编制表。只写组织、装备与用途，不写战术动作。</p>
      <div className="grid gap-3 md:grid-cols-2">
        {TEAM_TYPES.map((t) => {
          const rw = t.rangeId ? byId(t.rangeId) : undefined;
          return (
            <Card key={t.name} className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[15px] font-semibold text-white">{t.name}</h3>
                <Chip>{t.size}</Chip>
              </div>
              <p className="text-[13px] text-slate-300">
                <span className="text-slate-500">装备：</span>
                {t.gear}
              </p>
              <p className="text-[13px] text-slate-300">
                <span className="text-slate-500">用途：</span>
                {t.role}
              </p>
              <div className="grid gap-2 text-[12.5px] sm:grid-cols-2">
                <div className="rounded-lg border border-sky-500/30 bg-sky-500/5 p-2">
                  <div className="mb-0.5 text-[11px] text-sky-300">台方</div>
                  <p className="leading-snug text-slate-200">{t.tw}</p>
                </div>
                <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-2">
                  <div className="mb-0.5 text-[11px] text-red-300">解放军</div>
                  <p className="leading-snug text-slate-200">{t.pla}</p>
                </div>
              </div>
              {t.img && <Photo k={t.img} alt={t.name} note={NOTE[t.img]} ratio="aspect-[16/7]" />}
              {rw && <RangeMini items={[rw]} />}
            </Card>
          );
        })}
      </div>

      <SectionTitle>采购与列装：小分队武器的数量与进度（台方）</SectionTitle>
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[820px] text-left text-[13px]">
          <thead className="bg-slate-900 text-xs text-slate-400">
            <tr>
              <th className="px-3 py-2">品项</th>
              <th className="px-3 py-2">数量 / 金额</th>
              <th className="px-3 py-2">状态</th>
              <th className="px-3 py-2">可信度与来源</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 align-top">
            {BUY_ROWS.map((b) => (
              <tr key={b.item}>
                <td className="px-3 py-2 font-medium text-white">
                  {b.item}
                  {b.rangeId && (
                    <Link to={`/range?w=${b.rangeId}`} className="ml-2 text-[11px] font-normal text-sky-400 underline">
                      射程
                    </Link>
                  )}
                </td>
                <td className="px-3 py-2 text-slate-300">{b.qty}</td>
                <td className="px-3 py-2 text-slate-300">{b.status}</td>
                <td className="px-3 py-2">
                  <ConfBadge c={b.conf} />
                  <div className="mt-1 text-[11px] text-slate-500">{b.src}</div>
                  <Source url={b.url} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>射程尺度：单兵与班组武器（近距离同心圈）</SectionTitle>
      <RangeLocal items={squadRange} />
      <p className="mt-2 text-[12px] text-slate-500">
        这些武器的射程在几百米到十余公里之间，对比台湾海峡最窄约 130 km，可以看出它们解决的是「最后一段」的问题。更多远程武器见 <Link to="/range" className="text-sky-400 underline">射程可视化</Link>。
      </p>

      <SectionTitle>为什么说它们能影响战争走向：公开例证</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {EVIDENCE.map((e) => (
          <Card key={e.title}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[14px] font-semibold text-white">{e.title}</h3>
              <ConfBadge c={e.conf} />
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{e.fact}</p>
            <div className="mt-1 text-xs text-slate-500">
              {e.src} <Source url={e.url} />
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>解放军对应的变化</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {PLA_SQUAD.map((p) => (
          <Card key={p.topic}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[14px] font-semibold text-white">{p.topic}</h3>
              <ConfBadge c={p.conf} />
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{p.fact}</p>
            <div className="mt-1 text-xs text-slate-500">
              {p.src} {p.url && <Source url={p.url} />}
            </div>
          </Card>
        ))}
      </div>
      <p className="pt-2 text-xs text-slate-500">
        相关：<Link to="/reform" className="text-sky-400 underline">台军 2022 年后改革</Link> · <Link to="/drone" className="text-sky-400 underline">无人系统</Link> · <Link to="/arms?tab=voice" className="text-sky-400 underline">中国政府表态</Link>
      </p>
    </div>
  );
}
