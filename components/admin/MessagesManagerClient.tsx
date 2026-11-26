"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Mail, Reply, Search, Trash2 } from "lucide-react";
import type { ContactMessageData } from "@/lib/fallback-data";
import {
  deleteContactMessageAction,
  markMessageReadAction,
} from "@/app/actions/portfolio";
import {
  AdminToast,
  ConfirmDeleteModal,
  type ToastState,
} from "@/components/admin/AdminUI";

export function MessagesManagerClient({
  initialMessages,
}: {
  initialMessages: ContactMessageData[];
}) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessageData | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filteredMessages = useMemo(() => {
    return initialMessages.filter((m) => {
      if (filter === "unread" && m.isRead) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [initialMessages, filter, search]);

  async function handleToggleRead(msg: ContactMessageData) {
    const res = await markMessageReadAction(msg.id, !msg.isRead);
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setLoading(true);
    const res = await deleteContactMessageAction(deleteTarget.id);
    setLoading(false);
    setDeleteTarget(null);
    setToast({ type: res.success ? "success" : "error", text: res.message });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Contact Messages ({initialMessages.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Messages submitted via /contact are stored here and forwarded to
            Formspree.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            All ({initialMessages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("unread")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              filter === "unread"
                ? "bg-blue-600 text-white"
                : "bg-white border border-slate-200 text-slate-600"
            }`}
          >
            Unread ({initialMessages.filter((m) => !m.isRead).length})
          </button>
        </div>
      </div>

      {/* Search */}
      {initialMessages.length > 0 && (
        <div className="rounded-xl p-4 border border-slate-200 bg-white shadow-2xs">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sender name, email, subject, or message..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      )}

      {filteredMessages.length === 0 ? (
        <div className="rounded-xl p-10 border border-slate-200 bg-white text-center space-y-2">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Mail className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-slate-800">
            No matching messages found
          </p>
          <p className="text-xs text-slate-500">
            New submissions from the public contact form will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl p-5 border shadow-2xs transition-colors ${
                msg.isRead
                  ? "border-slate-200 bg-white"
                  : "border-blue-300 bg-blue-50/25"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex flex-wrap items-center gap-2">
                  {!msg.isRead && (
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-blue-600 text-white font-semibold">
                      Unread
                    </span>
                  )}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {msg.subject}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {new Date(msg.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="text-xs text-slate-600 mb-3">
                From:{" "}
                <span className="font-semibold text-slate-800">{msg.name}</span>{" "}
                &lt;{msg.email}&gt;
              </div>

              <p className="text-sm text-slate-700 whitespace-pre-line bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                {msg.message}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-2 mt-4">
                <a
                  href={`mailto:${msg.email}?subject=${encodeURIComponent(
                    `Re: ${msg.subject}`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
                >
                  <Reply className="w-3.5 h-3.5" />
                  <span>Reply via Email</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleToggleRead(msg)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{msg.isRead ? "Mark Unread" : "Mark Read"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(msg)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-red-600 hover:bg-red-50 hover:border-red-200 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDeleteModal
        open={Boolean(deleteTarget)}
        itemName={deleteTarget?.subject ?? ""}
        loading={loading}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <AdminToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
