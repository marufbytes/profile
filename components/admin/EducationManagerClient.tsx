"use client";

import { useState } from "react";
import { Edit3, Eye, EyeOff, Loader2, Plus, Trash2 } from "lucide-react";
import type { EducationData } from "@/lib/fallback-data";
import {
  deleteEducationAction,
  saveEducationAction,
  toggleEducationVisibilityAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  AssetUploadInput,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";
import { EducationLogo } from "@/components/EducationLogo";

export function EducationManagerClient({
  initialEducations,
}: {
  initialEducations: EducationData[];
}) {
  const [editing, setEditing] = useState<EducationData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<EducationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveEducationAction(new FormData(e.currentTarget));
    setLoading(false);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
    if (res.success) {
      setModalOpen(false);
      setEditing(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setLoading(true);
    const res = await deleteEducationAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  async function handleToggleVisible(edu: EducationData) {
    const res = await toggleEducationVisibilityAction(edu.id, !edu.isVisible);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Education ({initialEducations.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage degrees, CGPA/GPA status, institution logos, and links.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Education</span>
        </button>
      </div>

      <div className="space-y-3">
        {initialEducations.map((edu) => (
          <div
            key={edu.id}
            className={`rounded-xl p-4 sm:p-5 border bg-white shadow-2xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              edu.isVisible
                ? "border-slate-200 hover:border-blue-300"
                : "border-slate-200/70 opacity-65 bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <EducationLogo
                degree={edu.degree}
                institution={edu.institution}
                logoUrl={edu.logoUrl}
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    #{edu.sortOrder}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                    {edu.degree}
                  </h3>
                  {edu.statusOrGpa && (
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200/60">
                      {edu.statusOrGpa}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">
                  {edu.institution}
                  {edu.location ? ` · ${edu.location}` : ""}
                  {edu.dateRange ? ` (${edu.dateRange})` : ""}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleToggleVisible(edu)}
                title={edu.isVisible ? "Hide" : "Show"}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  edu.isVisible
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 text-slate-400 hover:text-slate-700"
                }`}
              >
                {edu.isVisible ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(edu);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(edu)}
                className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <AdminModal
        open={modalOpen}
        title={editing ? `Edit Education: ${editing.degree}` : "Add Education"}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <form
          key={editing?.id ?? "new-edu"}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editing?.id ?? ""} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Degree / Certificate *
              </label>
              <input
                name="degree"
                defaultValue={editing?.degree ?? ""}
                required
                placeholder="BSc in Computer Science and Engineering"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Institution Name *
              </label>
              <input
                name="institution"
                defaultValue={editing?.institution ?? ""}
                required
                placeholder="American International University-Bangladesh (AIUB)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Date Range (Optional)
              </label>
              <input
                name="dateRange"
                defaultValue={editing?.dateRange ?? ""}
                placeholder="09/2023 – Present"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location
              </label>
              <input
                name="location"
                defaultValue={editing?.location ?? ""}
                placeholder="Kuril, Dhaka"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                GPA / CGPA / Status
              </label>
              <input
                name="statusOrGpa"
                defaultValue={editing?.statusOrGpa ?? ""}
                placeholder="CGPA: 3.92/4.00 or 10th Semester"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Institution Website Link
              </label>
              <input
                name="link"
                defaultValue={editing?.link ?? ""}
                placeholder="https://www.aiub.edu/"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Sort Order
              </label>
              <input
                name="sortOrder"
                type="number"
                defaultValue={
                  editing?.sortOrder ?? initialEducations.length + 1
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <AssetUploadInput
            name="logoUrl"
            label="Institution Logo (Upload Image, Paste Path/URL, or enter fallback letter e.g. P)"
            defaultValue={editing?.logoUrl ?? ""}
            accept="image/*"
            kind="image"
            placeholder="/assets/images/aiub_logo.png or P (leave empty for auto letter badge)"
          />

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="isVisible"
                defaultChecked={editing?.isVisible ?? true}
                className="rounded border-slate-300 text-blue-600"
              />
              <span>Visible on Public Site</span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
              >
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{editing ? "Save Changes" : "Add Education"}</span>
              </button>
            </div>
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.degree ?? ""}
        loading={loading}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
