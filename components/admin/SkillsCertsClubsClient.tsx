"use client";

import { useState } from "react";
import { Edit3, ExternalLink, Loader2, Plus, Trash2 } from "lucide-react";
import type {
  CertificationData,
  ClubData,
  SkillCategoryData,
} from "@/lib/fallback-data";
import {
  deleteCertificationAction,
  deleteClubAction,
  deleteSkillCategoryAction,
  saveCertificationAction,
  saveClubAction,
  saveSkillCategoryAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  AssetUploadInput,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

export function SkillsCertsClubsClient({
  skillCategories,
  certifications,
  clubs,
}: {
  skillCategories: SkillCategoryData[];
  certifications: CertificationData[];
  clubs: ClubData[];
}) {
  const [skillModal, setSkillModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState<SkillCategoryData | null>(
    null
  );

  const [certModal, setCertModal] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificationData | null>(
    null
  );

  const [clubModal, setClubModal] = useState(false);
  const [editingClub, setEditingClub] = useState<ClubData | null>(null);

  const [deleteState, setDeleteState] = useState<{
    kind: "skill" | "cert" | "club";
    id: string;
    name: string;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  async function handleSkillSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveSkillCategoryAction(new FormData(e.currentTarget));
    setLoading(false);
    setToast({ type: res.success ? "success" : "error", text: res.message });
    if (res.success) {
      setSkillModal(false);
      setEditingSkill(null);
    }
  }

  async function handleCertSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveCertificationAction(new FormData(e.currentTarget));
    setLoading(false);
    setToast({ type: res.success ? "success" : "error", text: res.message });
    if (res.success) {
      setCertModal(false);
      setEditingCert(null);
    }
  }

  async function handleClubSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveClubAction(new FormData(e.currentTarget));
    setLoading(false);
    setToast({ type: res.success ? "success" : "error", text: res.message });
    if (res.success) {
      setClubModal(false);
      setEditingClub(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteState) return;
    setLoading(true);
    const res =
      deleteState.kind === "skill"
        ? await deleteSkillCategoryAction(deleteState.id)
        : deleteState.kind === "cert"
        ? await deleteCertificationAction(deleteState.id)
        : await deleteClubAction(deleteState.id);
    setLoading(false);
    setDeleteState(null);
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  return (
    <div className="space-y-10">
      {/* 1. Skill Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              1. Technical Skill Groups ({skillCategories.length})
            </h2>
            <p className="text-xs text-slate-500">
              Displayed in a 3-column grid on Home and About.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingSkill(null);
              setSkillModal(true);
            }}
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3.5 py-2 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Skill Group</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className={`rounded-xl p-5 border bg-white shadow-2xs flex flex-col justify-between gap-3 ${
                cat.isVisible ? "border-slate-200" : "border-slate-200 opacity-60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-semibold uppercase text-blue-700">
                    #{cat.sortOrder} · {cat.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSkill(cat);
                        setSkillModal(true);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDeleteState({
                          kind: "skill",
                          id: cat.id,
                          name: cat.name,
                        })
                      }
                      className="p-1.5 rounded-md border border-slate-200 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2 py-0.5 rounded bg-slate-50 text-slate-800 border border-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Certifications */}
      <section className="space-y-4 pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              2. Certifications ({certifications.length})
            </h2>
            <p className="text-xs text-slate-500">
              Manage verified courses, credentials, and instructor notes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingCert(null);
              setCertModal(true);
            }}
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3.5 py-2 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Certification</span>
          </button>
        </div>

        <div className="space-y-3">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-xl p-4 sm:p-5 border border-slate-200 bg-white shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    #{cert.sortOrder}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {cert.title}
                  </h3>
                  <span className="text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded">
                    {cert.issuer}
                  </span>
                  {cert.date && (
                    <span className="font-mono text-xs text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded">
                      {cert.date}
                    </span>
                  )}
                </div>
                {cert.instructor && (
                  <p className="text-xs text-slate-500 mt-1">
                    Instructor: {cert.instructor}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setEditingCert(cert);
                    setCertModal(true);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDeleteState({
                      kind: "cert",
                      id: cert.id,
                      name: cert.title,
                    })
                  }
                  className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Clubs & Organizations */}
      <section className="space-y-4 pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              3. Clubs &amp; Organizations ({clubs.length})
            </h2>
            <p className="text-xs text-slate-500">
              Manage university clubs, societies, roles, dates, and descriptions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingClub(null);
              setClubModal(true);
            }}
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3.5 py-2 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Club</span>
          </button>
        </div>

        <div className="space-y-3">
          {clubs.map((club) => (
            <div
              key={club.id}
              className="rounded-xl p-4 sm:p-5 border border-slate-200 bg-white shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    #{club.sortOrder}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {club.organization}
                  </h3>
                  <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200/60">
                    {club.role}
                  </span>
                  {club.dateRange && (
                    <span className="font-mono text-xs text-slate-500">
                      ({club.dateRange})
                    </span>
                  )}
                </div>
                {club.description && (
                  <p className="text-xs text-slate-600">{club.description}</p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingClub(club);
                    setClubModal(true);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDeleteState({
                      kind: "club",
                      id: club.id,
                      name: club.organization,
                    })
                  }
                  className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skill Modal */}
      <AdminModal
        open={skillModal}
        title={
          editingSkill ? `Edit Skill Group: ${editingSkill.name}` : "New Skill Group"
        }
        onClose={() => {
          setSkillModal(false);
          setEditingSkill(null);
        }}
      >
        <form
          key={editingSkill?.id ?? "new-skill"}
          onSubmit={handleSkillSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editingSkill?.id ?? ""} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category Name *
              </label>
              <input
                name="name"
                defaultValue={editingSkill?.name ?? ""}
                required
                placeholder="Languages / Cloud & DevOps"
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
                  editingSkill?.sortOrder ?? skillCategories.length + 1
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Skills (Comma-separated) *
            </label>
            <textarea
              name="skills"
              rows={3}
              defaultValue={editingSkill?.skills.join(", ") ?? ""}
              required
              placeholder="TypeScript, Next.js, PostgreSQL, Docker"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
            />
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="isVisible"
                defaultChecked={editingSkill?.isVisible ?? true}
                className="rounded border-slate-300 text-blue-600"
              />
              <span>Visible on Public Site</span>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Skill Group</span>
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Certification Modal */}
      <AdminModal
        open={certModal}
        title={editingCert ? "Edit Certification" : "Add Certification"}
        onClose={() => {
          setCertModal(false);
          setEditingCert(null);
        }}
      >
        <form
          key={editingCert?.id ?? "new-cert"}
          onSubmit={handleCertSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editingCert?.id ?? ""} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Certification Title *
              </label>
              <input
                name="title"
                defaultValue={editingCert?.title ?? ""}
                required
                placeholder="IT Essentials"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Issuing Organization *
              </label>
              <input
                name="issuer"
                defaultValue={editingCert?.issuer ?? ""}
                required
                placeholder="Cisco Networking Academy"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Instructor (Optional)
              </label>
              <input
                name="instructor"
                defaultValue={editingCert?.instructor ?? ""}
                placeholder="Mirza Asif Mahmud"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Date / Status
              </label>
              <input
                name="date"
                defaultValue={editingCert?.date ?? "Completed"}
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
                  editingCert?.sortOrder ?? certifications.length + 1
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>
          <AssetUploadInput
            name="url"
            label="Credential URL or Certificate PDF/Image (Optional)"
            defaultValue={editingCert?.url ?? ""}
            kind="any"
          />
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="isVisible"
                defaultChecked={editingCert?.isVisible ?? true}
                className="rounded border-slate-300 text-blue-600"
              />
              <span>Visible on Public Site</span>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Certification</span>
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Club Modal */}
      <AdminModal
        open={clubModal}
        title={editingClub ? "Edit Club / Society" : "Add Club / Society"}
        onClose={() => {
          setClubModal(false);
          setEditingClub(null);
        }}
      >
        <form
          key={editingClub?.id ?? "new-club"}
          onSubmit={handleClubSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editingClub?.id ?? ""} />
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Club / Organization Name *
            </label>
            <input
              name="organization"
              defaultValue={editingClub?.organization ?? ""}
              required
              placeholder="AIUB Performing Arts Club (APAC)"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Role / Position *
              </label>
              <input
                name="role"
                defaultValue={editingClub?.role ?? "General Member"}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Date Range / Status
              </label>
              <input
                name="dateRange"
                defaultValue={editingClub?.dateRange ?? "Present"}
                placeholder="Oct 2024 – Present"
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
                defaultValue={editingClub?.sortOrder ?? clubs.length + 1}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Description / Highlights (Optional)
            </label>
            <textarea
              name="description"
              rows={3}
              defaultValue={editingClub?.description ?? ""}
              placeholder="Engaging deeply with cultural activities, creative expression..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="isVisible"
                defaultChecked={editingClub?.isVisible ?? true}
                className="rounded border-slate-300 text-blue-600"
              />
              <span>Visible on Public Site</span>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Save Club</span>
            </button>
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal
        open={Boolean(deleteState)}
        itemName={deleteState?.name ?? ""}
        loading={loading}
        onCancel={() => setDeleteState(null)}
        onConfirm={handleConfirmDelete}
      />

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
