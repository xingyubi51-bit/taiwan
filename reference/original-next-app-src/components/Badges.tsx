import { AFFILIATIONS, CONFIDENCE, COUNTRIES, EQUIP_STATUS, EVENT_KINDS, SITE_TYPES } from "@/lib/constants";

export function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] leading-4"
      style={{ borderColor: color + "88", color, background: color + "18" }}
    >
      {children}
    </span>
  );
}

export function ConfBadge({ value }: { value: string }) {
  const c = CONFIDENCE[value] ?? CONFIDENCE.reported;
  return <Badge color={c.color}>{c.label}</Badge>;
}

export function StatusBadge({ value }: { value: string }) {
  const c = EQUIP_STATUS[value] ?? { label: value, color: "#94a3b8" };
  return <Badge color={c.color}>{c.label}</Badge>;
}

export function AffBadge({ value }: { value: string }) {
  const c = AFFILIATIONS[value] ?? { label: value, color: "#94a3b8" };
  return <Badge color={c.color}>{c.label}</Badge>;
}

export function CountryBadge({ value }: { value: string }) {
  const c = COUNTRIES[value] ?? { label: value, color: "#94a3b8" };
  return <Badge color={c.color}>{c.label}</Badge>;
}

export function KindBadge({ value }: { value: string }) {
  return <Badge color="#a1a1aa">{EVENT_KINDS[value] ?? value}</Badge>;
}

export function TypeBadge({ value }: { value: string }) {
  return <Badge color="#94a3b8">{SITE_TYPES[value] ?? value}</Badge>;
}

export function TierBadge({ value }: { value: string }) {
  return value === "special" ? (
    <Badge color="#f97316">特殊 · 战局关键</Badge>
  ) : (
    <Badge color="#38bdf8">常规装备</Badge>
  );
}
