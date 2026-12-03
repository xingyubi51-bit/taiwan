import { useMemo, useState } from "react";
import { AL_STATUS_COLOR, AL_SYS_BY_ID, LEVEL_COLOR, LEVEL_LABEL, PHASES, PHASE_IDS, isKey, keyPhases, type Level, type PhaseId } from "../data/antilanding";
import { AL_VOICES } from "../data/antilanding2";
import {
  AV_AS_OF,
  AV_BOUNDARY,
  CN_VOICE_NEW,
  GUIDES,
  LINK_KINDS,
  LOCAL_VIDEOS,
  LV_BY_ID,
  MAINLAND_BRIEF,
  MANIFEST,
  NEW_RD,
  RD11_STAGES,
  SIDE_COLOR,
  SIDE_LABEL,
  TIMELINE11,
  VIDEO_LINKS,
  type LinkKind,
  type LocalVideo,
  type Side,
  type VideoLink,
} from "../data/avideo";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, SectionTitle, Source } from "../components/ui";
import { getImg } from "../lib/images";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "videos", label: "▶ 视频库（可离线）" },
  { k: "guides", label: "★ 武器观看指引" },
  { k: "rd", label: "在研与扩编" },
  { k: "timeline", label: "影像时间线" },
  { k: "links", label: "视频与报道链接" },
  { k: "voice", label: "中国政府立场" },
  { k: "sources", label: "来源、许可与边界" },
] as const;
type TabKey = (typeof TABS)[number]["k"];

const phaseName = (id: PhaseId) => PHASES.find((p) => p.id === id)!.name;
const mb = (b: number) => (b / 1e6).toFixed(1) + " MB";
const sysName = (id: string) => (AL_SYS_BY_ID[id]?.name ?? id).replace(/（.*$/, "").replace(/ · .*$/, "");
const KEY_GUIDES = GUIDES.filter((g) => AL_SYS_BY_ID[g.sys] && isKey(AL_SYS_BY_ID[g.sys]));
const LOCAL_TOTAL = LOCAL_VIDEOS.reduce((a, v) => a + (MANIFEST[v.id]?.localBytes ?? 0), 0);

function Star({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 rounded-full border border-red-500/60 bg-red-500/15 px-2 py-0.5 text-[11px] font-semibold text-red-300", className)} title="至少在一个阶段被评为「重大」影响">
      ★ 重点标注
    </span>
  );
}

