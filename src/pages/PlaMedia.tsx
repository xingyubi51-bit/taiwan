import { useMemo, useState } from "react";
import { MEDIA_KINDS, MEDIA_METHOD, MEDIA_POSTERS, MEDIA_REJECTED, PLA_MEDIA, type MediaKind } from "../data/plaMedia";
import { Card, Chip, FilterPill, SectionTitle, Source } from "../components/ui";

const KIND_COLOR: Record<MediaKind, string> = {
  官方视频: "#ef4444",
  官媒与评论: "#f59e0b",
  智库与学术: "#38bdf8",
  外媒: "#a78bfa",
  社交媒体: "#22c55e",
};

export default function PlaMedia() {
  const [kind, setKind] = useState("");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return PLA_MEDIA.filter((m) => (!kind || m.kind === kind) && (!kw || [m.title, m.platform, m.summary, m.use, m.tags.join(" ")].join(" ").toLowerCase().includes(kw)));
  }, [kind, q]);

  return (
    <div>
      <Card className="mb-4 border-amber-900/50 bg-amber-950/10 text-[13px] leading-relaxed text-slate-300">
        <b className="text-amber-300">视频平台与社交媒体检索（第七批）：</b>
        共 {PLA_MEDIA.length} 条（官方视频 {PLA_MEDIA.filter((m) => m.kind === "官方视频").length}、官媒与评论 {PLA_MEDIA.filter((m) => m.kind === "官媒与评论").length}、智库与学术 {PLA_MEDIA.filter((m) => m.kind === "智库与学术").length}、外媒 {PLA_MEDIA.filter((m) => m.kind === "外媒").length}、社交媒体 {PLA_MEDIA.filter((m) => m.kind === "社交媒体").length}）。
        检索工具只能读取页面文字，<b className="text-amber-300">未观看画面</b>；每条写明「怎么用」与「注意」，评论员与外界判断不当作中国政府的表述。播放量为检索时页面显示的数字。
      </Card>

      <SectionTitle>从官方画面到驻地推断：一条可复核的方法链</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {MEDIA_METHOD.map((s) => (
          <Card key={s.step} className="p-3">
            <div className="text-sm font-semibold text-sky-300">{s.step}</div>
            <p className="mt-1 text-[12px] leading-relaxed text-slate-400">{s.text}</p>
          </Card>
        ))}
      </div>

      <SectionTitle>东部战区的海报与发布节奏</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {MEDIA_POSTERS.map((p) => (
          <Card key={p.op} className="p-3">
            <div className="text-sm font-semibold text-slate-100">{p.op}</div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-300">{p.items}</p>
            <div className="mt-1 text-xs text-slate-500">{p.src}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>资料清单</SectionTitle>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <FilterPill active={!kind} onClick={() => setKind("")}>全部 {PLA_MEDIA.length}</FilterPill>
        {MEDIA_KINDS.map((k) => (
          <FilterPill key={k} active={kind === k} color={KIND_COLOR[k]} onClick={() => setKind(kind === k ? "" : k)}>
            {k} {PLA_MEDIA.filter((m) => m.kind === k).length}
          </FilterPill>
        ))}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索：歼-20 / 远箱火 / 611旅 / B站…" className="min-w-[200px] flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-500" />
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {list.map((m) => (
          <Card key={m.id} className="p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Chip color={KIND_COLOR[m.kind]}>{m.kind}</Chip>
              <span className="text-slate-400">{m.platform}</span>
              <time className="font-mono text-slate-500">{m.date}</time>
            </div>
            <h3 className="mt-1.5 text-sm font-semibold leading-snug text-slate-100">{m.title}</h3>
            {m.stats && <div className="mt-1 text-[11px] text-slate-500">{m.stats}</div>}
            <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{m.summary}</p>
            <p className="mt-2 text-[12px] leading-relaxed text-emerald-300/90"><b>怎么用：</b>{m.use}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-amber-300/90"><b>注意：</b>{m.caution}</p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {m.tags.map((t) => (
                <button key={t} onClick={() => setQ(t)} className="rounded-full border border-slate-700 px-2 py-0.5 text-[11px] text-slate-400 hover:border-slate-500">{t}</button>
              ))}
              <span className="ml-auto"><Source url={m.url} label="打开原页" /></span>
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle>已核查、未采用的来源</SectionTitle>
      <div className="space-y-2">
        {MEDIA_REJECTED.map((r) => (
          <Card key={r.title} className="p-3 text-[13px]">
            <div className="font-medium text-slate-200">{r.title}</div>
            <p className="mt-1 leading-relaxed text-slate-400">{r.why}</p>
            <Source url={r.url} label="页面" />
          </Card>
        ))}
      </div>
    </div>
  );
}
