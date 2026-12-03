import { useState } from "react";
import { AID_DOCS, AID_MAINLAND_VIEW, AID_ROUTES } from "../data/aid";
import { Card, Chip, FilterPill, PageHeader, Photo, SectionTitle } from "../components/ui";
import { Link } from "../lib/router";

const KIND_COLOR: Record<string, string> = { 法律: "#a78bfa", 国会报告: "#60a5fa", 行政: "#f59e0b", 智库推演: "#34d399", 军方表态: "#f43f5e", 台方文件: "#22c55e" };
const MODE_COLOR: Record<string, string> = { 空运: "#38bdf8", 海运: "#3b82f6", 预置: "#a78bfa", "火力/无人": "#f43f5e" };

export default function Aid() {
  const [kind, setKind] = useState("");
  const kinds = Array.from(new Set(AID_DOCS.map((d) => d.kind)));
  const docs = AID_DOCS.filter((d) => !kind || d.kind === kind);

  return (
    <div>
      <PageHeader
        title="外界援台方案与公开军事文件"
        sub="整理美国法案、国会研究处报告、智库兵棋推演与军方表态中关于「冲突爆发后如何向台湾提供援助、如何防守」的公开内容，以及台方公布的汉光演习文件；附援助通道设想、各通道公开研判中的困难，和大陆方面的立场。"
        right={<Link to="/sim?scene=aid" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">地图动画：援台通道 →</Link>}
      />

      <Card className="mb-5 border-red-900/60 bg-red-950/20">
        <h2 className="text-sm font-semibold text-red-300">大陆方面的立场</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
          {AID_MAINLAND_VIEW.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Card>

      <SectionTitle right={<span className="text-xs text-slate-500">共 {docs.length} 份</span>}>公开文件与机制（按时间）</SectionTitle>
      <div className="mb-3 flex flex-wrap gap-2">
        <FilterPill active={!kind} onClick={() => setKind("")}>全部</FilterPill>
        {kinds.map((k) => (
          <FilterPill key={k} active={kind === k} color={KIND_COLOR[k]} onClick={() => setKind(kind === k ? "" : k)}>{k}</FilterPill>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {docs.map((d) => (
          <Card key={d.id}>
            <div className="flex flex-wrap items-center gap-2">
              <time className="font-mono text-xs text-slate-400">{d.date}</time>
              <Chip color={KIND_COLOR[d.kind]}>{d.kind}</Chip>
              <span className="text-[11px] text-slate-500">{d.issuer}</span>
            </div>
            <h3 className="mt-1.5 text-[15px] font-semibold leading-snug text-white">{d.title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{d.summary}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-400">
              {d.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-2 rounded-lg border border-red-900/40 bg-red-950/20 px-3 py-2 text-[12.5px] leading-relaxed text-red-200/90"><b>大陆方面：</b>{d.mainland}</p>
            <a href={d.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-sky-400 underline decoration-sky-900 hover:text-sky-300">查看原文 ↗</a>
          </Card>
        ))}
      </div>

      <SectionTitle>援助通道设想与公开研判中的困难</SectionTitle>
      <p className="mb-3 text-sm text-slate-400">以下为外界公开讨论的五类通道，不是任何一方的行动计划。智库推演普遍指出：东部机场与港口数量有限、通道易受管控，且援助速度难以追上消耗。</p>
      <div className="grid gap-3 lg:grid-cols-2">
        {AID_ROUTES.map((r) => (
          <Card key={r.id}>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{r.name}</h3>
              <Chip color={MODE_COLOR[r.mode]}>{r.mode}</Chip>
            </div>
            <div className="mt-1 text-xs text-slate-400">{r.from} → {r.to}　·　{r.dist}</div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{r.how}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold text-emerald-300">前提条件</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] text-slate-400">{r.needs.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <div className="text-xs font-semibold text-amber-300">公开研判的困难</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[12.5px] text-slate-400">{r.risks.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-slate-500">依据：{r.basis}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>CSIS 兵棋推演的四项「必要条件」（美方怎么设想防守）</SectionTitle>
      <div className="grid gap-3 md:grid-cols-4">
        {[
          ["1", "台湾地面部队守住滩头", "即便空海军大部在最初几天被摧毁，地面部队必须遏制滩头并反击；建议充实兵员、加强合成训练。"],
          ["2", "无法陆路补给", "台湾是岛屿，封控条件下只能消耗既有库存，直到盟军从太平洋方向补给。"],
          ["3", "日本必须允许美军使用基地", "推演称「能否使用日本境内美军基地」是美方介入的必要条件（sine qua non）。"],
          ["4", "足够的远程反舰武器", "美军需在对方防区之外打击舰队，需要更多 LRASM / JASSM-ER 等。"],
        ].map(([n, t, d]) => (
          <Card key={n}>
            <div className="flex items-center gap-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-sky-600 text-xs font-bold text-white">{n}</span><h3 className="text-sm font-semibold text-white">{t}</h3></div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{d}</p>
          </Card>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">以上为智库推演的假设，带有强烈的预设立场；推演中红方 24 次有 21 次选择南部登陆、台湾单独应战的一次约 10 周后台北失守，等等，均为推演产物，并非事实预测。</p>

      <SectionTitle>相关照片</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Photo k="us-c17" alt="C-17 空运" note="C-17 空运：空运桥的主力机型（示例）" />
        <Photo k="us-jlots" alt="联合后勤滩岸" note="联合后勤滩岸（JLOTS）设施：滩头卸载的公开示例" />
        <Photo k="us-kadena" alt="嘉手纳 F-15C" note="嘉手纳基地：前沿空军" />
        <Photo k="us-p8" alt="P-8A" note="P-8A：海上巡逻与反潜" />
        <Photo k="us-reagan" alt="里根号" note="USS Ronald Reagan（CVN-76）横须贺" />
        <Photo k="us-straitdd" alt="美舰编队" note="美海军编队（示例）" />
        <Photo k="us-guam" alt="关岛 B-52" note="关岛安德森基地：后方远程力量支点" />
        <Photo k="us-mlr" alt="濒海团" note="美海军陆战队濒海团" />
      </div>
    </div>
  );
}
