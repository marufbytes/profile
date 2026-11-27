"use client";

import { useMemo, useState } from "react";
import {
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import type { PublicationData } from "@/lib/fallback-data";
import {
  deletePublicationAction,
  savePublicationAction,
  togglePublicationFlagsAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  AssetUploadInput,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

const PUB_TYPES = ["Full Paper", "Abstract", "Journal Article", "Preprint"];

export function PublicationsManagerClient({
  initialPublications,
}: {
  initialPublications: PublicationData[];
}) {
  const [editing, setEditing] = useState<PublicationData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PublicationData | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredPublications = useMemo(() => {
    return initialPublications.filter((p) => {
      const matchesStatus =
        statusFilter === "All" ||
        p.status.toLowerCase() === statusFilter.toLowerCase();
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q) ||
        p.conference.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [initialPublications, search, statusFilter]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await savePublicationAction(formData);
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
    const res = await deletePublicationAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  async function handleToggleFlag(
    pub: PublicationData,
    field: "featured" | "isVisible"
  ) {
    const res = await togglePublicationFlagsAction(pub.id, {
      [field]: !pub[field],
    });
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
            Publications &amp; Research ({initialPublications.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage conference papers, journal articles, abstracts, PDFs, and DOI
            links.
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
          <span>Add Publication</span>
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="rounded-xl p-4 border border-slate-200 bg-white shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by paper title, venue, or type..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white text-slate-700 font-medium"
        >
          <option value="All">All Statuses</option>
          <option value="Accepted">Accepted</option>
          <option value="Presented">Presented</option>
          <option value="Published">Published</option>
          <option value="Under Review">Under Review</option>
        </select>
      </div>

      {/* Publication List */}
      <div className="space-y-3">
        {filteredPublications.map((pub) => (
          <div
            key={pub.id}
            className={`rounded-xl p-4 sm:p-5 border bg-white shadow-2xs transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
              pub.isVisible
                ? "border-slate-200 hover:border-blue-300"
                : "border-slate-200/70 opacity-65 bg-slate-50"
            }`}
          >
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-slate-400">
                  #{pub.sortOrder}
                </span>
                <span className="font-mono text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded">
                  {pub.date}
                </span>
                <span
                  className={`font-mono text-[11px] px-2 py-0.5 rounded border ${
                    pub.status.toLowerCase().includes("present") ||
                    pub.status.toLowerCase().includes("publish")
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                      : "bg-blue-50 text-blue-700 border-blue-200/60"
                  }`}
                >
                  {pub.status}
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {pub.type}
                </span>
                {pub.featured && (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    Featured
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                {pub.title}
              </h3>
              <p className="text-xs text-slate-600">{pub.conference}</p>
              <p className="text-xs text-slate-500">{pub.venue}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {pub.pdfUrl && (
                <a
                  href={pub.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50"
                  title="Open PDF"
                >
                  <FileText className="w-3.5 h-3.5" />
                </a>
              )}
              {pub.doiUrl && (
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-600"
                  title="Open DOI / External Link"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => handleToggleFlag(pub, "isVisible")}
                title={pub.isVisible ? "Hide from public" : "Make visible"}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  pub.isVisible
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 text-slate-400 hover:text-slate-700"
                }`}
              >
                {pub.isVisible ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleToggleFlag(pub, "featured")}
                title="Toggle Featured on Home"
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  pub.featured
                    ? "border-amber-200 bg-amber-50 text-amber-600"
                    : "border-slate-200 text-slate-400 hover:text-slate-700"
                }`}
              >
                <Star className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(pub);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(pub)}
                className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 cursor-pointer"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Form */}
      <AdminModal
        open={modalOpen}
        title={editing ? "Edit Publication" : "Add New Publication"}
        subtitle="Add conference papers, journal articles, abstracts, PDFs, or DOI links."
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <form
          key={editing?.id ?? "new-pub"}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editing?.id ?? ""} />

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Paper / Abstract Title *
            </label>
            <input
              name="title"
              defaultValue={editing?.title ?? ""}
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Conference (full name with acronym) *
            </label>
            <input
              name="conference"
              defaultValue={editing?.conference ?? ""}
              required
              placeholder="14th International Conference on ... (ICECE 2026)"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Venue (Institution, City, Country) *
              </label>
              <input
                name="venue"
                defaultValue={editing?.venue ?? ""}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Role / Type
              </label>
              <input
                name="type"
                list="pub-type-list"
                defaultValue={editing?.type ?? "Full Paper"}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
              <datalist id="pub-type-list">
                {PUB_TYPES.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Date / Year *
              </label>
              <input
                name="date"
                defaultValue={editing?.date ?? "2026"}
                required
                placeholder="2027 or 05/2026"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Status
              </label>
              <select
                name="status"
                defaultValue={editing?.status ?? "Accepted"}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white"
              >
                <option value="Accepted">Accepted</option>
                <option value="Presented">Presented</option>
                <option value="Published">Published</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Sort Order
              </label>
              <input
                name="sortOrder"
                type="number"
                defaultValue={
                  editing?.sortOrder ?? initialPublications.length + 1
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Summary / Key Finding
            </label>
            <textarea
              name="summary"
              rows={3}
              defaultValue={editing?.summary ?? ""}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

          <AssetUploadInput
            name="pdfUrl"
            label="Paper PDF (Upload PDF or Paste Path/URL)"
            defaultValue={editing?.pdfUrl ?? ""}
            accept="application/pdf"
            kind="pdf"
            placeholder="/assets/files/Publications/paper.pdf"
          />

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              DOI / IEEE / External Link (Optional)
            </label>
            <input
              name="doiUrl"
              defaultValue={editing?.doiUrl ?? ""}
              placeholder="https://doi.org/10.1109/..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="isVisible"
                  defaultChecked={editing?.isVisible ?? true}
                  className="rounded border-slate-300 text-blue-600"
                />
                <span>Visible on Public Site</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={editing?.featured ?? true}
                  className="rounded border-slate-300 text-blue-600"
                />
                <span>Featured on Home</span>
              </label>
            </div>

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
                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{editing ? "Save Changes" : "Add Publication"}</span>
              </button>
            </div>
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
