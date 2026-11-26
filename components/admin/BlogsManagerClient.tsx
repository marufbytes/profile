"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FilePenLine,
  Loader2,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import type { BlogPostData } from "@/lib/fallback-data";
import {
  deleteBlogPostAction,
  saveBlogPostAction,
  toggleBlogFlagsAction,
} from "@/app/actions/portfolio";
import {
  AdminModal,
  AdminToast,
  AssetUploadInput,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

export function BlogsManagerClient({
  initialPosts,
}: {
  initialPosts: BlogPostData[];
}) {
  const [editing, setEditing] = useState<BlogPostData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const res = await saveBlogPostAction(new FormData(e.currentTarget));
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
    const res = await deleteBlogPostAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  async function handleToggle(
    post: BlogPostData,
    field: "published" | "featured"
  ) {
    const res = await toggleBlogFlagsAction(post.id, {
      [field]: !post[field],
    });
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Blogs &amp; Technical Notes ({initialPosts.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Automatically activates /blogs in the public navbar once at least
            one article is published.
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
          <span>Write New Article</span>
        </button>
      </div>

      {initialPosts.length === 0 ? (
        <div className="rounded-xl p-10 border border-dashed border-slate-300 bg-white text-center space-y-2">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <FilePenLine className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-slate-900">
            No blog posts or technical notes yet
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Draft engineering posts or research summaries here. When you toggle
            a post to Published, /blogs and /blogs/[slug] go live automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {initialPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl p-4 sm:p-5 border border-slate-200 bg-white shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-[11px] px-2 py-0.5 rounded border ${
                      post.published
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200/60">
                    {post.category}
                  </span>
                  {post.publishedAt && (
                    <span className="font-mono text-xs text-slate-500">
                      {post.publishedAt}
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-1">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {post.published && (
                  <Link
                    href={`/blogs/${post.slug}`}
                    target="_blank"
                    className="p-2 rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-50"
                    title="View Live Post"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => handleToggle(post, "published")}
                  title={post.published ? "Unpublish to Draft" : "Publish Now"}
                  className={`p-2 rounded-lg border cursor-pointer ${
                    post.published
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 text-slate-400"
                  }`}
                >
                  {post.published ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(post, "featured")}
                  title="Toggle Featured"
                  className={`p-2 rounded-lg border cursor-pointer ${
                    post.featured
                      ? "border-amber-200 bg-amber-50 text-amber-600"
                      : "border-slate-200 text-slate-400"
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(post);
                    setModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(post)}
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
        title={editing ? `Edit Article: ${editing.title}` : "Write New Article"}
        maxWidth="max-w-3xl"
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
      >
        <form
          key={editing?.id ?? "new-blog"}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="id" value={editing?.id ?? ""} />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Article Title *
              </label>
              <input
                name="title"
                defaultValue={editing?.title ?? ""}
                required
                placeholder="Explainable Demand Forecasting with LightGBM & TreeSHAP"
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
                placeholder="explainable-demand-forecasting"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Category
              </label>
              <input
                name="category"
                defaultValue={editing?.category ?? "Engineering"}
                placeholder="Engineering / AI Research"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Publish Date
              </label>
              <input
                name="publishedAt"
                defaultValue={
                  editing?.publishedAt ?? new Date().toISOString().slice(0, 10)
                }
                placeholder="2026-11-27"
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
                defaultValue={editing?.sortOrder ?? initialPosts.length + 1}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <AssetUploadInput
            name="coverImageUrl"
            label="Cover Image (Upload or Paste URL)"
            defaultValue={editing?.coverImageUrl ?? ""}
            accept="image/*"
            kind="image"
          />

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Short Excerpt / Summary *
            </label>
            <textarea
              name="excerpt"
              rows={2}
              required
              defaultValue={editing?.excerpt ?? ""}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Article Content *
            </label>
            <textarea
              name="content"
              rows={9}
              required
              defaultValue={editing?.content ?? ""}
              placeholder="Write your full article content here..."
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={editing?.published ?? true}
                  className="rounded border-slate-300 text-blue-600"
                />
                <span>Published (Live)</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={editing?.featured ?? false}
                  className="rounded border-slate-300 text-blue-600"
                />
                <span>Featured</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg cursor-pointer"
            >
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{editing ? "Save Changes" : "Save Article"}</span>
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
