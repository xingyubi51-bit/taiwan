import type { Metadata } from "next";
import MapView from "@/components/MapView";

export const metadata: Metadata = { title: "3D 地图 · 台海态势" };
export const dynamic = "force-dynamic";

export default async function MapPage({ searchParams }: { searchParams: Promise<{ site?: string }> }) {
  const { site } = await searchParams;
  return <MapView initialSite={site} />;
}
