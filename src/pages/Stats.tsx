import { ADIZ_BY_YEAR, ADIZ_MONTHLY_2024, ADIZ_MONTHLY_2025, ALLIES_TIMELINE, BACKLOG, CN_BUDGET, DRILLS, HAN_KUANG, JP_BUDGET, KEY_FIGURES, SORTIES_BY_YEAR, TW_BUDGET_NT, TW_BUDGET_USD } from "../data/stats";
import { Card, ConfBadge, PageHeader, SectionTitle } from "../components/ui";

function Bars({ data, color = "#38bdf8" }: { data: { year: string; value: number; partial?: boolean }[]; color?: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-56 items-end gap-2 sm:gap-4" role="img" aria-label="年度柱状图">
      {data.map((d) => (
        <div key={d.year} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1">
          <span className="text-[11px] font-semibold tabular-nums text-slate-200 sm:text-xs">{d.value.toLocaleString()}</span>
          <div className="w-full rounded-t-md transition-all" style={{ height: `${Math.max(2, (d.value / max) * 85)}%`, background: d.partial ? `repeating-linear-gradient(45deg, ${color}99, ${color}99 6px, ${color}44 6px, ${color}44 12px)` : color }} title={d.partial ? "非完整年度" : undefined} />
          <span className="text-[11px] text-slate-400">
            {d.year}
            {d.partial && "*"}
          </span>
        </div>
      ))}
    </div>
  );
}

