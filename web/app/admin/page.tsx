import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminDashboard } from "./dashboard";
import { adminConfigured, SESSION_COOKIE, verifySession } from "@/lib/auth";
import { getEnquiries, getSite } from "@/lib/store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Management", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!adminConfigured()) redirect("/admin/login");
  const jar = await cookies();
  if (!verifySession(jar.get(SESSION_COOKIE)?.value)) redirect("/admin/login");
  return <AdminDashboard initial={await getSite()} enquiries={await getEnquiries()} />;
}
