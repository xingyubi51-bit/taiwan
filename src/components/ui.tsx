import { useState, type ReactNode } from "react";
import { CONFIDENCE, COUNTRIES, EQUIP_STATUS, EVENT_KINDS, AFFILIATIONS, type EventItem } from "../data/core";
import { getImg } from "../lib/images";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";

export function Dot({ color, size = 8 }: { color: string; size?: number }) {
  return <span className="inline-block shrink-0 rounded-full" style={{ background: color, width: size, height: size }} />;
}

export function Chip({ color, children, title }: { color?: string; children: ReactNode; title?: string }) {
  return (
    <span
      title={title}
      className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] leading-4"
      style={color ? { borderColor: color + "88", color, background: color + "14" } : { borderColor: "#334155", color: "#cbd5e1" }}
    >
      {children}
    </span>
  );
}

export const ConfBadge = ({ c }: { c: string }) => <Chip color={CONFIDENCE[c]?.color}>{CONFIDENCE[c]?.label ?? c}</Chip>;
export const StatusBadge = ({ s }: { s: string }) => <Chip color={EQUIP_STATUS[s]?.color}>{EQUIP_STATUS[s]?.label ?? s}</Chip>;
export const CountryBadge = ({ c }: { c: string }) => (
  <Chip color={COUNTRIES[c]?.color}>
    <Dot color={COUNTRIES[c]?.color ?? "#888"} size={6} />
    {COUNTRIES[c]?.label ?? c}
  </Chip>
);
export const AffBadge = ({ a }: { a: string }) => (
  <Chip color={AFFILIATIONS[a]?.color}>
    <Dot color={AFFILIATIONS[a]?.color ?? "#888"} size={6} />
    {AFFILIATIONS[a]?.label ?? a}
  </Chip>
);

export function PageHeader({ title, sub, right, className }: { title: string; sub?: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-400">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-xl border border-slate-800 bg-slate-900/60 p-4", className)}>{children}</div>;
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 mt-8 flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold text-slate-100">{children}</h2>
      {right}
    </div>
  );
}

/** 带署名的照片 */
export function Photo({ k, alt, className, note, ratio = "aspect-[16/10]" }: { k?: string; alt: string; className?: string; note?: string; ratio?: string }) {
  const [open, setOpen] = useState(false);
  const im = getImg(k);
  if (!im) return null;
  return (
    <>
      <figure className={cn("group overflow-hidden rounded-xl border border-slate-800 bg-slate-900", className)}>
        <button type="button" onClick={() => setOpen(true)} className={cn("block w-full cursor-zoom-in overflow-hidden", ratio)} aria-label={"放大查看：" + alt}>
          <img src={im.url} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </button>
        <figcaption className="space-y-0.5 px-3 py-2 text-[11px] leading-snug text-slate-400">
          {note && <div className="text-amber-300/90">{note}</div>}
          <div>
            {im.author ? <span>© {im.author.slice(0, 50)} · </span> : null}
            {im.license}
            {im.page && (
              <>
                {" · "}
                <a className="underline decoration-slate-600 hover:text-slate-200" href={im.page} target="_blank" rel="noreferrer">
                  Wikimedia Commons
                </a>
              </>
            )}
          </div>
        </figcaption>
      </figure>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4" onClick={() => setOpen(false)} role="dialog" aria-modal>
          <button className="absolute right-4 top-4 rounded-full bg-slate-800 px-3 py-1 text-sm text-white" onClick={() => setOpen(false)}>
            关闭 ✕
          </button>
          <img src={im.url} alt={alt} className="max-h-[88vh] max-w-full rounded-lg object-contain" />
          <div className="absolute bottom-4 left-1/2 max-w-[90vw] -translate-x-1/2 rounded bg-black/70 px-3 py-1 text-center text-xs text-slate-200">
            {alt} · {im.license} · {im.title}
          </div>
        </div>
      )}
    </>
  );
}

export function EventList({ events, showSite = false, compact = false }: { events: EventItem[]; showSite?: boolean; compact?: boolean }) {
  const [openId, setOpenId] = useState<string | null>(null);
  if (!events.length) return <p className="py-6 text-center text-sm text-slate-500">没有符合条件的条目。</p>;
  return (
    <ol className="relative space-y-2 border-l border-slate-800 pl-4">
      {events.map((e) => {
        const color = COUNTRIES[e.country]?.color ?? "#94a3b8";
        const open = openId === e.id;
        return (
          <li key={e.id} className="relative">
            <span className="absolute -left-[22px] top-3 h-3 w-3 rounded-full border-2 border-slate-950" style={{ background: color, boxShadow: e.importance === 3 ? `0 0 0 3px ${color}44` : undefined }} />
            <button type="button" onClick={() => setOpenId(open ? null : (e.id ?? null))} className="w-full rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-left transition hover:border-slate-600 hover:bg-slate-900" aria-expanded={open}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <time className="font-mono text-xs text-slate-400">{e.date}</time>
                <CountryBadge c={e.country} />
                <Chip>{EVENT_KINDS[e.kind] ?? e.kind}</Chip>
                {e.importance === 3 && <Chip color="#f59e0b">重大</Chip>}
                {e.custom && <Chip color="#38bdf8">自定义</Chip>}
                {!compact && <ConfBadge c={e.confidence} />}
              </div>
              <div className="mt-1 text-sm font-medium leading-snug text-slate-100">{e.title}</div>
              {(open || (!compact && e.summary)) && e.summary && <p className={cn("mt-1 text-[13px] leading-relaxed text-slate-400", !open && "line-clamp-2")}>{e.summary}</p>}
              {open && (
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  {e.actor && <span>主体：{e.actor}</span>}
                  {showSite && e.site && (
                    <Link to={`/sites/${e.site}`} className="text-sky-400 underline" onClick={(ev) => ev.stopPropagation()}>
                      关联点位 →
                    </Link>
                  )}
                  {e.sourceUrl && (
                    <a href={e.sourceUrl} target="_blank" rel="noreferrer" className="text-sky-400 underline" onClick={(ev) => ev.stopPropagation()}>
                      来源 ↗
                    </a>
                  )}
                </div>
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export function ProgressBar({ value, max, color = "#22c55e" }: { value: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      <div className="h-full rounded-full transition-all" style={{ width: pct + "%", background: color }} />
    </div>
  );
}

export function Source({ url, label = "来源" }: { url?: string; label?: string }) {
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noreferrer" className="text-xs text-sky-400 underline decoration-sky-900 underline-offset-2 hover:text-sky-300">
      {label} ↗
    </a>
  );
}

export function FilterPill({ active, onClick, children, color }: { active: boolean; onClick: () => void; children: ReactNode; color?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn("rounded-full border px-3 py-1 text-xs transition", active ? "text-white" : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200")}
      style={active ? { borderColor: color ?? "#38bdf8", background: (color ?? "#38bdf8") + "33" } : undefined}
    >
      {children}
    </button>
  );
}
