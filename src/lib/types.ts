import type { InferSelectModel } from "drizzle-orm";
import type {
  deliveries,
  equipment,
  events,
  media,
  records,
  sites,
  units,
} from "@/db/schema";

export type SiteRow = InferSelectModel<typeof sites>;
export type UnitRow = InferSelectModel<typeof units>;
export type EquipmentRow = InferSelectModel<typeof equipment>;
export type EventRow = InferSelectModel<typeof events>;
export type MediaRow = InferSelectModel<typeof media>;
export type RecordRow = InferSelectModel<typeof records>;
export type DeliveryRow = InferSelectModel<typeof deliveries>;

export type MapSite = {
  id: number;
  slug: string;
  name: string;
  affiliation: string;
  type: string;
  region: string | null;
  lat: number;
  lng: number;
  geometry: { type: string; coordinates: [number, number][] } | null;
  summary: string | null;
  status: string | null;
  confidence: string;
  equipSlugs: string[];
};

export type SiteDetail = {
  site: SiteRow;
  units: UnitRow[];
  unitMedia: Record<number, MediaRow[]>;
  deployments: {
    id: number;
    quantity: number | null;
    asOf: string | null;
    note: string | null;
    confidence: string;
    equipment: { slug: string; name: string; tier: string; status: string; category: string | null };
  }[];
  records: RecordRow[];
  media: MediaRow[];
  events: EventRow[];
};

export type EquipmentDetail = {
  equipment: EquipmentRow;
  deployments: {
    id: number;
    quantity: number | null;
    asOf: string | null;
    note: string | null;
    confidence: string;
    site: { slug: string; name: string; affiliation: string; type: string };
  }[];
  deliveries: DeliveryRow[];
  records: RecordRow[];
  media: MediaRow[];
};
