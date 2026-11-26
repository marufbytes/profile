"use client";

import { useState } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import type { ProfileData, SocialLinkItem } from "@/lib/fallback-data";
import { updateProfileAction } from "@/app/actions/portfolio";
import {
  AdminToast,
  AssetUploadInput,
  type ToastState,
} from "@/components/admin/AdminUI";

const SUGGESTED_PLATFORMS = [
  "GitHub",
  "LinkedIn",
  "Google Scholar",
  "ORCID",
  "ResearchGate",
  "X / Twitter",
  "YouTube",
  "Facebook",
  "Instagram",
  "Website",
];

export function ProfileFormClient({ profile }: { profile: ProfileData }) {
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(
    profile.socialLinks
  );

  function addSocialRow() {
    setSocialLinks((prev) => [
      ...prev,
      {
        id: `soc-${Date.now()}`,
        platform: "Google Scholar",
        url: "",
      },
    ]);
  }

  function updateSocialRow(
    id: string,
    field: "platform" | "url",
    value: string
  ) {
    setSocialLinks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function removeSocialRow(id: string) {
    setSocialLinks((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData(e.currentTarget);
    formData.set("socialLinksJson", JSON.stringify(socialLinks));
    const res = await updateProfileAction(formData);
    setSaving(false);
    setToast({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. Core Identity & Hero */}
        <div className="rounded-xl p-6 border border-slate-200 bg-white shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">
              1. Personal Identity &amp; Hero Section
            </h2>
            <p className="text-xs text-slate-500">
              Displayed in the Navbar, Hero banner, and About introduction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                name="name"
                defaultValue={profile.name}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Availability Badge Text
              </label>
              <input
                name="availabilityText"
                defaultValue={profile.availabilityText}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Hero Subtitle
              </label>
              <input
                name="subtitle"
                defaultValue={profile.subtitle}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Primary Headline
              </label>
              <input
                name="headline"
                defaultValue={profile.headline}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Hero Concise Bio (Home Page)
            </label>
            <textarea
              name="bio"
              rows={3}
              defaultValue={profile.bio}
              required
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Software Engineering Bio (About Page)
              </label>
              <textarea
                name="aboutBio"
                rows={4}
                defaultValue={profile.aboutBio}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Applied AI/ML Research Focus (About Page)
              </label>
              <textarea
                name="researchFocus"
                rows={4}
                defaultValue={profile.researchFocus}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* 2. Media & Assets (Upload or URL) */}
        <div className="rounded-xl p-6 border border-slate-200 bg-white shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">
              2. Portrait Photo, CV PDF &amp; Brand Logo
            </h2>
            <p className="text-xs text-slate-500">
              Paste a local/cloud URL or upload an image/PDF directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <AssetUploadInput
              name="profileImageUrl"
              label="Portrait Photo"
              defaultValue={profile.profileImageUrl}
              accept="image/*"
              kind="image"
            />
            <AssetUploadInput
              name="cvUrl"
              label="CV / Resume PDF"
              defaultValue={profile.cvUrl}
              accept="application/pdf"
              kind="pdf"
            />
            <AssetUploadInput
              name="logoUrl"
              label="Circular Brand Logo"
              defaultValue={profile.logoUrl}
              accept="image/*"
              kind="image"
            />
          </div>
        </div>

        {/* 3. Contact Details & Dynamic Social Links */}
        <div className="rounded-xl p-6 border border-slate-200 bg-white shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">
              3. Contact Information &amp; Dynamic Social Platforms
            </h2>
            <p className="text-xs text-slate-500">
              Add or reorder any social or academic profile (GitHub, LinkedIn,
              Google Scholar, ORCID, X, YouTube).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                defaultValue={profile.email}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Phone
              </label>
              <input
                name="phone"
                defaultValue={profile.phone}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location
              </label>
              <input
                name="location"
                defaultValue={profile.location}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Languages (Comma-separated)
              </label>
              <input
                name="languages"
                defaultValue={profile.languages.join(", ")}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
          </div>

          {/* Dynamic Social Links Editor */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 font-mono">
                Social &amp; Academic Links ({socialLinks.length})
              </label>
              <button
                type="button"
                onClick={addSocialRow}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200/80 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Platform</span>
              </button>
            </div>

            <datalist id="social-platform-suggestions">
              {SUGGESTED_PLATFORMS.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>

            <div className="space-y-2.5">
              {socialLinks.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80"
                >
                  <input
                    list="social-platform-suggestions"
                    value={item.platform}
                    onChange={(e) =>
                      updateSocialRow(item.id, "platform", e.target.value)
                    }
                    placeholder="Platform (e.g., Google Scholar)"
                    className="sm:w-48 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium"
                  />
                  <input
                    value={item.url}
                    onChange={(e) =>
                      updateSocialRow(item.id, "url", e.target.value)
                    }
                    placeholder="https://..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => removeSocialRow(item.id)}
                    title="Remove Platform"
                    className="p-2 rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-red-600 hover:border-red-200 cursor-pointer self-end sm:self-auto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. SEO Metadata & Section Visibility Switches */}
        <div className="rounded-xl p-6 border border-slate-200 bg-white shadow-xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900">
              4. SEO Metadata &amp; Public Section Visibility Switches
            </h2>
            <p className="text-xs text-slate-500">
              Configure search engine OpenGraph metadata and toggle optional
              portfolio sections on or off.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                SEO Page Title
              </label>
              <input
                name="seoTitle"
                defaultValue={profile.seoTitle ?? ""}
                placeholder="Maruf Ahammed — Software Engineer & Researcher"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Canonical Website Domain
              </label>
              <input
                name="website"
                defaultValue={profile.website}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              SEO Meta Description
            </label>
            <textarea
              name="seoDescription"
              rows={2}
              defaultValue={profile.seoDescription ?? ""}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
            />
          </div>

          {/* Visibility Switches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {[
              {
                name: "showStats",
                label: "Show Hero Quick Stats",
                checked: profile.showStats,
              },
              {
                name: "showAwards",
                label: "Show Awards Section",
                checked: profile.showAwards,
              },
              {
                name: "showBlogs",
                label: "Enable Blogs & Notes",
                checked: profile.showBlogs,
              },
              {
                name: "showCertifications",
                label: "Show Certifications",
                checked: profile.showCertifications,
              },
              {
                name: "showClubs",
                label: "Show Clubs & Leadership",
                checked: profile.showClubs,
              },
            ].map((toggle) => (
              <label
                key={toggle.name}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-blue-300 cursor-pointer transition-colors"
              >
                <span className="text-xs sm:text-sm font-medium text-slate-800">
                  {toggle.label}
                </span>
                <input
                  type="checkbox"
                  name={toggle.name}
                  defaultChecked={toggle.checked}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-medium px-6 py-2.5 rounded-lg shadow-xs transition-all cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Settings...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save All Profile &amp; Site Settings</span>
              </>
            )}
          </button>
        </div>
      </form>

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
