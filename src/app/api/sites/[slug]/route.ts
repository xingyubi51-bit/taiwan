import { getSiteDetail } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const detail = await getSiteDetail(decodeURIComponent(slug));
  if (!detail) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(detail);
}
