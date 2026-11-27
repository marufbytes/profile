"use client";

import { useState } from "react";
import { Database, Info, Loader2 } from "lucide-react";
import { seedInitialPortfolioDataAction } from "@/app/actions/portfolio";
import { AdminToast, type ToastState } from "@/components/admin/AdminUI";

export function SeedDatabaseButton() {
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  async function handleSeed() {
    setLoading(true);
    const res = await seedInitialPortfolioDataAction();
    setLoading(false);
    setConfirmOpen(false);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors cursor-pointer shadow-2xs"
      >
        <Database className="w-4 h-4" />
        <span>Seed Missing Data</span>
      </button>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-6 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  Seed Missing Data?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  This adds only the <strong>missing</strong> default records
                  (profile, projects, publications, experience, education,
                  skills, certifications, clubs).
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Existing records, uploaded images/PDFs, descriptions, and
                  settings you edited are <strong>not overwritten</strong>.
                  Items you deleted from the defaults will be re-created.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                disabled={loading}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSeed}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium cursor-pointer disabled:opacity-60"
              >
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Seed Missing Data</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
