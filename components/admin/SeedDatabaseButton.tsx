"use client";

import { useState } from "react";
import { Database, Loader2 } from "lucide-react";
import { seedInitialPortfolioDataAction } from "@/app/actions/portfolio";
import { AdminToast, type ToastState } from "@/components/admin/AdminUI";

export function SeedDatabaseButton() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  async function handleSeed() {
    setLoading(true);
    const res = await seedInitialPortfolioDataAction();
    setLoading(false);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={handleSeed}
        disabled={loading}
        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer disabled:opacity-60 shadow-2xs"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Database className="w-4 h-4" />
        )}
        <span>Sync / Upsert Seed Data</span>
      </button>
      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
