import type { Metadata } from "next";
import AdminClient from "@/components/AdminClient";

export const metadata: Metadata = { title: "数据录入 · 台海态势" };

export default function AdminPage() {
  return <AdminClient />;
}
