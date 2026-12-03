import { Fragment, useMemo, useState } from "react";
import { RangeMini } from "../components/RangeViz";
import { rangesFor } from "../data/ranges";
import { PLA_AS_OF, PLA_CHANGES, PLA_OPS, PLA_STATEMENTS, PLA_TRENDS, PLA_VIDEOS } from "../data/pla";
import { PLA_AMPH_NOTE, PLA_UNIT_BRANCHES, PLA_UNITS, type PlaBranch } from "../data/plaUnits";
import { PLA_WEAPONS, PLA_WEAPON_CATS } from "../data/plaWeapons";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle, Source } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import PlaBases from "./PlaBases";
import PlaEvolution from "./PlaEvolution";
import PlaMedia from "./PlaMedia";
import { PLA_BASES } from "../data/plaBases";
import { PLA_MEDIA } from "../data/plaMedia";
import { cn } from "../utils/cn";

const TABS = [
  { k: "overview", label: "概览" },
  { k: "voice", label: "中国政府表态" },
  { k: "units", label: "部队编成" },
  { k: "map", label: "分布" },
  { k: "bases", label: "基地与武器 ★新" },
  { k: "weapons", label: "武器与部署" },
  { k: "change", label: "十年变化" },
  { k: "evo", label: "十年演变矩阵 ★新" },
  { k: "ops", label: "演训与视频" },
  { k: "media", label: "视频与分析 ★新" },
] as const;

const BR_COLOR: Record<PlaBranch, string> = {
  战区机关: "#94a3b8",
  陆军: "#22c55e",
  海军: "#38bdf8",
  海军陆战队: "#06b6d4",
  空军: "#a78bfa",
  火箭军: "#f43f5e",
  海警: "#f59e0b",
  "联勤·信息": "#64748b",
};

const unitName = (id: string) => PLA_UNITS.find((u) => u.id === id)?.name ?? id;

function Fact({ k, v, note }: { k: string; v: string; note: string }) {
  return (
    <Card className="p-3">
      <div className="text-[11px] text-slate-500">{k}</div>
      <div className="mt-0.5 text-xl font-bold text-white">{v}</div>
      <p className="mt-1 text-[12px] leading-snug text-slate-400">{note}</p>
    </Card>
  );
}