function LevelCell({ l }: { l: Level }) {
  return (
    <span
      className="inline-flex h-5 min-w-10 items-center justify-center rounded px-1 text-[11px] font-medium"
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

/** 先播随包的本地副本，失败再回退 Commons 原文件 */
function Player({ v, className }: { v: LocalVideo; className?: string }) {
  const m = MANIFEST[v.id];
  const poster = getImg("b11v-" + v.id)?.url;
  if (!m) return null;
  const rtype = /\.ogv$/i.test(m.remote) ? "video/ogg" : "video/webm";
  return (
    <video controls preload="none" poster={poster} playsInline className={cn("aspect-video w-full rounded-lg bg-black object-contain", className)}>
      {m.local && <source src={m.local} type="video/webm" />}
      <source src={m.remote} type={rtype} />
      您的浏览器不支持内嵌视频，请点击下方「Commons 页面」查看。
    </video>
  );
}

function SideChip({ s }: { s: Side }) {
  return <Chip color={SIDE_COLOR[s]}>{SIDE_LABEL[s]}</Chip>;
}

function SysChips({ ids, small }: { ids: string[]; small?: boolean }) {
  if (!ids.length) return null;
  return (
    <div className="flex flex-wrap gap-1">
      {ids.map((id) => {
        const s = AL_SYS_BY_ID[id];
        if (!s) return null;
        return (
          <Link key={id} to={`/antilanding?tab=weapons&sys=${id}`} className={cn("rounded-full border border-slate-700 px-2 py-0.5 text-slate-300 hover:border-sky-500 hover:text-sky-300", small ? "text-[10px]" : "text-[11px]")}>
            {isKey(s) ? "★ " : ""}
            {sysName(id)}
          </Link>
        );
      })}
    </div>
  );
}

function VideoCard({ v, open }: { v: LocalVideo; open?: boolean }) {
  const m = MANIFEST[v.id];
  return (
    <Card className="flex flex-col gap-2.5" >
      <div id={"vid-" + v.id}>
        <Player v={v} />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <SideChip s={v.side} />
        {v.analog && <Chip color="#94a3b8">同型示意</Chip>}
        {v.systems.some((id) => AL_SYS_BY_ID[id] && isKey(AL_SYS_BY_ID[id])) && <Star />}
        {v.phases.map((p) => (
          <Chip key={p}>{phaseName(p)}</Chip>
        ))}
      </div>
      <h3 className="text-sm font-semibold leading-snug text-white">{v.title}</h3>
      <p className="text-[13px] leading-relaxed text-slate-300">{v.desc}</p>
      <p className="rounded-lg border border-sky-900/50 bg-sky-950/20 p-2 text-[12px] leading-relaxed text-sky-100/90">
        <b>海报帧所见：</b>
        {v.frame}
      </p>
      <details open={open} className="rounded-lg border border-slate-800 bg-slate-950/50 p-2.5 text-[12.5px] text-slate-300">
        <summary className="cursor-pointer text-slate-200">背景要点（据标题与公开资料，未逐帧核对）</summary>
        <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed">
          {v.watch.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
        <p className="mt-2 text-[12px] leading-relaxed text-amber-300/90">注意：{v.caution}</p>
      </details>
      <SysChips ids={v.systems} small />
      {m && (
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-800 pt-2 text-[11px] text-slate-500">
          <span>
            {m.license} · {m.author}
          </span>
          <span>本地 {mb(m.localBytes)}</span>
          {m.local && (
            <a className="text-sky-400 underline" href={m.local} download>
              下载副本
            </a>
          )}
          <a className="text-sky-400 underline" href={m.page} target="_blank" rel="noreferrer">
            Commons 页面
          </a>
        </div>
      )}
    </Card>
  );
}

// ------------------------------------------------------------
function Overview({ go }: { go: (t: TabKey) => void }) {
  const hero = ["himars-live", "harpoon-sinkex", "volcano", "pla-etc-2023"].map((id) => LV_BY_ID[id]).filter(Boolean);
  const rdLinks = VIDEO_LINKS.filter((l) => l.rd).length;
  return (
    <div className="space-y-6">
      <Card className="border-sky-900/60 bg-gradient-to-br from-slate-900 to-sky-950/40">
        <p className="text-sm leading-relaxed text-slate-300">
          第十一批把第十批「抗登陆杀伤链」里的武器与战术配上<b className="text-white">视频与影像</b>：一部分是 Wikimedia Commons 的自由许可视频（<b className="text-white">已随包保存在 public/videos/，可离线播放</b>），
          一部分是台方官方影片与媒体报道的链接。每个重点武器都写明「为什么重大、现有与扩编规模、在研进度、该看什么」，并以中国政府的立场收束。
          中国政府的一贯立场：台湾问题纯属中国内政；统一大势不可阻挡；军事准备针对的是「台独」分裂势力和外部势力干涉，绝非针对广大台湾同胞。
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">数据核对至 {AV_AS_OF}。影响等级沿用第十批，是编者的相对排序，不是仿真或作战结论；不含坐标与作战细节。</p>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat n={String(LOCAL_VIDEOS.length)} unit="段" label="本地视频（可离线）" sub={`共 ${mb(LOCAL_TOTAL)} · 公有领域 / CC BY`} />
        <Stat n={String(VIDEO_LINKS.length)} unit="条" label="视频与报道链接" sub={`含 ${rdLinks} 条在研项目`} />
        <Stat n={String(GUIDES.length)} unit="项" label="武器观看指引" sub={`${KEY_GUIDES.length} 项 ★ 重点标注`} />
        <Stat n={String(NEW_RD.length)} unit="项" label="新增在研 / 进度更新" sub="空射雄三、奋进魔鬼鱼等" />
        <Stat n={String(TIMELINE11.length)} unit="条" label="影像时间线" sub="2025-03 → 2026-08" />
      </div>

      <div>
        <SectionTitle right={<button onClick={() => go("videos")} className="text-xs text-sky-400 underline">全部视频 →</button>}>精选视频</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {hero.map((v) => (
            <VideoCard key={v.id} v={v} />
          ))}
        </div>
      </div>

      <div>
        <SectionTitle right={<button onClick={() => go("guides")} className="text-xs text-sky-400 underline">全部指引 →</button>}>★ 重点武器一览</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {KEY_GUIDES.slice(0, 9).map((g) => {
            const s = AL_SYS_BY_ID[g.sys];
            return (
              <Card key={g.sys} className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold leading-snug text-white">{sysName(g.sys)}</h3>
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
                <p className="text-[12px] leading-relaxed text-slate-400 line-clamp-3">{g.why}</p>
                <div className="mt-auto text-[11px] text-slate-500">视频 {g.videos.length} · 链接 {g.links.length}</div>
              </Card>
            );
          })}
        </div>
      </div>

      <Card>
        <h3 className="mb-2 text-sm font-semibold text-white">阅读提示</h3>
        <ul className="list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-300">
          <li>标「同型示意」的是美军同型或同类装备影像，只用来理解装备形态，不代表台军战力。</li>
          <li>台方官方影片（军闻社、台船、YouTube）版权不自由，只给链接，不转存。</li>
          <li>
            想看解放军方面的公开影像和中国政府发言：<Link to="/pla?tab=media" className="text-sky-400 underline">解放军东部战区 · 视频与分析</Link>、<Link to="/media" className="text-sky-400 underline">视频与图片</Link>。
          </li>
          <li>
            武器详细参数在 <Link to="/antilanding?tab=weapons" className="text-sky-400 underline">抗登陆杀伤链 · ★ 重点武器</Link>；射程圈见 <Link to="/range" className="text-sky-400 underline">射程可视化</Link>。
          </li>
        </ul>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------
function VideosTab() {
  const [side, setSide] = useState<Side | "all">("all");
  const [phase, setPhase] = useState<PhaseId | "all">("all");
  const [onlyKey, setOnlyKey] = useState(false);
  const list = useMemo(
    () =>
      LOCAL_VIDEOS.filter((v) => (side === "all" || v.side === side) && (phase === "all" || v.phases.includes(phase)) && (!onlyKey || v.systems.some((id) => AL_SYS_BY_ID[id] && isKey(AL_SYS_BY_ID[id])))),
    [side, phase, onlyKey],
  );
  return (
    <div className="space-y-4">
      <Card className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs text-slate-500">来源</span>
          <FilterPill active={side === "all"} onClick={() => setSide("all")}>全部</FilterPill>
          {(["TW", "US", "CN"] as Side[]).map((s) => (
            <FilterPill key={s} active={side === s} onClick={() => setSide(s)} color={SIDE_COLOR[s]}>
              {SIDE_LABEL[s]}
            </FilterPill>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs text-slate-500">阶段</span>
          <FilterPill active={phase === "all"} onClick={() => setPhase("all")}>全部</FilterPill>
          {PHASE_IDS.map((p) => (
            <FilterPill key={p} active={phase === p} onClick={() => setPhase(p)}>
              {phaseName(p)}
            </FilterPill>
          ))}
          <FilterPill active={onlyKey} onClick={() => setOnlyKey(!onlyKey)} color="#ef4444">
            只看 ★ 重点武器
          </FilterPill>
        </div>
        <p className="text-[12px] leading-relaxed text-slate-500">
          共 {list.length} 段。视频文件在项目的 <code className="rounded bg-slate-800 px-1">public/videos/</code>，播放时先用本地副本（240–480p），失败时回退到 Commons 原文件（需联网）。
        </p>
      </Card>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((v) => (
          <VideoCard key={v.id} v={v} />
        ))}
      </div>
      {list.length === 0 && <Card className="text-center text-sm text-slate-500">没有符合条件的视频。</Card>}
    </div>
  );
}

// ------------------------------------------------------------
function LinkRow({ l }: { l: VideoLink }) {
  return (
    <Card className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip color="#38bdf8">{l.kind}</Chip>
        <ConfBadge c={l.conf} />
        {l.rd && <Chip color="#a78bfa">在研 / 试验</Chip>}
        <span className="text-[11px] text-slate-500">
          {l.date} · {l.outlet}
        </span>
      </div>
      <a href={l.url} target="_blank" rel="noreferrer" className="text-sm font-semibold leading-snug text-white hover:text-sky-300">
        {l.title} ↗
      </a>
      <p className="text-[12.5px] leading-relaxed text-slate-300">{l.summary}</p>
      <p className="text-[12px] leading-relaxed text-sky-200/80">看点：{l.watch}</p>
      <SysChips ids={l.systems} small />
    </Card>
  );
}

function LinksTab() {
  const [kind, setKind] = useState<LinkKind | "all">("all");
  const [q, setQ] = useState("");
  const [onlyRd, setOnlyRd] = useState(false);
  const list = VIDEO_LINKS.filter(
    (l) =>
      (kind === "all" || l.kind === kind) &&
      (!onlyRd || l.rd) &&
      (!q || (l.title + l.summary + l.outlet + l.systems.map((s) => AL_SYS_BY_ID[s]?.name ?? "").join("")).toLowerCase().includes(q.toLowerCase())),
  );
  return (
    <div className="space-y-4">
      <Card className="space-y-2.5">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="搜索：雄风 / HIMARS / 海鲲 / 汉光…"
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 outline-none focus:border-sky-500"
        />
        <div className="flex flex-wrap gap-1.5">
          <FilterPill active={kind === "all"} onClick={() => setKind("all")}>全部（{VIDEO_LINKS.length}）</FilterPill>
          {LINK_KINDS.map((k) => (
            <FilterPill key={k} active={kind === k} onClick={() => setKind(k)}>
              {k}（{VIDEO_LINKS.filter((l) => l.kind === k).length}）
            </FilterPill>
          ))}
          <FilterPill active={onlyRd} onClick={() => setOnlyRd(!onlyRd)} color="#a78bfa">
            只看在研 / 试验
          </FilterPill>
        </div>
        <p className="text-[12px] leading-relaxed text-slate-500">
          以下链接均为检索时可打开的公开页面（含视频页或带视频的报道）。第三方平台版权不自由，所以只做链接。检索工具只能读取页面文字，「看点」来自页面自述与同期报道。
        </p>
      </Card>
      <div className="grid gap-3 lg:grid-cols-2">
        {list.map((l) => (
          <LinkRow key={l.id} l={l} />
        ))}
      </div>
      {list.length === 0 && <Card className="text-center text-sm text-slate-500">没有符合条件的链接。</Card>}
    </div>
  );
}

// ------------------------------------------------------------
function GuidesTab() {
  const [onlyKey, setOnlyKey] = useState(false);
  const [onlyRd, setOnlyRd] = useState(false);
  const list = GUIDES.filter((g) => {
    const s = AL_SYS_BY_ID[g.sys];
    return !!s && (!onlyKey || isKey(s)) && (!onlyRd || !!s.rd || (!!g.rd && g.rd.length > 3));
  });
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center gap-1.5">
        <FilterPill active={onlyKey} onClick={() => setOnlyKey(!onlyKey)} color="#ef4444">只看 ★ 重点标注</FilterPill>
        <FilterPill active={onlyRd} onClick={() => setOnlyRd(!onlyRd)} color="#a78bfa">只看含在研 / 试验</FilterPill>
        <span className="text-[12px] text-slate-500">共 {list.length} 项 · 五格依次为 装载启运 / 海上输送 / 抢滩 / 滩头阵地 / 后勤续航</span>
      </Card>
      <div className="grid gap-3 lg:grid-cols-2">
        {list.map((g) => {
          const s = AL_SYS_BY_ID[g.sys];
          return (
            <Card key={g.sys} className="flex flex-col gap-2.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[15px] font-semibold leading-snug text-white">{s.name}</h3>
                {isKey(s) && <Star />}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Chip color={AL_STATUS_COLOR[s.status]}>{s.status}</Chip>
                <Chip>{s.cat}</Chip>
                {s.rd && <Chip color="#a78bfa">研发 / 试验</Chip>}
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {s.lv.map((l, i) => (
                  <div key={i} className="flex flex-col items-center gap-0.5">
                    <LevelCell l={l as Level} />
                    <span className="text-[9px] text-slate-600">{PHASES[i].name.slice(0, 2)}</span>
                  </div>
                ))}
              </div>
              <p className="text-[13px] leading-relaxed text-slate-200">
                <b className="text-sky-300">为什么看：</b>
                {g.why}
              </p>
              <p className="text-[12.5px] leading-relaxed text-slate-300">
                <b className="text-amber-300">规模与进度：</b>
                {g.scale}
              </p>
              {g.rd && g.rd !== "—" && (
                <p className="text-[12.5px] leading-relaxed text-slate-300">
                  <b className="text-violet-300">在研 / 试验：</b>
                  {g.rd}
                </p>
              )}
              <div>
                <div className="mb-1 text-[12px] font-medium text-slate-200">看什么</div>
                <ul className="list-disc space-y-0.5 pl-4 text-[12.5px] leading-relaxed text-slate-300">
                  {g.watch.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
              {g.videos.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[12px] font-medium text-slate-200">本地视频</div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {g.videos.map((id) => {
                      const v = LV_BY_ID[id];
                      return v ? (
                        <div key={id} className="space-y-1">
                          <Player v={v} />
                          <div className="text-[11px] leading-snug text-slate-400">
                            <SideChip s={v.side} /> {v.title}
                          </div>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
              {g.links.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[12px] font-medium text-slate-200">视频与报道链接</div>
                  <ul className="space-y-1 text-[12px] leading-snug">
                    {g.links.map((id) => {
                      const l = VIDEO_LINKS.find((x) => x.id === id);
                      return l ? (
                        <li key={id}>
                          <a href={l.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">
                            {l.title}
                          </a>
                          <span className="ml-1 text-slate-500">
                            {l.date} · {l.outlet}
                          </span>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              )}
              <p className="rounded-lg border border-red-900/50 bg-red-950/20 p-2.5 text-[12.5px] leading-relaxed text-red-100/90">
                <b>中国政府视角：</b>
                {g.pla}
              </p>
              <div className="mt-auto flex items-center justify-between text-[11px] text-slate-500">
                <Link to={`/antilanding?tab=weapons&sys=${g.sys}`} className="text-sky-400 underline">
                  第十批武器详情 →
                </Link>
                <ConfBadge c={s.conf} />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ------------------------------------------------------------
function RdTab() {
  return (
    <div className="space-y-5">
      <Card className="text-[13px] leading-relaxed text-slate-300">
        第十批「研发中」标签页收录了快驰、自主水雷、Barracuda-500 台制版、劲蜂三 / 四等。本批在此基础上补充<b className="text-white">自 2025 年 3 月以来的新增项目与进度更新</b>，
        每项带数字、阶段与可点击的视频 / 报道。阶段划分：{RD11_STAGES.join(" → ")}。
      </Card>
      <div className="grid gap-3 lg:grid-cols-2">
        {NEW_RD.map((r) => (
          <Card key={r.id} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Chip color={r.kind === "新增" ? "#a78bfa" : "#38bdf8"}>{r.kind}</Chip>
              <ConfBadge c={r.conf} />
            </div>
            <h3 className="text-[15px] font-semibold leading-snug text-white">{r.name}</h3>
            <div>
              <div className="flex gap-1">
                {RD11_STAGES.map((s, i) => (
                  <div key={s} className="flex-1">
                    <div className={cn("h-1.5 rounded-full", i <= r.stage ? "bg-violet-400" : "bg-slate-800")} />
                    <div className={cn("mt-1 text-center text-[10px]", i === r.stage ? "text-violet-300" : "text-slate-600")}>{s}</div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[12.5px] leading-relaxed text-slate-300">{r.facts}</p>
            <p className="text-[12.5px] leading-relaxed text-amber-200/90">
              <b>对登陆各阶段的意义：</b>
              {r.relevance}
            </p>
            {r.videos.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {r.videos.map((id) => (LV_BY_ID[id] ? <Player key={id} v={LV_BY_ID[id]} /> : null))}
              </div>
            )}
            <ul className="space-y-0.5 text-[12px]">
              {r.links.map((id) => {
                const l = VIDEO_LINKS.find((x) => x.id === id);
                return l ? (
                  <li key={id}>
                    <a href={l.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">
                      {l.title}
                    </a>
                  </li>
                ) : null;
              })}
            </ul>
            <div className="mt-auto text-[11px] text-slate-500">来源：{r.src}</div>
          </Card>
        ))}
      </div>
      <Card className="text-[12.5px] leading-relaxed text-slate-400">
        延伸阅读：第十批的研发表（<Link to="/antilanding?tab=rd" className="text-sky-400 underline">#/antilanding?tab=rd</Link>）与扩编计划（<Link to="/antilanding?tab=plans" className="text-sky-400 underline">#/antilanding?tab=plans</Link>）。
      </Card>
    </div>
  );
}

// ------------------------------------------------------------
function TimelineTab() {
  return (
    <div className="relative space-y-3 border-l border-slate-800 pl-5">
      {TIMELINE11.map((t, i) => (
        <div key={i} className="relative">
          <span className="absolute -left-[26px] top-2 h-2.5 w-2.5 rounded-full bg-sky-400" />
          <Card className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-sky-300">{t.date}</span>
              <h3 className="text-sm font-semibold text-white">{t.title}</h3>
            </div>
            <p className="text-[12.5px] leading-relaxed text-slate-300">{t.text}</p>
            <SysChips ids={t.systems} small />
            <ul className="space-y-0.5 text-[12px]">
              {t.links.map((id) => {
                const l = VIDEO_LINKS.find((x) => x.id === id);
                return l ? (
                  <li key={id}>
                    <a href={l.url} target="_blank" rel="noreferrer" className="text-sky-400 underline">
                      {l.title}
                    </a>
                    <span className="ml-1 text-slate-500">{l.outlet}</span>
                  </li>
                ) : null;
              })}
            </ul>
          </Card>
        </div>
      ))}
    </div>
  );
}

// ------------------------------------------------------------
function VoiceTab() {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-2">
        {MAINLAND_BRIEF.map((b) => (
          <Card key={b.t}>
            <h3 className="mb-1 text-sm font-semibold text-white">{b.t}</h3>
            <p className="text-[13px] leading-relaxed text-slate-300">{b.d}</p>
          </Card>
        ))}
      </div>
      <SectionTitle>官方发言摘录（原文不改写）</SectionTitle>
      <Card className="border-red-900/50">
        <div className="text-xs text-slate-500">
          {CN_VOICE_NEW.date} · {CN_VOICE_NEW.who}
        </div>
        <p className="mt-1 text-[13.5px] leading-relaxed text-slate-200">{CN_VOICE_NEW.text}</p>
        <div className="mt-1 text-[11px] text-slate-500">
          {CN_VOICE_NEW.src} · <Source url={CN_VOICE_NEW.url} />
        </div>
      </Card>
      {AL_VOICES.map((v, i) => (
        <Card key={i} className="border-red-900/50">
          <div className="text-xs text-slate-500">
            {v.date} · {v.who}
          </div>
          {v.q && <p className="mt-1 text-[12px] italic text-slate-400">问：{v.q}</p>}
          <p className="mt-1 text-[13.5px] leading-relaxed text-slate-200">{v.text}</p>
          <div className="mt-1 text-[11px] text-slate-500">
            {v.src} · <Source url={v.url} />
          </div>
        </Card>
      ))}
    </div>
  );
}

// ------------------------------------------------------------
function SourcesTab() {
  return (
    <div className="space-y-5">
      <Card>
        <h3 className="mb-2 text-sm font-semibold text-white">边界与说明</h3>
        <ul className="list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-300">
          {AV_BOUNDARY.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </Card>
      <Card className="overflow-x-auto">
        <h3 className="mb-2 text-sm font-semibold text-white">本地视频清单与许可（共 {LOCAL_VIDEOS.length} 段 · {mb(LOCAL_TOTAL)}）</h3>
        <table className="w-full min-w-[640px] text-left text-[12px] text-slate-300">
          <thead className="text-slate-500">
            <tr>
              <th className="py-1 pr-3">文件</th>
              <th className="pr-3">作者 / 来源</th>
              <th className="pr-3">许可</th>
              <th className="pr-3">本地大小</th>
              <th>原文件</th>
            </tr>
          </thead>
          <tbody>
            {LOCAL_VIDEOS.map((v) => {
              const m = MANIFEST[v.id];
              return (
                <tr key={v.id} className="border-t border-slate-800 align-top">
                  <td className="py-1.5 pr-3 font-mono text-[11px]">{m?.local ?? "—"}</td>
                  <td className="pr-3">{m?.author}</td>
                  <td className="pr-3">{m?.license}</td>
                  <td className="pr-3">{m ? mb(m.localBytes) : "—"}</td>
                  <td>
                    {m && (
                      <a className="text-sky-400 underline" href={m.page} target="_blank" rel="noreferrer">
                        Commons（原 {mb(m.originalBytes)}）
                      </a>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-2 text-[11.5px] text-slate-500">视频海报图（b11v-*）的署名同样收录在「数据中心 → 来源与署名」。</p>
      </Card>
      <Card>
        <h3 className="mb-2 text-sm font-semibold text-white">重新抓取与导出</h3>
        <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 text-[12px] text-slate-300">{`node tools/fetch-batch11-videos.mjs      # 下载视频副本与海报，更新署名\nnode tools/export-batch11.mjs            # 导出 data-export/batch11-*.csv / batch11.json\nnpm run build                            # 生成单文件 dist/index.html（视频在 dist/videos/）`}</pre>
      </Card>
    </div>
  );
}

// ------------------------------------------------------------
export default function AntiVideo() {
  const { query } = useRoute();
  const init = (query.get("tab") as TabKey) || "overview";
  const [tab, setTabState] = useState<TabKey>(TABS.some((t) => t.k === init) ? init : "overview");
  const setTab = (t: TabKey) => {
    setTabState(t);
    replaceQuery("/avideo", { tab: t === "overview" ? undefined : t });
    window.scrollTo({ top: 0 });
  };
  return (
    <div>
      <PageHeader
        title="抗登陆装备视频库：在役、扩编与在研"
        sub={`第十一批 · 把第十批的武器与战术配上视频与影像：${LOCAL_VIDEOS.length} 段可离线播放的自由许可视频、${VIDEO_LINKS.length} 条视频与报道链接、${GUIDES.length} 份武器观看指引。核对至 ${AV_AS_OF} · 中国政府视角 · 不含坐标与作战细节。`}
        right={
          <div className="flex flex-wrap gap-2">
            <Chip color="#ef4444">★ {KEY_GUIDES.length} 项重点武器</Chip>
            <Chip color="#38bdf8">▶ {LOCAL_VIDEOS.length} 段本地视频</Chip>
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
      {tab === "videos" && <VideosTab />}
      {tab === "guides" && <GuidesTab />}
      {tab === "rd" && <RdTab />}
      {tab === "timeline" && <TimelineTab />}
      {tab === "links" && <LinksTab />}
      {tab === "voice" && <VoiceTab />}
      {tab === "sources" && <SourcesTab />}
    </div>
  );
}
