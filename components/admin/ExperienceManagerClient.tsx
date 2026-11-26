"use client";

import { useMemo, useState } from "react";
import {
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import type { ExperienceData } from "@/lib/fallback-data";
import {
  deleteExperienceAction,
  saveExperienceAction,
  toggleExperienceVisibilityAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

export function ExperienceManagerClient({
  initialExperiences,
}: {
  initialExperiences: ExperienceData[];
}) {
  const [editing, setEditing] = useState<ExperienceData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ExperienceData | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return initialExperiences;
    return initialExperiences.filter(
      (e) =>
        e.role.toLowerCase().includes(q) ||
        e.organization.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
    );
  }, [initialExperiences, search]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveExperienceAction(new FormData(e.currentTarget));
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
    const res = await deleteExperienceAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  async function handleToggleVisible(exp: ExperienceData) {
    const res = await toggleExperienceVisibilityAction(exp.id, !exp.isVisible);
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
            Experience &amp; Leadership ({initialExperiences.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage internships, engineering positions, and campus leadership
            roles.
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
          <span>Add Experience</span>
        </button>
      </div>

      {/* Search */}
      <div className="rounded-xl p-4 border border-slate-200 bg-white shadow-2xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by role, organization, or description..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((exp) => (
          <div
            key={exp.id}
            className={`rounded-xl p-4 sm:p-5 border bg-white shadow-2xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              exp.isVisible
                ? "border-slate-200 hover:border-blue-300"
                : "border-slate-200/70 opacity-65 bg-slate-50"
            }`}
          >
            <div className="space-y-1 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-slate-400">
                  #{exp.sortOrder}
                </span>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                  {exp.role}
                </h3>
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded">
                  {exp.organization}
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {exp.dateRange} · {exp.location}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                {exp.description}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleToggleVisible(exp)}
                title={exp.isVisible ? "Hide" : "Show"}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  exp.isVisible
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 text-slate-400 hover:text-slate-700"
                }`}
              >
                {exp.isVisible ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(exp);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(exp)}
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
        title={editing ? `Edit Experience: ${editing.role}` : "Add Experience"}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <form
          key={editing?.id ?? "new-exp"}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editing?.id ?? ""} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Role / Position Title *
              </label>
              <input
                name="role"
                defaultValue={editing?.role ?? ""}
                required
                placeholder="Campus Ambassador"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Organization / Company *
              </label>
              <input
                name="organization"
                defaultValue={editing?.organization ?? ""}
                required
                placeholder="Skill Jobs"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Duration / Date Range *
              </label>
              <input
                name="dateRange"
                defaultValue={editing?.dateRange ?? ""}
                required
                placeholder="Aug 2026 – Present"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location
              </label>
              <input
                name="location"
                defaultValue={editing?.location ?? "Remote"}
                placeholder="Dhaka, Bangladesh (Remote / On-Campus)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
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
                  editing?.sortOrder ?? initialExperiences.length + 1
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              rows={3}
              required
              defaultValue={editing?.description ?? ""}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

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
                <span>{editing ? "Save Changes" : "Add Experience"}</span>
              </button>
            </div>
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={
          deleteTarget
            ? `${deleteTarget.role} @ ${deleteTarget.organization}`
            : ""
        }
        loading={loading}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