export default function PLA() {
  const { query } = useRoute();
  const [tab, setTab] = useState<string>(query.get("tab") ?? "overview");
  const [branch, setBranch] = useState<string>(query.get("branch") ?? "");
  const [q, setQ] = useState<string>(query.get("q") ?? "");
  const [cat, setCat] = useState<string>("");
  const [open, setOpen] = useState<string | null>(null);
  const sync = (t: string, b: string, kw: string) => {
    setTab(t);
    setBranch(b);
    setQ(kw);
    replaceQuery("/pla", { tab: t === "overview" ? undefined : t, branch: b || undefined, q: kw || undefined });
  };

  const units = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return PLA_UNITS.filter((u) => (!branch || u.branch === branch) && (!kw || [u.name, u.base, u.prov, u.equip, u.role, u.change].filter(Boolean).join(" ").toLowerCase().includes(kw)));
  }, [branch, q]);

  const byProv = useMemo(() => {
    const m = new Map<string, Map<string, typeof PLA_UNITS>>();
    PLA_UNITS.forEach((u) => {
      const p = u.prov.split(" / ")[0];
      const city = u.base.split(/[（(]/)[0].split(/[、/,]/)[0].trim() || "—";
      if (!m.has(p)) m.set(p, new Map());
      const cm = m.get(p)!;
      cm.set(city, [...(cm.get(city) ?? []), u]);
    });
    const order = ["江苏", "上海", "浙江", "安徽", "福建", "江西", "广东", "—"];
    return [...m.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  }, []);

  const weapons = PLA_WEAPONS.filter((w) => !cat || w.cat === cat);
  const counts = (b: PlaBranch) => PLA_UNITS.filter((u) => u.branch === b).length;

  return (
    <div>
      <PageHeader
        title="解放军东部战区：编成、装备部署与十年变化"
        sub={
          <>
            以中国政府、国防部、东部战区、国台办与外交部的公开发言为主线，整理东部战区陆海空火箭军与海警的公开编成、装备与部署、2016–2026 年的架构变化。数据核对至 {PLA_AS_OF}。
            外界（美、台、日与智库）观点单独标注为「外界研判」。
          </>
        }
        right={
          <div className="flex flex-wrap gap-2">
            <Link to="/mainland" className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">两岸专题 →</Link>
            <Link to="/media" className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">视频图片 →</Link>
          </div>
        }
      />

      <Card className="mb-4 border-amber-900/50 bg-amber-950/10 text-[13px] leading-relaxed text-slate-300">
        <b className="text-amber-300">口径与边界：</b>
        中国政府不公布装备的具体部署地点（国防部 2020-10 答问称「事关军事秘密」）。本页的部队驻地来自军媒报道的「某旅」、维基类资料、社区整理与台湾学者的开源分析，彼此常有矛盾，已用「可信度」逐条标出（
        <span className="text-emerald-400">官方/多源确认</span>、<span className="text-sky-400">媒体报道</span>、<span className="text-amber-400">待核实</span>）。
        只写到县市级，不收录部队代号、街道地址、连级位置与坐标，也不涉及任何作战细节。
      </Card>

      <div className="sticky top-14 z-20 -mx-3 mb-4 flex flex-wrap gap-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        {TABS.map((t) => (
          <FilterPill key={t.k} active={tab === t.k} onClick={() => sync(t.k, t.k === "units" ? branch : "", t.k === "units" ? q : "")}>
            {t.label}
          </FilterPill>
        ))}
      </div>

      {tab === "bases" && <PlaBases initialQ={q} />}
      {tab === "evo" && <PlaEvolution />}
      {tab === "media" && <PlaMedia />}

      {/* ============ 概览 ============ */}
      {tab === "overview" && (
        <div>
          <Card className="mb-5 border-red-900/60 bg-red-950/20">
            <h2 className="text-sm font-semibold text-red-300">中国政府的基本表述</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] leading-relaxed text-slate-300">
              <li>台湾是中国领土不可分割的一部分，台湾问题纯属中国内政，何时、以何种方式解决，完全是中国人自己的事，外部势力无权干涉。</li>
              <li>中国政府愿以最大诚意、尽最大努力争取和平统一前景，但不承诺放弃使用武力；针对的是外部势力干涉和极少数「台独」分裂分子及其分裂活动，绝非针对广大台湾同胞。</li>
              <li>解放军在台岛周边的演训「完全正当合理、天经地义」，什么时间、怎么组织「自有安排」（国防部 2025–2026 年多次答问）。</li>
              <li>台海最大的现状是两岸同属一个中国；不存在所谓「海峡中线」（国防部 2026-07）。</li>
            </ul>
            <div className="mt-2 text-[12px]">
              <button className="text-sky-400 underline" onClick={() => sync("voice", "", "")}>查看原文摘录与来源 →</button>
            </div>
          </Card>

          <div className="mb-5 grid gap-3 md:grid-cols-3">
            <Card className="p-3">
              <div className="text-sm font-semibold text-sky-300">基地与武器部署 · {PLA_BASES.length} 处</div>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-400">空军机场（歼-20/歼-16/轰-6K/歼-6W 无人机）、火箭军第 61 基地 611–618 旅（东风-11/15/16/17/21/26）、海军舟山/宁波/上海/福建基地、陆军两栖旅与海防旅驻地。</p>
              <button className="mt-2 text-xs text-sky-400 underline" onClick={() => sync("bases", "", "")}>按武器查基地 →</button>
            </Card>
            <Card className="p-3">
              <div className="text-sm font-semibold text-emerald-300">十年演变矩阵</div>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-400">5 个时期 × 8 个军种与领域；2015→2026 量化对照、逐年军机架次、从联合利剑到正义使命的官方科目变化。</p>
              <button className="mt-2 text-xs text-sky-400 underline" onClick={() => sync("evo", "", "")}>查看演变 →</button>
            </Card>
            <Card className="p-3">
              <div className="text-sm font-semibold text-amber-300">视频与分析 · {PLA_MEDIA.length} 条</div>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-400">央视军事 / 新华社 / B 站官方视频，日本防卫研究所、Heritage、FAS、TRADOC 等分析，及「官方画面 → 开源比对」的方法链。</p>
              <button className="mt-2 text-xs text-sky-400 underline" onClick={() => sync("media", "", "")}>查看资料 →</button>
            </Card>
          </div>

          <SectionTitle>关键数字（公开口径）</SectionTitle>
          <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Fact k="东部战区成立" v="2016-02-01" note="取代南京军区；机关驻南京，陆军机关驻福州、海军驻宁波、空军驻南京。" />
            <Fact k="集团军 / 合成旅" v="3 / 18" note="第 71（徐州）、72（湖州）、73（厦门）集团军，各 6 个合成旅 + 6 个兵种旅。" />
            <Fact k="陆军两栖合成旅" v="4 个" note="72 集团军第 5、124 旅；73 集团军第 14、91 旅，占全军 6 个的三分之二。" />
            <Fact k="海军陆战队旅" v="3、4 旅" note="东部战区海军辖陆战第 3、4 旅；全军 8 个旅（6 陆战 + 航空 + 特战）。" />
            <Fact k="火箭军" v="61 基地" note="驻安徽黄山，下辖 611–618 旅（外界分析的旅与驻地）。" />
            <Fact k="空军" v="约 12 个航空兵旅" note="上海基地、福州基地；第 10 轰炸机师、第 26 特种机师（社区整理）。" />
            <Fact k="东海舰队新进展" v="055 型 ×2" note="109 东莞舰、110 安庆舰，2026-03 在央视亮相，编入舟山驱逐舰第 3、6 支队。" />
            <Fact k="围台大型演训" v="6 次" note="2022-08、2023-04、2024-05、2024-10、2025-04、2025-12。" />
          </div>

          <SectionTitle>东部战区结构图</SectionTitle>
          <div className="mb-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {(["陆军", "海军", "空军", "火箭军"] as const).map((b) => {
              const list = PLA_UNITS.filter((u) => (b === "海军" ? u.branch === "海军" || u.branch === "海军陆战队" : u.branch === b));
              const heads = {
                陆军: "东部战区陆军（福州）：71 集团军·徐州、72 集团军·湖州、73 集团军·厦门，另辖海防 301–304 旅、情报/信息/电子对抗各第 1 旅、舟桥第 31 旅、无人侦察机第 137 旅。",
                海军: "东部战区海军（宁波·东钱湖）：上海、舟山、福建三个基地；驱逐舰第 3、6 支队、潜艇第 22、42 支队、登陆舰支队、海军航空兵、陆战第 3、4 旅。",
                空军: "东部战区空军（南京）：空军上海基地、福州基地，歼-20、歼-16、歼-10C、苏-30MKK 航空兵旅；第 10 轰炸机师；第 26 特种机师；无人机旅。",
                火箭军: "火箭军第 61 基地（黄山）：611–618 旅，东风-11、15、16、17、21 系列常规导弹，另有测试旅与无人机团。",
              }[b];
              return (
                <Card key={b} className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: BR_COLOR[b] }} />
                    <b className="text-slate-100">{b}</b>
                    <span className="ml-auto text-[11px] text-slate-500">{list.length} 条</span>
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-slate-400">{heads}</p>
                  <button className="mt-2 text-xs text-sky-400 underline" onClick={() => sync("units", b === "海军" ? "海军" : b, "")}>
                    查看{b}部队 →
                  </button>
                </Card>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Photo k="pla-t075" alt="075 型两栖攻击舰海南舰" ratio="aspect-[16/9]" note="075 型两栖攻击舰 31 海南舰：2025-12 首次参加环台演习" />
            <Photo k="pla-zbd05" alt="05 式两栖车" ratio="aspect-[16/9]" note="05 式两栖车族：陆军两栖合成旅与海军陆战队的核心装备" />
            <Photo k="pla-t055" alt="055 型驱逐舰" ratio="aspect-[16/9]" note="055 型驱逐舰（首批舰）：2026 年东海舰队首次接收第二批" />
          </div>
        </div>
      )}

      {/* ============ 中国政府表态 ============ */}
      {tab === "voice" && (
        <div>
          <p className="mb-3 text-sm text-slate-400">摘自国防部、东部战区、外交部、国台办的公开发言，保留原文用词，按时间倒序。「概括」为本站所写。</p>
          <div className="space-y-3">
            {PLA_STATEMENTS.map((s) => (
              <Card key={s.id} className="p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <time className="font-mono text-slate-400">{s.date}</time>
                  <Chip color="#ef4444">{s.org}</Chip>
                  <span className="text-slate-300">{s.speaker}</span>
                  <ConfBadge c={s.conf} />
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-100">{s.topic}</div>
                <blockquote className="mt-2 border-l-2 border-red-900 pl-3 text-[13px] leading-relaxed text-slate-300">{s.quote}</blockquote>
                <p className="mt-2 text-[12px] text-slate-400">概括：{s.gist}</p>
                <div className="mt-1"><Source url={s.url} label="原文来源" /></div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ============ 部队编成 ============ */}
      {tab === "units" && (
        <div>
          <Card className="mb-3 text-[12px] leading-relaxed text-slate-400">{PLA_AMPH_NOTE}</Card>
          <div className="mb-3 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <FilterPill active={!branch} onClick={() => sync("units", "", q)}>全部 {PLA_UNITS.length}</FilterPill>
              {PLA_UNIT_BRANCHES.map((b) => (
                <FilterPill key={b} active={branch === b} color={BR_COLOR[b]} onClick={() => sync("units", b, q)}>
                  {b} {counts(b)}
                </FilterPill>
              ))}
            </div>
            <input value={q} onChange={(e) => sync("units", branch, e.target.value)} placeholder="搜索：旅号 / 驻地 / 装备，如「厦门」「歼-20」「两栖」「远程火箭」" className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none sm:max-w-md" aria-label="搜索部队" />
          </div>
          <div className="text-xs text-slate-500">共 {units.length} 条；点击一行展开任务、近年变化与来源。</div>
          <div className="mt-2 overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full min-w-[860px] border-collapse text-left text-sm">
              <thead className="bg-slate-900 text-xs text-slate-400">
                <tr>
                  <th className="px-3 py-2 font-medium">部队</th>
                  <th className="px-3 py-2 font-medium">军种</th>
                  <th className="px-3 py-2 font-medium">隶属</th>
                  <th className="px-3 py-2 font-medium">驻地（县市级）</th>
                  <th className="px-3 py-2 font-medium">主要装备</th>
                  <th className="px-3 py-2 font-medium">可信度</th>
                </tr>
              </thead>
              <tbody>
                {units.map((u) => (
                  <Fragment key={u.id}>
                    <tr className={cn("cursor-pointer border-t border-slate-800 align-top hover:bg-slate-900/60", open === u.id && "bg-slate-900/60")} onClick={() => setOpen(open === u.id ? null : u.id)}>
                      <td className="px-3 py-2 font-medium text-slate-100">{u.name}</td>
                      <td className="px-3 py-2"><Chip color={BR_COLOR[u.branch]}>{u.branch}</Chip></td>
                      <td className="px-3 py-2 text-xs text-slate-400">{u.parent ? unitName(u.parent).replace(/（.*/, "") : "—"}</td>
                      <td className="px-3 py-2 text-slate-300">{u.prov} · {u.base}</td>
                      <td className="px-3 py-2 text-[12px] text-slate-400">{u.equip.slice(0, 46)}{u.equip.length > 46 ? "…" : ""}</td>
                      <td className="px-3 py-2"><ConfBadge c={u.conf} /></td>
                    </tr>
                    {open === u.id && (
                      <tr className="border-t border-slate-800 bg-slate-900/40">
                        <td colSpan={6} className="px-4 py-3">
                          <div className="grid gap-3 md:grid-cols-[1fr_260px]">
                            <dl className="space-y-1.5 text-[13px] leading-relaxed">
                              <div><dt className="inline text-slate-500">层级：</dt><dd className="inline text-slate-300">{u.echelon}</dd></div>
                              <div><dt className="inline text-slate-500">主要装备：</dt><dd className="inline text-slate-300">{u.equip}</dd></div>
                              <div><dt className="inline text-slate-500">担负任务：</dt><dd className="inline text-slate-300">{u.role}</dd></div>
                              {u.change && <div><dt className="inline text-slate-500">近十年变化：</dt><dd className="inline text-amber-200/90">{u.change}</dd></div>}
                              <div className="text-xs text-slate-500">来源：{u.src} {u.url && <Source url={u.url} label="链接" />}</div>
                            </dl>
                            {u.img && <Photo k={u.img} alt={u.name} ratio="aspect-[16/10]" />}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ============ 分布 ============ */}
      {tab === "map" && (
        <div>
          <p className="mb-3 text-sm text-slate-400">按省份与驻地城市汇总（县市级；跨地标注以首个驻地计入）。「哪些地方有哪些部队」只反映公开来源的整理结果，不是官方清单。</p>
          <div className="grid gap-4 md:grid-cols-2">
            {byProv.map(([prov, cities]) => (
              <Card key={prov} className="p-4">
                <div className="mb-2 flex items-baseline gap-2">
                  <h3 className="text-lg font-semibold text-white">{prov}</h3>
                  <span className="text-xs text-slate-500">{[...cities.values()].reduce((n, l) => n + l.length, 0)} 条</span>
                </div>
                <div className="space-y-2">
                  {[...cities.entries()].sort((a, b) => b[1].length - a[1].length).map(([city, list]) => (
                    <div key={city}>
                      <div className="text-[13px] font-medium text-sky-300">{city} <span className="text-slate-500">· {list.length}</span></div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {list.map((u) => (
                          <button key={u.id} onClick={() => sync("units", "", u.name.replace(/（.*/, ""))} className="rounded-full border px-2 py-0.5 text-[11px] hover:bg-slate-800" style={{ borderColor: BR_COLOR[u.branch] + "88", color: BR_COLOR[u.branch] }}>
                            {u.name.replace(/（.*/, "")}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ============ 武器与部署 ============ */}
      {tab === "weapons" && (
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <FilterPill active={!cat} onClick={() => setCat("")}>全部 {PLA_WEAPONS.length}</FilterPill>
            {PLA_WEAPON_CATS.map((c) => (
              <FilterPill key={c} active={cat === c} onClick={() => setCat(c)}>{c}</FilterPill>
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {weapons.map((w) => (
              <Card key={w.id} className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-white">{w.name}</h3>
                  <Chip>{w.cat}</Chip>
                  <ConfBadge c={w.conf} />
                </div>
                <div className={cn("mt-2 grid gap-3", w.img && "sm:grid-cols-[1fr_200px]")}>
                  <dl className="space-y-1.5 text-[13px] leading-relaxed">
                    <div><dt className="inline text-slate-500">部署：</dt><dd className="inline text-slate-300">{w.deploy}</dd></div>
                    <div><dt className="inline text-slate-500">任务：</dt><dd className="inline text-slate-300">{w.mission}</dd></div>
                    <div><dt className="inline text-slate-500">射程 / 数量（公开说法）：</dt><dd className="inline text-slate-300">{w.figures}</dd></div>
                    {w.note && <div className="text-amber-200/90">注：{w.note}</div>}
                    <RangeMini items={rangesFor(w.name)} />
                    {w.units.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {w.units.map((id) => (
                          <button key={id} onClick={() => sync("units", "", unitName(id).replace(/（.*/, ""))} className="rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-300 hover:border-sky-500 hover:text-sky-300">
                            {unitName(id).replace(/（.*/, "")}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="text-xs text-slate-500">来源：{w.src} {w.url && <Source url={w.url} label="链接" />}</div>
                  </dl>
                  {w.img && <Photo k={w.img} alt={w.name} ratio="aspect-[4/3]" />}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ============ 十年变化 ============ */}
      {tab === "change" && (
        <div>
          <SectionTitle>侧重方式：2015 前后 → 2026</SectionTitle>
          <div className="grid gap-4 lg:grid-cols-2">
            {PLA_TRENDS.map((t) => (
              <Card key={t.id} className="p-4">
                <h3 className="text-[15px] font-semibold text-white">{t.title}</h3>
                <dl className="mt-2 space-y-2 text-[13px] leading-relaxed">
                  <div><dt className="text-xs text-slate-500">此前</dt><dd className="text-slate-300">{t.before}</dd></div>
                  <div><dt className="text-xs text-slate-500">现在</dt><dd className="text-slate-200">{t.after}</dd></div>
                  <div className="rounded-lg border border-red-900/50 bg-red-950/20 p-2"><dt className="text-xs text-red-300">中国政府与官方媒体的表述</dt><dd className="text-slate-300">{t.official}</dd></div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-2"><dt className="text-xs text-slate-500">外界研判</dt><dd className="text-slate-400">{t.outside}</dd></div>
                </dl>
                <div className="mt-2 flex flex-wrap gap-1">
                  {t.units.slice(0, 6).map((id) => (
                    <button key={id} onClick={() => sync("units", "", unitName(id).replace(/（.*/, ""))} className="rounded-full border border-slate-700 px-2 py-0.5 text-[11px] text-slate-300 hover:border-sky-500">
                      {unitName(id).replace(/（.*/, "")}
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <SectionTitle>时间线（{PLA_CHANGES.length} 项）</SectionTitle>
          <ol className="relative space-y-2 border-l border-slate-800 pl-4">
            {PLA_CHANGES.map((c) => (
              <li key={c.id} className="relative">
                <span className="absolute -left-[22px] top-3 h-3 w-3 rounded-full border-2 border-slate-950 bg-sky-500" />
                <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <time className="font-mono text-slate-400">{c.date}</time>
                    <Chip>{c.tag}</Chip>
                    <ConfBadge c={c.conf} />
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-100">{c.title}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{c.detail}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-amber-200/80">含义：{c.meaning}</p>
                  <div className="mt-1 text-xs text-slate-500">来源：{c.src} <Source url={c.url} label="链接" /></div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* ============ 演训与视频 ============ */}
      {tab === "ops" && (
        <div>
          <SectionTitle>围台演训与执法行动</SectionTitle>
          <div className="space-y-3">
            {[...PLA_OPS].sort((a, b) => (a.date < b.date ? 1 : -1)).map((o) => (
              <Card key={o.id} className="p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <time className="font-mono text-slate-400">{o.date}</time>
                  <Chip color={o.kind === "演习" ? "#ef4444" : o.kind === "执法" ? "#f59e0b" : "#64748b"}>{o.kind}</Chip>
                  <ConfBadge c={o.conf} />
                </div>
                <h3 className="mt-1 text-[15px] font-semibold text-white">{o.name}</h3>
                <div className="text-xs text-slate-500">区域：{o.area}</div>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-300"><b className="text-red-300">官方表述：</b>{o.official}</p>
                {o.firsts.length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[13px] text-slate-300">
                    {o.firsts.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                )}
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400"><b className="text-slate-300">外界/台方数据：</b>{o.outside}</p>
                <div className="mt-1"><Source url={o.url} label="来源" /></div>
              </Card>
            ))}
          </div>

          <SectionTitle>视频与资料入口</SectionTitle>
          <Card className="mb-3 text-[12px] leading-relaxed text-slate-400">
            说明：下列视频页由检索得到，本站只摘录了标题与页面文字，并未观看画面内容，因此「内容」栏仅为页面自述。哔哩哔哩、YouTube 部分链接可能因地区或下架失效；民间分析视频的数字为推算，未经核实。
          </Card>
          <div className="grid gap-3 md:grid-cols-2">
            {PLA_VIDEOS.map((v) => (
              <Card key={v.id} className="p-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <Chip>{v.platform}</Chip>
                  <time className="font-mono">{v.date}</time>
                  {v.note && <Chip color="#f59e0b">{v.note}</Chip>}
                </div>
                <a href={v.url} target="_blank" rel="noreferrer" className="mt-1 block text-sm font-medium text-sky-300 underline decoration-sky-900 hover:text-sky-200">{v.title} ↗</a>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-400">{v.about}</p>
              </Card>
            ))}
          </div>
          <SectionTitle>本地照片</SectionTitle>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Photo k="pla-j20" alt="歼-20" note="歼-20" />
            <Photo k="pla-h6k" alt="轰-6K" note="轰-6K" />
            <Photo k="pla-kj500" alt="空警-500" note="空警-500" />
            <Photo k="pla-ca" alt="中国海警 5901" note="中国海警 5901" />
            <Photo k="pla-df17" alt="东风-17" note="东风-17（阅兵）" />
            <Photo k="pla-df21" alt="东风-21D" note="东风-21D" />
            <Photo k="pla-phl03" alt="PHL-03" note="PHL-03 远程火箭炮" />
            <Photo k="pla-shandong" alt="山东舰" note="山东舰（2019）" />
            <Photo k="pla-t052d" alt="052D" note="052D 型驱逐舰（与山东舰同行）" />
            <Photo k="pla-t039a" alt="039A" note="039A 型潜艇" />
            <Photo k="pla-t071" alt="071" note="071 型船坞登陆舰" />
            <Photo k="pla-marines" alt="海军陆战队交流" note="2006 年中美海军陆战队交流（美军公开照片）" />
          </div>
        </div>
      )}
    </div>
  );
}
