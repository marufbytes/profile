"use client";

import { useState } from "react";
import {
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Star,
  Trash2,
  Trophy,
} from "lucide-react";
import type { AwardData } from "@/lib/fallback-data";
import {
  deleteAwardAction,
  saveAwardAction,
  toggleAwardFlagsAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  AssetUploadInput,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

export function AwardsManagerClient({
  initialAwards,
}: {
  initialAwards: AwardData[];
}) {
  const [editing, setEditing] = useState<AwardData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AwardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveAwardAction(new FormData(e.currentTarget));
    setLoading(false);
    setToast({ type: res.success ? "success" : "error", text: res.message });
    if (res.success) {
      setModalOpen(false);
      setEditing(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setLoading(true);
    const res = await deleteAwardAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  async function handleToggle(
    award: AwardData,
    field: "featured" | "isVisible"
  ) {
    const res = await toggleAwardFlagsAction(award.id, {
      [field]: !award[field],
    });
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Awards &amp; Achievements ({initialAwards.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Automatically displays on /about (and Home if featured) once items
            are added. Hidden cleanly when empty.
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
          <span>Add Award / Honor</span>
        </button>
      </div>

      {initialAwards.length === 0 ? (
        <div className="rounded-xl p-10 border border-dashed border-slate-300 bg-white text-center space-y-2">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Trophy className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-slate-900">
            No awards or honors added yet
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Add scholarships, Dean&apos;s List honors, hackathon wins, or
            fellowships whenever you receive them. The public section stays
            hidden until at least one visible award exists.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {initialAwards.map((award) => (
            <div
              key={award.id}
              className={`rounded-xl p-4 sm:p-5 border bg-white shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                award.isVisible
                  ? "border-slate-200 hover:border-blue-300"
                  : "border-slate-200 opacity-60 bg-slate-50"
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    #{award.sortOrder}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                    {award.title}
                  </h3>
                  <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded">
                    {award.issuer}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {award.date}
                  </span>
                  {award.featured && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      Featured
                    </span>
                  )}
                </div>
                {award.description && (
                  <p className="text-xs text-slate-600">{award.description}</p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {award.certificateUrl && (
                  <a
                    href={award.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleToggle(award, "isVisible")}
                  className={`p-2 rounded-lg border cursor-pointer ${
                    award.isVisible
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 text-slate-400"
                  }`}
                >
                  {award.isVisible ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(award, "featured")}
                  className={`p-2 rounded-lg border cursor-pointer ${
                    award.featured
                      ? "border-amber-200 bg-amber-50 text-amber-600"
                      : "border-slate-200 text-slate-400"
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(award);
                    setModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(award)}
                  className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        open={modalOpen}
        title={editing ? "Edit Award / Honor" : "Add Award / Honor"}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <form
          key={editing?.id ?? "new-award"}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Award / Honor Title *
              </label>
              <input
                name="title"
                defaultValue={editing?.title ?? ""}
                required
                placeholder="Dean's List Honor / Best Paper Award"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Issuing Organization *
              </label>
              <input
                name="issuer"
                defaultValue={editing?.issuer ?? ""}
                required
                placeholder="AIUB / IEEE"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Date / Year *
              </label>
              <input
                name="date"
                defaultValue={editing?.date ?? "2026"}
                required
                placeholder="Nov 2026"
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
                defaultValue={editing?.sortOrder ?? initialAwards.length + 1}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              name="description"
              rows={3}
              defaultValue={editing?.description ?? ""}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

          <AssetUploadInput
            name="certificateUrl"
            label="Certificate PDF / Image or Verification URL"
            defaultValue={editing?.certificateUrl ?? ""}
            kind="any"
          />

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="isVisible"
                  defaultChecked={editing?.isVisible ?? true}
                  className="rounded border-slate-300 text-blue-600"
                />
                <span>Visible</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={editing?.featured ?? false}
                  className="rounded border-slate-300 text-blue-600"
                />
                <span>Show on Home</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Award</span>
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.title ?? ""}
        loading={loading}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
