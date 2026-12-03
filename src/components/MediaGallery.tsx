import type { MediaRow } from "@/lib/types";

function embedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const bv = url.match(/bilibili\.com\/video\/(BV[\w]+)/);
  if (bv) return `https://player.bilibili.com/player.html?bvid=${bv[1]}&autoplay=0`;
  return url;
}

export function MediaGallery({ items, title = "照片 / 视频" }: { items: MediaRow[]; title?: string }) {
  if (!items.length) {
    return (
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-300">{title}</h3>
        <p className="text-xs text-slate-500">暂无素材。可在「数据录入」页面添加图片/视频链接。</p>
      </div>
    );
  }
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold text-slate-300">{title}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((m) => (
          <figure key={m.id} className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
            {m.kind === "image" && (
              <a href={m.url} target="_blank" rel="noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.thumbUrl || m.url}
                  alt={m.caption ?? ""}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              </a>
            )}
            {m.kind === "video" && (
              <video
                controls
                preload="none"
                poster={m.thumbUrl ?? undefined}
                className="aspect-video w-full bg-black object-cover"
              >
                <source src={m.url} />
              </video>
            )}
            {m.kind === "youtube" && (
              <iframe
                src={embedUrl(m.url)}
                title={m.caption ?? "video"}
                className="aspect-video w-full"
                allowFullScreen
                loading="lazy"
              />
            )}
            <figcaption className="p-2 text-[11px] leading-4 text-slate-400">
              {m.caption}
              {m.credit && <span className="block text-slate-500">来源：{m.credit}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
