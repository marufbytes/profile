"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Loader2,
  Upload,
  X,
  XCircle,
} from "lucide-react";

// ---------------------------------------------------------------------------
// 1. Toast Notification Banner / Popover
// ---------------------------------------------------------------------------
export interface ToastState {
  type: "success" | "error";
  text: string;
}

export function AdminToast({
  toast,
  onClose,
}: {
  toast: ToastState | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg bg-white border-slate-200 animate-in fade-in slide-in-from-bottom-2">
      {toast.type === "success" ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
      ) : (
        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
      )}
      <p className="text-xs sm:text-sm font-medium text-slate-800">
        {toast.text}
      </p>
      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-md text-slate-400 hover:text-slate-700 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Reusable SaaS Modal Dialog
// ---------------------------------------------------------------------------
export function AdminModal({
  open,
  title,
  subtitle,
  onClose,
  children,
  maxWidth = "max-w-2xl",
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/55 backdrop-blur-xs overflow-y-auto">
      <div
        className={`w-full ${maxWidth} rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col`}
      >
        {/* Sticky Modal Header */}
        <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Confirmation Dialog for Deletions
// ---------------------------------------------------------------------------
export function ConfirmDeleteModal({
  open,
  itemName,
  loading,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  itemName: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-6 space-y-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Confirm Deletion
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-slate-900">
                &ldquo;{itemName}&rdquo;
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-medium cursor-pointer disabled:opacity-60"
          >
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>Delete Permanently</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Media / Asset Helper (Paste URL OR Upload Image / PDF directly)
// ---------------------------------------------------------------------------
export function AssetUploadInput({
  name,
  label,
  defaultValue = "",
  accept = "image/*,application/pdf",
  placeholder = "/assets/images/... or https://...",
  kind = "image",
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  accept?: string;
  placeholder?: string;
  kind?: "image" | "pdf" | "any";
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadNote, setUploadNote] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setValue(defaultValue ?? "");
  }, [defaultValue]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadNote(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as {
        success: boolean;
        url?: string;
        message?: string;
      };
      if (json.success && json.url) {
        setValue(json.url);
        setUploadNote(json.message || "Uploaded!");
      } else {
        setUploadNote(json.message || "Upload failed.");
      }
    } catch {
      setUploadNote("Network error while uploading file.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  const isPdf =
    kind === "pdf" ||
    value.toLowerCase().endsWith(".pdf") ||
    value.startsWith("data:application/pdf");

  const isImage =
    !isPdf &&
    Boolean(value) &&
    (kind === "image" ||
      /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(value) ||
      value.startsWith("data:image/"));

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-700">{label}</label>
      <div className="flex items-center gap-2">
        <input
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-mono text-slate-800 focus:outline-none focus:border-blue-500"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium transition-colors shrink-0 cursor-pointer disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Upload className="w-3.5 h-3.5" />
          )}
          <span>{uploading ? "Uploading..." : "Upload"}</span>
        </button>
      </div>

      {/* Inline Preview / Status */}
      {(isImage || isPdf || uploadNote) && (
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2 min-w-0">
            {isImage && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <img
                  src={value}
                  alt="Preview"
                  className="w-9 h-9 rounded-md object-cover border border-slate-200 bg-slate-50"
                />
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 truncate max-w-[220px]">
                  <ImageIcon className="w-3 h-3 text-blue-600 shrink-0" />
                  Preview ready
                </span>
              </div>
            )}
            {isPdf && value && (
              <a
                href={value}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-700 bg-blue-50 border border-blue-200/70 px-2 py-0.5 rounded"
              >
                <FileText className="w-3 h-3" />
                <span>Open attached PDF</span>
              </a>
            )}
          </div>
          {uploadNote && (
            <span className="font-mono text-[11px] text-blue-600">
              {uploadNote}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
