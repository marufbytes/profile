"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SocialPlatformIcon } from "@/components/BrandIcons";
import type { ProfileData } from "@/lib/fallback-data";
import { submitContactMessageAction } from "@/app/actions/portfolio";

export function ContactClientSection({ profile }: { profile: ProfileData }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleCopy(text: string, field: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setToast(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitContactMessageAction(formData);

    setSubmitting(false);
    setToast({
      type: result.success ? "success" : "error",
      text: result.message,
    });

    if (result.success) {
      form.reset();
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 5 Columns: Direct Contact Info + Dynamic Social Profile Buttons */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-xl p-5 sm:p-6 border border-slate-200/90 bg-white shadow-xs space-y-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
              Direct Channels
            </p>
            <h2 className="text-lg font-bold text-slate-900">
              Contact Information
            </h2>
          </div>

          {/* Email */}
          <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-blue-300 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase text-slate-500">
                  Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-medium text-slate-900 hover:text-blue-700 truncate block"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.email, "email")}
              title="Copy Email"
              className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors shrink-0 cursor-pointer"
            >
              {copiedField === "email" ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-blue-300 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase text-slate-500">
                  Phone
                </p>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="text-sm font-medium text-slate-900 hover:text-blue-700 block"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.phone, "phone")}
              title="Copy Phone"
              className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors shrink-0 cursor-pointer"
            >
              {copiedField === "phone" ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80">
            <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase text-slate-500">
                Location
              </p>
              <p className="text-sm font-medium text-slate-900">
                {profile.location}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Social Profiles */}
        <div className="rounded-xl p-5 sm:p-6 border border-slate-200/90 bg-white shadow-xs space-y-3.5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
              Online Presence
            </p>
            <h2 className="text-lg font-bold text-slate-900">
              Social &amp; Academic Profiles
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {profile.socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-slate-200/90 bg-slate-50/50 hover:border-blue-300 hover:bg-blue-50/60 text-sm font-medium text-slate-700 hover:text-blue-700 transition-all"
              >
                <SocialPlatformIcon
                  platform={item.platform}
                  className="w-4 h-4 text-blue-600 shrink-0"
                />
                <span className="truncate">{item.platform}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right 7 Columns: Clean Interactive Contact Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl p-6 sm:p-7 border border-slate-200/90 bg-white shadow-xs space-y-5"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
              Message Box
            </p>
            <h2 className="text-lg font-bold text-slate-900">
              Send a Direct Message
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Inquiries regarding software engineering roles, research
              collaborations, or academic discussions.
            </p>
          </div>

          {toast && (
            <div
              className={`p-3.5 rounded-lg border text-xs sm:text-sm font-medium ${
                toast.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {toast.text}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Dr. / Eng. Jane Doe"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/40 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jane@university.edu"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/40 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="Software Engineering Opportunity / Research Collaboration"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/40 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder="Write your message here..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50/40 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-y"
            />
          </div>

          <div className="pt-1 flex items-center justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-xs transition-all cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
