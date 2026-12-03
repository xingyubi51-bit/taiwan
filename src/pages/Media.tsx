import { useState } from "react";
import { getImg } from "../lib/images";
import { EXTERNAL_LINKS, NEW_GALLERY, VIDEOS } from "../data/media";
import { Card, Chip, FilterPill, PageHeader, Photo, SectionTitle } from "../components/ui";

const SIDE: Record<string, { l: string; c: string }> = { TW: { l: "台军", c: "#22c55e" }, US: { l: "美军", c: "#3b82f6" }, JP: { l: "日本", c: "#f43f5e" } };

export default function Media() {
  const [side, setSide] = useState("");
  const list = VIDEOS.filter((v) => !side || v.side === side);
  return (
    <div>
      <PageHeader title="视频与图片素材" sub="视频全部来自 Wikimedia Commons（美军官方视频为公有领域；台湾中央社视频为 CC BY 3.0），点击播放后才会加载，单个 5–26 MB；图片已本地化并保留署名。非公共领域素材均标明出处与许可。" />

      <div className="mb-3 flex gap-2">
        <FilterPill active={!side} onClick={() => setSide("")}>全部 {VIDEOS.length}</FilterPill>
        {Object.entries(SIDE).map(([k, v]) => (
          <FilterPill key={k} active={side === k} color={v.c} onClick={() => setSide(side === k ? "" : k)}>{v.l}</FilterPill>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((v) => (
          <Card key={v.id} className="flex flex-col p-3">
            <video controls preload="none" playsInline className="aspect-video w-full rounded-lg bg-black" aria-label={v.title}>
              <source src={v.url} type="video/webm" />
              您的浏览器无法播放该视频，请使用下方链接在 Commons 观看。
            </video>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Chip color={SIDE[v.side].c}>{SIDE[v.side].l}</Chip>
              <span className="text-[11px] text-slate-500">{v.dur > 0 ? `${v.dur} 秒 · ` : ""}{v.mb} MB</span>
            </div>
            <h3 className="mt-1 text-sm font-semibold leading-snug text-white">{v.title}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{v.desc}</p>
            <div className="mt-auto pt-2 text-[11px] leading-snug text-slate-500">
              © {v.author} · {v.license} ·{" "}
              <a href={v.page} target="_blank" rel="noreferrer" className="text-sky-400 underline">Commons 页面</a>
            </div>
          </Card>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">提示：这些视频主要为美军公开宣传片，画面反映其前沿分散部署思路；大陆方面对美日在台海周边的军事活动与联合演习持坚决反对态度。</p>

      <SectionTitle>官方文件与外部资料链接</SectionTitle>
      <div className="grid gap-2 md:grid-cols-2">
        {EXTERNAL_LINKS.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 transition hover:border-slate-600">
            <div className="text-sm font-medium text-slate-100">{l.title} ↗</div>
            <div className="mt-0.5 text-[11px] text-slate-500">{l.by}</div>
            <div className="mt-1 text-[13px] text-slate-400">{l.note}</div>
          </a>
        ))}
      </div>

      {NEW_GALLERY.map((g) => (
        <section key={g.title}>
          <SectionTitle>{g.title}</SectionTitle>
          <p className="mb-3 text-sm text-slate-400">{g.desc}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {g.keys.map((k) => (
              <Photo key={k} k={k} alt={getImg(k)?.title ?? k} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
