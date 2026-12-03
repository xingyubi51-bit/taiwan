"use client";

import { useCallback, useEffect, useState } from "react";
import { ADMIN_ENTITIES, type Field } from "@/lib/admin-fields";
import { FullUrl } from "./FullUrl";

type Opt = { id: number; label: string };
type Options = { site: Opt[]; unit: Opt[]; equipment: Opt[]; event: Opt[] };

const ENTITY_TYPE_LABEL: [string, string][] = [
  ["site", "地图点位/防线/基地"],
  ["unit", "部队/单位"],
  ["equipment", "装备"],
  ["event", "时间线事件"],
];

const inputCls =
  "w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-sm text-slate-100 outline-none focus:border-sky-500";

export default function AdminClient() {
  const [entity, setEntity] = useState("sites");
  const [form, setForm] = useState<Record<string, string>>({});
  const [opts, setOpts] = useState<Options | null>(null);
  const [rows, setRows] = useState<Opt[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [token, setToken] = useState("");

  const cfg = ADMIN_ENTITIES[entity];

  const loadOpts = useCallback(async () => {
    const r = await fetch("/api/admin/options", { cache: "no-store" });
    setOpts(await r.json());
  }, []);
  const loadRows = useCallback(async (e: string) => {
    const r = await fetch(`/api/admin/${e}`, { cache: "no-store" });
    const j = await r.json();
    setRows(j.rows ?? []);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadOpts();
    setToken(localStorage.getItem("admin_token") ?? "");
  }, [loadOpts]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadRows(entity);
  }, [entity, loadRows]);

  const headers = { "Content-Type": "application/json", "x-admin-token": token };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const r = await fetch(`/api/admin/${entity}`, { method: "POST", headers, body: JSON.stringify(form) });
    const j = await r.json();
    if (r.ok) {
      setMsg({ ok: true, text: "已保存 ✔（地图/页面刷新后即可看到）" });
      setForm({});
      loadRows(entity);
      loadOpts();
    } else {
      setMsg({ ok: false, text: j.error ?? "保存失败" });
    }
  }

  async function del(id: number) {
    if (!confirm("确认删除？")) return;
    const r = await fetch(`/api/admin/${entity}?id=${id}`, { method: "DELETE", headers });
    if (r.ok) {
      loadRows(entity);
      loadOpts();
    } else setMsg({ ok: false, text: (await r.json()).error ?? "删除失败" });
  }

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function renderField(f: Field) {
    const common = { value: form[f.name] ?? "", onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(f.name, ev.target.value) };
    switch (f.type) {
      case "textarea":
        return <textarea rows={3} className={inputCls} {...common} />;
      case "line":
        return <textarea rows={4} className={`${inputCls} font-mono`} placeholder={"121.43,25.17\n121.37,25.12"} {...common} />;
      case "number":
        return <input type="number" step="any" className={inputCls} {...common} />;
      case "select":
        return (
          <select className={inputCls} {...common}>
            <option value="">{f.required ? "请选择…" : "（默认）"}</option>
            {f.options?.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        );
      case "site":
      case "equipment": {
        const list = (f.type === "site" ? opts?.site : opts?.equipment) ?? [];
        return (
          <select className={inputCls} {...common}>
            <option value="">{f.required ? "请选择…" : "（无）"}</option>
            {list.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
        );
      }
      case "entity": {
        const t = (form.entityType ?? "") as keyof Options | "";
        const list = t ? opts?.[t] ?? [] : [];
        return (
          <div className="grid grid-cols-2 gap-2">
            <select className={inputCls} value={form.entityType ?? ""} onChange={(ev) => setForm((x) => ({ ...x, entityType: ev.target.value, entityId: "" }))}>
              <option value="">对象类型…</option>
              {ENTITY_TYPE_LABEL.map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
            <select className={inputCls} value={form.entityId ?? ""} onChange={(ev) => set("entityId", ev.target.value)}>
              <option value="">选择具体对象…</option>
              {list.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </div>
        );
      }
      default:
        return <input type="text" placeholder={f.placeholder} className={inputCls} {...common} />;
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-white">数据录入 / 补充</h1>
        <p className="mt-1 text-sm text-slate-400">
          在此手动添加或删除点位、部队、装备、布置、到货、时间线、图片/视频与记录。其他 AI 或脚本也可直接 POST JSON 到
          <code className="mx-1 rounded bg-slate-800 px-1">/api/admin/&#123;sites|units|equipment|deployments|deliveries|events|media|records&#125;</code>。
        </p>
        <p className="mt-1 text-xs text-slate-500">
          本页网址：<FullUrl path="/admin" />
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          管理令牌（仅当服务器设置了 ADMIN_TOKEN 时需要）：
          <input
            value={token}
            onChange={(e) => {
              setToken(e.target.value);
              localStorage.setItem("admin_token", e.target.value);
            }}
            type="password"
            className="w-48 rounded border border-slate-700 bg-slate-900 px-2 py-1"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        {Object.entries(ADMIN_ENTITIES).map(([k, v]) => (
          <button
            key={k}
            onClick={() => {
              setEntity(k);
              setForm({});
              setMsg(null);
            }}
            className={`rounded-full border px-3 py-1 ${entity === k ? "border-sky-500 bg-sky-500/10 text-sky-300" : "border-slate-700 text-slate-400 hover:text-white"}`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <h2 className="font-semibold text-white">新增：{cfg.label}</h2>
          {cfg.fields.map((f) => (
            <label key={f.name} className="block text-xs text-slate-400">
              <span className="mb-1 block">
                {f.label}
                {f.required && <span className="text-red-400"> *</span>}
              </span>
              {renderField(f)}
            </label>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400">保存</button>
            {msg && <span className={`text-sm ${msg.ok ? "text-emerald-400" : "text-red-400"}`}>{msg.text}</span>}
          </div>
        </form>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <h2 className="mb-2 font-semibold text-white">已有条目 ({rows.length})</h2>
          <ul className="max-h-[640px] space-y-1 overflow-y-auto text-xs">
            {rows.map((r) => (
              <li key={r.id} className="flex items-start gap-2 rounded border border-slate-800 px-2 py-1.5">
                <span className="min-w-0 flex-1 break-words text-slate-300">{r.label}</span>
                <button onClick={() => del(r.id)} className="shrink-0 text-red-400 hover:underline">删除</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