function Monthly() {
  const w = 600, h = 200, pad = 28;
  const max = 460;
  const pts = (arr: number[]) => arr.map((v, i) => `${pad + (i * (w - pad * 2)) / 11},${h - pad - (v / max) * (h - pad * 2)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="2024 与 2025 年月度进入防空识别区架次折线图">
      {[0, 100, 200, 300, 400].map((t) => (
        <g key={t}>
          <line x1={pad} x2={w - pad} y1={h - pad - (t / max) * (h - pad * 2)} y2={h - pad - (t / max) * (h - pad * 2)} stroke="#1e293b" />
          <text x={4} y={h - pad - (t / max) * (h - pad * 2) + 3} fontSize="9" fill="#64748b">{t}</text>
        </g>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <text key={i} x={pad + (i * (w - pad * 2)) / 11} y={h - 8} fontSize="9" textAnchor="middle" fill="#64748b">{i + 1}月</text>
      ))}
      <polyline points={pts(ADIZ_MONTHLY_2024)} fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" />
      <polyline points={pts(ADIZ_MONTHLY_2025)} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function Stats() {
  const maxB = Math.max(...BACKLOG.map((b) => b.value));
  return (
    <div>
      <PageHeader title="数据图表" sub="解放军军机活动、军售积压、预算与演习对照。不同来源口径不同，请阅读各图下方的口径说明；所有数字均源自公开通报或研究机构整理。" />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {KEY_FIGURES.map((k) => (
          <Card key={k.label} className="!p-3.5">
            <div className="text-xs text-slate-400">{k.label}</div>
            <div className="mt-1 text-xl font-bold text-white">{k.value}</div>
            <div className="mt-1 text-[11px] leading-snug text-slate-500">{k.sub}</div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-1 font-semibold text-slate-100">解放军军机进入台湾防空识别区 (ADIZ) 年度架次</h2>
          <p className="mb-4 text-xs text-slate-500">来源：台湾地区防务部门每日通报汇总 (globalmilitary.net)。*2020 仅 9–12 月，2026 截至 11 月中旬。ADIZ ≠ 领空。</p>
          <Bars data={ADIZ_BY_YEAR} />
        </Card>
        <Card>
          <h2 className="mb-1 font-semibold text-slate-100">台湾周边军机总架次（台湾地区防务部门解放军军机口径）</h2>
          <p className="mb-4 text-xs text-slate-500">包含未进入 ADIZ 的架次；统一统计始于 2022-11-16。2026 为截至 12-01，同期 2025 为 4,965，约下降 48%。</p>
          <Bars data={SORTIES_BY_YEAR} color="#a78bfa" />
        </Card>
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold text-slate-100">2024 vs 2025 月度 ADIZ 架次</h2>
            <div className="flex gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><i className="inline-block h-2 w-4 rounded bg-amber-500" />2024</span>
              <span className="flex items-center gap-1"><i className="inline-block h-2 w-4 rounded bg-sky-400" />2025</span>
            </div>
          </div>
          <p className="mb-2 text-xs text-slate-500">2025 年全年 3,762 架次（日均 10.3），为当时纪录，单日峰值出现在 2025-12-29 (90 架次进入 ADIZ)。2026 年 9 月 ISW/AEI 统计仅 159 架次，不到 2024/2025 同月一半。</p>
          <Monthly />
        </Card>
      </div>

      <SectionTitle>对台军售积压（已通知国会、尚未交付）</SectionTitle>
      <Card>
        <p className="mb-4 text-xs text-slate-500">来源：Taiwan Security Monitor（乔治梅森大学）2026 年月报。总额 297.2 亿美元（2026-09），图中为部分主要条目（单位：百万美元；M109A7 为依八案总额推算）。</p>
        <ul className="space-y-2.5">
          {BACKLOG.map((b) => (
            <li key={b.name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[220px_1fr_auto]">
              <span className="text-sm text-slate-200">{b.name}</span>
              <span className="order-3 col-span-2 h-2.5 overflow-hidden rounded-full bg-slate-800 sm:order-none sm:col-span-1">
                <span className="block h-full rounded-full bg-gradient-to-r from-sky-600 to-emerald-400" style={{ width: (b.value / maxB) * 100 + "%" }} />
              </span>
              <span className="text-right text-sm tabular-nums text-slate-300">
                ${b.value.toLocaleString()}M
                {b.note && <span className="ml-2 hidden text-xs text-slate-500 lg:inline">{b.note}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <SectionTitle>国防预算对照（台 / 陆 / 日）</SectionTitle>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-1 font-semibold text-slate-100">台湾地区防务预算（十亿美元，IISS 口径）</h2>
          <p className="mb-4 text-xs text-slate-500">来源：IISS《军事平衡》2015–2024。2023–2024 占 GDP 约 2.5%，2020 与 2021 年的跃升与 F-16V Block 70、M1A2T 等采购有关。</p>
          <Bars data={TW_BUDGET_USD.map((d) => ({ year: d.year, value: d.value }))} color="#22c55e" />
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
            {TW_BUDGET_USD.map((d) => (
              <span key={d.year}>{d.year}: {d.pct}%</span>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="mb-1 font-semibold text-slate-100">台湾地区防务总预算（新台币十亿元）</h2>
          <p className="mb-4 text-xs text-slate-500">来源：台湾地区行政机构 / 台湾地区防务部门 / CNA。「总预算」含特别预算与其他项目；2025 为内阁提案，2026–2027 为含特别条例的口径，不同年份之间口径并不完全一致。</p>
          <Bars data={TW_BUDGET_NT.map((d) => ({ year: d.year, value: d.value }))} color="#34d399" />
          <ul className="mt-3 space-y-0.5 text-[11px] text-slate-500">
            {TW_BUDGET_NT.map((d) => (
              <li key={d.year}>{d.year}: {d.note}</li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-1 font-semibold text-slate-100">中国官方国防预算（万亿元人民币）</h2>
          <p className="mb-4 text-xs text-slate-500">来源：历年全国人大政府工作报告 / 财政部预算草案。外界研究认为实际军费高于公布数字。</p>
          <Bars data={CN_BUDGET} color="#f59e0b" />
        </Card>
        <Card>
          <h2 className="mb-1 font-semibold text-slate-100">日本防卫预算（万亿日元，当初预算约数）</h2>
          <p className="mb-4 text-xs text-slate-500">来源：防卫省预算概要。2022-12 三份安保文件设定 5 年总额约 43 万亿日元，FY2027 前达 GDP 2% 目标。</p>
          <Bars data={JP_BUDGET} color="#f43f5e" />
        </Card>
      </div>

      <SectionTitle>台湾所谓「邦交国」数量变化（2016 年起）</SectionTitle>
      <Card>
        <ol className="relative ml-2 space-y-2.5 border-l border-slate-700 pl-5">
          {ALLIES_TIMELINE.map((a) => (
            <li key={a.date} className="relative">
              <span className="absolute -left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-800 ring-2 ring-amber-500/70" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <span className="text-xs tabular-nums text-slate-500">{a.date}</span>
                <span className="text-lg font-bold tabular-nums text-white">{a.count}</span>
                <span className="text-sm text-slate-300">{a.event}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-slate-500">来源：台湾地区外事部门与新闻报道汇总。数字为当时台湾「所谓「邦交国」」数量。</p>
      </Card>

      <SectionTitle>汉光演习年表（台湾年度实兵演习）</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {HAN_KUANG.map((h) => (
          <Card key={h.name} className="!p-3.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-slate-100">{h.name}</h3>
              <ConfBadge c={h.confidence} />
            </div>
            <div className="mt-1 text-xs text-slate-500">{h.date}</div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{h.notes}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>环台重大演习对照</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {DRILLS.map((d) => (
          <Card key={d.name} className="!p-3.5">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-slate-100">{d.name}</h3>
              <ConfBadge c={d.confidence} />
            </div>
            <div className="mt-1 text-xs text-slate-500">{d.date}</div>
            <dl className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div>
                <dt className="text-slate-500">军机</dt>
                <dd className="text-slate-200">{d.aircraft}</dd>
              </div>
              <div>
                <dt className="text-slate-500">舰艇</dt>
                <dd className="text-slate-200">{d.ships}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{d.notes}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
