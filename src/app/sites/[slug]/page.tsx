import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FullUrl } from "@/components/FullUrl";
import { SiteDetailView } from "@/components/SiteDetailView";
import { getSiteDetail } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = await getSiteDetail(slug);
  return { title: d ? `${d.site.name} · 台海态势` : "点位未找到" };
}

export default async function SitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = await getSiteDetail(slug);
  if (!detail) notFound();
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-8">
      <div className="flex items-center justify-between text-sm">
        <Link href="/sites" className="text-slate-400 hover:text-white">← 全部点位</Link>
        <Link href={`/map?site=${slug}`} className="rounded bg-emerald-500/15 px-3 py-1 text-emerald-300 hover:bg-emerald-500/25">
          📍 在 3D 地图中定位
        </Link>
      </div>
      <div className="text-xs text-slate-500">
        本页网址：<FullUrl path={`/sites/${slug}`} />
      </div>
      <SiteDetailView detail={detail} />
    </div>
  );
}
