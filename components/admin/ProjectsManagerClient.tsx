"use client";

import { useMemo, useState } from "react";
import {
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { Github } from "@/components/BrandIcons";
import type { ProjectData } from "@/lib/fallback-data";
import {
  deleteProjectAction,
  saveProjectAction,
  toggleProjectFlagsAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  AssetUploadInput,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

const DEFAULT_CATEGORIES = ["Full-Stack", "Frontend", "Desktop", "Mobile", "AI / ML"];

export function ProjectsManagerClient({
  initialProjects,
}: {
  initialProjects: ProjectData[];
}) {
  const [editing, setEditing] = useState<ProjectData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const availableCategories = useMemo(() => {
    const set = new Set(DEFAULT_CATEGORIES);
    initialProjects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((p) => {
      const matchesCat =
        categoryFilter === "All" ||
        p.category.toLowerCase() === categoryFilter.toLowerCase();
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [initialProjects, categoryFilter, search]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await saveProjectAction(formData);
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
    const res = await deleteProjectAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  async function handleToggleFlag(
    project: ProjectData,
    field: "featured" | "isVisible"
  ) {
    const res = await toggleProjectFlagsAction(project.id, {
      [field]: !project[field],
    });
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Projects ({initialProjects.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Home displays 3 (or 6) featured projects to keep the 3-column grid
            perfectly balanced.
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
          <span>Add Project</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="rounded-xl p-4 border border-slate-200 bg-white shadow-2xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by title, description, or tech stack..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm bg-white text-slate-700 font-medium"
        >
          <option value="All">All Categories</option>
          {availableCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Project Rows */}
      <div className="space-y-3">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`rounded-xl p-4 sm:p-5 border bg-white shadow-2xs transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
              project.isVisible
                ? "border-slate-200 hover:border-blue-300"
                : "border-slate-200/70 opacity-65 bg-slate-50"
            }`}
          >
            <div className="flex items-start gap-4 flex-1 min-w-0">
              {project.thumbnailUrl ? (
                <img
                  src={project.thumbnailUrl}
                  alt={project.title}
                  className="w-20 h-13 rounded-lg object-cover border border-slate-200 shrink-0 hidden sm:block"
                />
              ) : (
                <div className="w-20 h-13 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 font-mono text-[10px] hidden sm:flex items-center justify-center shrink-0">
                  {project.category}
                </div>
              )}

              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    #{project.sortOrder}
                  </span>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200/60">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      Featured
                    </span>
                  )}
                  {!project.isVisible && (
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                      Hidden
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 line-clamp-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Row Controls */}
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900"
                  title="GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-blue-600"
                  title="Live URL"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => handleToggleFlag(project, "isVisible")}
                title={project.isVisible ? "Hide from public" : "Make visible"}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  project.isVisible
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 text-slate-400 hover:text-slate-700"
                }`}
              >
                {project.isVisible ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleToggleFlag(project, "featured")}
                title="Toggle Featured on Home"
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  project.featured
                    ? "border-amber-200 bg-amber-50 text-amber-600"
                    : "border-slate-200 text-slate-400 hover:text-slate-700"
                }`}
              >
                <Star className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(project);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/40 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(project)}
                className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200 cursor-pointer"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <AdminModal
        open={modalOpen}
        title={editing ? `Edit Project: ${editing.title}` : "Create New Project"}
        subtitle="Fill in details below or upload a project screenshot directly."
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <form
          key={editing?.id ?? "new-project"}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editing?.id ?? ""} />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Project Title *
              </label>
              <input
                name="title"
                defaultValue={editing?.title ?? ""}
                required
                placeholder="Civic Issue Reporting & Tracking Platform"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Slug (Auto if empty)
              </label>
              <input
                name="slug"
                defaultValue={editing?.slug ?? ""}
                placeholder="civic-issue-tracker"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category (Select or Type Custom)
              </label>
              <input
                name="category"
                list="project-category-list"
                defaultValue={editing?.category ?? "Full-Stack"}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
              <datalist id="project-category-list">
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Status
              </label>
              <input
                name="status"
                defaultValue={editing?.status ?? "Completed"}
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
                defaultValue={editing?.sortOrder ?? initialProjects.length + 1}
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

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Tech Stack Tags (Comma-separated)
            </label>
            <input
              name="techStack"
              defaultValue={editing?.techStack.join(", ") ?? ""}
              placeholder="Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
            />
          </div>

          <AssetUploadInput
            name="thumbnailUrl"
            label="Project Thumbnail (Upload Screenshot or Paste Path/URL)"
            defaultValue={editing?.thumbnailUrl ?? ""}
            accept="image/*"
            kind="image"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Live Demo URL
              </label>
              <input
                name="liveUrl"
                defaultValue={editing?.liveUrl ?? ""}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                GitHub Repository URL
              </label>
              <input
                name="githubUrl"
                defaultValue={editing?.githubUrl ?? ""}
                placeholder="https://github.com/marufbytes/..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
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
                  defaultChecked={editing?.featured ?? false}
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
                <span>{editing ? "Save Changes" : "Create Project"}</span>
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
