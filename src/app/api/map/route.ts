import { getMapSites, listEquipment } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [sites, equip] = await Promise.all([getMapSites(), listEquipment({})]);
    const used = new Set(sites.flatMap((s) => s.equipSlugs));
    const equipment = equip.filter((e) => used.has(e.slug)).map((e) => ({ slug: e.slug, name: e.name }));
    return Response.json({ sites, equipment, updatedAt: new Date().toISOString() });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
