import { useMemo, useState } from "react";
import { DEFENSE_LAYERS, LANDINGS, MAINLAND_STANCE, TAG_LABEL, type Landing } from "../data/landing";
import { OOB } from "../data/oob";
import { GEO, VIEWS, proj } from "../lib/geo";
import { Card, Chip, ConfBadge, FilterPill, PageHeader, Photo, SectionTitle } from "../components/ui";
import { Link, replaceQuery, useRoute } from "../lib/router";
import { cn } from "../utils/cn";

const AREA_COLOR: Record<string, string> = { 北部: "#f97316", 中部: "#eab308", 南部: "#ef4444", 东部: "#a78bfa", 离岛: "#38bdf8" };

export default function LandingPage() {
  const { query } = useRoute();
  const [area, setArea] = useState(query.get("area") ?? "");
  const [kind, setKind] = useState(query.get("kind") ?? "");
  const [tag, setTag] = useState(query.get("tag") ?? "");
  const [sel, setSel] = useState<string>(query.get("id") ?? "sishu");

  const update = (a: string, k: string, t: string) => {
    setArea(a);
    setKind(k);
    setTag(t);
    replaceQuery("/landing", { area: a || undefined, kind: k || undefined, tag: t || undefined });
  };

  const list = useMemo(() => LANDINGS.filter((l) => (!area || l.area === area) && (!kind || l.kind === kind) && (!tag || l.tags.includes(tag as never))), [area, kind, tag]);
  const cur = LANDINGS.find((l) => l.id === sel) ?? LANDINGS[0];
  const vb = VIEWS.taiwanTight;
  const u = vb.w / 520;

  return (
    <div>
      <PageHeader
        title="公开研判的重点滩岸、港口与台方防备"
        sub="汇总台方官员公开说法、台媒报道与美国智库公开研究中被反复讨论的 20 来处滩岸/港口，逐处列出外界研判的有利与不利因素、台方公开的防备与演练、对应部队番号，并附防御工事与设施照片。"
        right={<Link to="/sim" className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500">地图动画演示（汉光四阶段）→</Link>}
      />

      <Card className="mb-4 border-red-900/60 bg-red-950/20">
        <h2 className="text-sm font-semibold text-red-300">中国政府的基本立场（先说明）</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-300">
          {MAINLAND_STANCE.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">本页仅整理他方公开信息用于研究与科普，不含非公开内容，不描述任何作战细节，也不代表中国政府的任何行动安排。</p>
      </Card>

      <div className="mb-4 grid gap-3 md:grid-cols-3">
        {[
          { c: "#ef4444", t: "台方公开「红滩」4 处", d: "宝斗厝、海湖（北部）、甲南（中部）、喜树（南部）。陆军参谋长 2023-01 记者会称：这是可实施大规模正规登陆的滩岸，判明敌意后会在此布雷；喜树距台南基地约 5 公里，甲南距清泉岗约 10 公里，北部者距台北约 25 公里。" },
          { c: "#f97316", t: "易思安列 14 处", d: "美国智库学者易思安（Ian Easton）依地形盘点：金山中角湾/下寮、万里翡翠湾、贡寮福隆、头城、壮围、罗东、宜兰滩、林口、芦竹、布袋、林园、加禄堂等；这些点位近年也是台军汉光演习的想定区域。" },
          { c: "#38bdf8", t: "「国防院」扩至 20 处", d: "台防务部门智库「国防安全研究院」在年度报告中把防守点扩大到约 20 处，纳入花莲（北滨、美仑溪口）、台东（知本）与澎湖等过去非传统方向（《台北时报》2026-05-17）。" },
        ].map((x) => (
          <Card key={x.t}>
            <div className="flex items-center gap-2 text-sm font-semibold text-white"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: x.c }} />{x.t}</div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{x.d}</p>
          </Card>
        ))}
      </div>

      <div className="sticky top-14 z-20 -mx-3 mb-4 space-y-2 border-b border-slate-800 bg-slate-950/95 px-3 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border sm:px-4">
        <div className="flex flex-wrap gap-2">
          <FilterPill active={!area} onClick={() => update("", kind, tag)}>全部区域 {LANDINGS.length}</FilterPill>
          {Object.keys(AREA_COLOR).map((a) => (
            <FilterPill key={a} active={area === a} color={AREA_COLOR[a]} onClick={() => update(a, kind, tag)}>{a}</FilterPill>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-slate-700 sm:block" />
          {["滩岸", "港口"].map((k) => (
            <FilterPill key={k} active={kind === k} onClick={() => update(area, kind === k ? "" : k, tag)}>{k}</FilterPill>
          ))}
          <FilterPill active={tag === "MND4"} color="#ef4444" onClick={() => update(area, kind, tag === "MND4" ? "" : "MND4")}>仅台方公开 4 处</FilterPill>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#071326]">
            <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} className="block aspect-[4/5] w-full max-h-[640px] select-none sm:aspect-[5/6]" role="img" aria-label="台湾滩岸与港口示意图">
              <rect x={-3000} y={-3000} width={8000} height={8000} fill="#06122a" />
              {GEO.paths.map((p, i) => (
                <path key={i} d={p} fill={i === 1 ? "#1d3a2b" : "#16253b"} stroke={i === 1 ? "#4ade80" : "#4b6283"} strokeWidth={(i === 1 ? 1 : 0.7) * u} strokeLinejoin="round" />
              ))}
              {OOB.filter((o) => o.side === "TW" && o.branch === "空军" && o.lat && o.echelon === "联队").map((o) => {
                const [x, y] = proj(o.lat!, o.lng!);
                return (
                  <g key={o.id} transform={`translate(${x} ${y})`} style={{ pointerEvents: "none" }}>
                    <path d={`M0 ${-4 * u}L${4 * u} ${3 * u}H${-4 * u}Z`} fill="#22c55e" stroke="#fff" strokeWidth={0.8 * u} />
                    <text y={11 * u} textAnchor="middle" fontSize={7.5 * u} fill="#86efac" stroke="#020617" strokeWidth={2.2 * u} paintOrder="stroke">{o.num}</text>
                  </g>
                );
              })}
              {list.map((l) => {
                const [x, y] = proj(l.lat, l.lng);
                const c = l.tags.includes("MND4") ? "#ef4444" : AREA_COLOR[l.area];
                const on = sel === l.id;
                return (
                  <g key={l.id} transform={`translate(${x} ${y})`} onClick={() => { setSel(l.id); }} style={{ cursor: "pointer" }} role="button" tabIndex={0} aria-label={l.name} onKeyDown={(e) => e.key === "Enter" && setSel(l.id)}>
                    {l.tags.includes("MND4") && <circle r={9 * u} fill="none" stroke="#ef4444" strokeWidth={1 * u} className="sim-pulse" />}
                    {l.kind === "港口" ? (
                      <path d={`M0 ${-6 * u}L${6 * u} 0L0 ${6 * u}L${-6 * u} 0Z`} fill={c} stroke={on ? "#fde047" : "#fff"} strokeWidth={(on ? 2 : 1) * u} />
                    ) : (
                      <circle r={(on ? 6.5 : 5) * u} fill={c} stroke={on ? "#fde047" : "#fff"} strokeWidth={(on ? 2 : 1) * u} />
                    )}
                    <text x={8 * u} y={3 * u} fontSize={8 * u} fill={on ? "#fde047" : "#f1f5f9"} stroke="#020617" strokeWidth={2.4 * u} paintOrder="stroke" style={{ pointerEvents: "none" }}>{l.name.split(" ")[0]}</text>
                  </g>
                );
              })}
            </svg>
            <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-800 px-3 py-2 text-[11px] text-slate-400">
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />台方公开「红滩」</span>
              <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-orange-500" />北部 / <span className="text-yellow-400">中部</span> / <span className="text-violet-400">东部</span> 其他滩岸</span>
              <span>◆ 港口</span>
              <span><span className="text-green-400">▲</span> 空军联队</span>
              <span>坐标为乡镇级近似</span>
            </div>
          </div>
          <div className="grid max-h-72 grid-cols-2 gap-1.5 overflow-y-auto rounded-xl border border-slate-800 p-2 sm:grid-cols-3">
            {list.map((l) => (
              <button key={l.id} onClick={() => setSel(l.id)} className={cn("rounded-lg border px-2 py-1.5 text-left text-xs transition", sel === l.id ? "border-sky-500 bg-sky-500/10 text-white" : "border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200")}>
                <span className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: l.tags.includes("MND4") ? "#ef4444" : AREA_COLOR[l.area] }} />
                {l.name}
                <span className="ml-1 text-[10px] text-slate-500">{l.kind}</span>
              </button>
            ))}
          </div>
        </div>

        <Detail l={cur} />
      </div>

      <SectionTitle>台方公开的整体防备思路（重层嚇阻 · 四层）</SectionTitle>
      <p className="mb-3 text-sm text-slate-400">台方「整体防卫构想」：战力防护、滨海决胜、滩岸歼敌（2017 年起提出）；2026 年训练主轴为「多域拒止、韧性防卫」。以下四层按汉光 41/42 号公开想定整理，括号内为来源。</p>
      <div className="grid gap-3 md:grid-cols-2">
        {DEFENSE_LAYERS.map((d, i) => (
          <Card key={d.name}>
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-600 text-xs font-bold text-white">{i + 1}</span>
              <h3 className="text-sm font-semibold text-white">{d.name.replace(/^第.层 · /, "")}</h3>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{d.desc}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-300">
              {d.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <a href={d.src.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-sky-400 underline">{d.src.label} ↗</a>
          </Card>
        ))}
      </div>

      <SectionTitle>防御工事与设施（公开照片）</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Photo k="tw-obstacle" alt="海滩反登陆桩" note="海滩反登陆桩（拒马类障碍）" />
        <Photo k="tw-zhaishan" alt="金门翟山坑道" note="金门翟山坑道：台方公开的坑道工事类型" />
        <Photo k="hf3" alt="雄风三型" note="雄风三型岸基反舰导弹发射车" />
        <Photo k="tw-thunder2000" alt="雷霆2000" note="雷霆2000 多管火箭炮（滩岸区域火力）" />
        <Photo k="s-chihhang" alt="志航基地" note="志航基地：东部战力保存与地下设施" />
        <Photo k="s-hualien" alt="花莲佳山基地" note="花莲佳山：地下机库（公开报道）" />
        <Photo k="tw-m60a3" alt="M60A3" note="M60A3 战车：机动反击预备队" />
        <Photo k="tw-aav7" alt="AAV-7" note="陆战队 AAV-7 两栖突击车" />
      </div>
    </div>
  );
}

function Detail({ l }: { l: Landing }) {
  const units = l.units.map((id) => OOB.find((o) => o.id === id)).filter(Boolean) as typeof OOB;
  return (
    <div className="space-y-3 lg:sticky lg:top-32 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto lg:pr-1">
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold text-white">{l.name}</h2>
          <Chip color={AREA_COLOR[l.area]}>{l.area}</Chip>
          <Chip>{l.kind}</Chip>
          <ConfBadge c={l.conf} />
        </div>
        <div className="mt-1 text-xs text-slate-500">{l.admin}</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {l.tags.map((t) => (
            <Chip key={t} color={t === "MND4" ? "#ef4444" : undefined}>{TAG_LABEL[t]}</Chip>
          ))}
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-slate-300"><b className="text-slate-100">邻近要地：</b>{l.near}</p>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2">
        <Card className="border-emerald-900/50">
          <h3 className="text-sm font-semibold text-emerald-300">外界研判的有利因素</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-300">{l.pros.map((x) => <li key={x}>{x}</li>)}</ul>
        </Card>
        <Card className="border-amber-900/50">
          <h3 className="text-sm font-semibold text-amber-300">外界研判的限制因素</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-300">{l.cons.map((x) => <li key={x}>{x}</li>)}</ul>
        </Card>
      </div>
      <Card className="border-sky-900/60">
        <h3 className="text-sm font-semibold text-sky-300">台方公开的防备、演练与工事</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-300">{l.defenses.map((x) => <li key={x}>{x}</li>)}</ul>
      </Card>
      <Card>
        <h3 className="text-sm font-semibold text-white">相关部队（番号）</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {units.map((o) => (
            <Link key={o.id} to={`/units?q=${encodeURIComponent((o.num ?? o.name).split("（")[0].split(" / ")[0])}`} className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-slate-200 hover:border-sky-500">
              <span className="font-mono text-emerald-300">{o.num ?? "—"}</span> · {o.name}
            </Link>
          ))}
        </div>
        <div className="mt-3 space-y-1 text-xs">
          {l.src.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="block text-sky-400 underline decoration-sky-900 hover:text-sky-300">{s.label} ↗</a>
          ))}
        </div>
      </Card>
      {l.img && <Photo k={l.img} alt={l.name} note="公开景观/设施照片，非军事设施位置说明" />}
    </div>
  );
}
