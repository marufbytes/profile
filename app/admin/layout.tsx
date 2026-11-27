import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Portfolio Content Management System for Maruf Ahammed.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-light-scope min-h-screen bg-slate-50 text-slate-900">
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
