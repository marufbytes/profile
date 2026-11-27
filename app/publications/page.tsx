import type { Metadata } from "next";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
} from "lucide-react";
import { getPublications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Academic research papers, conference publications, and presented abstracts by Maruf Ahammed.",
};

function getStatusBadgeClasses(status: string): string {
  const lower = status.toLowerCase();
  if (lower.includes("present") || lower.includes("publish")) {
    return "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/60";
  }
  return "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200/70 dark:border-blue-800/60";
}

export default async function PublicationsPage() {
  const publications = await getPublications();

  return (
    <div>
      {/* Bluish Header Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/75 via-slate-50 to-indigo-50/35 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/35 border-b border-slate-200/80 dark:border-slate-800/90 py-12 sm:py-14">
        <div className="absolute inset-0 hero-dot-pattern pointer-events-none opacity-70" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
            Academic Scholarship
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Publications &amp; Research Papers
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Peer-reviewed conference papers and academic abstracts spanning
            explainable AI, acoustic machine-fault detection, nuclear safety
            control systems, and cybersecurity.
          </p>
        </div>
      </section>

      {/* Structured Full-Width Academic Rows */}
      <section className="bg-slate-50/80 dark:bg-slate-950 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-4">
          {publications.map((pub, index) => (
            <article
              key={pub.id}
              className="group rounded-xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Column: Index + Date + Type */}
                <div className="lg:col-span-2 flex flex-wrap lg:flex-col items-center lg:items-start gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                      [{String(index + 1).padStart(2, "0")}]
                    </span>
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200/60 dark:border-blue-800/60 px-2.5 py-0.5 rounded-md">
                      {pub.date}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {pub.type}
                  </span>
                </div>

                {/* Center Column: Title, Venue, Summary */}
                <div className="lg:col-span-7 space-y-2">
                  <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {pub.title}
                  </h2>
                  <div className="space-y-1">
                    <div className="flex items-start gap-1.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                      <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{pub.conference}</span>
                    </div>
                    <div className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      <MapPin className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
                      <span>{pub.venue}</span>
                    </div>
                  </div>
                  {pub.summary && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-0.5">
                      {pub.summary}
                    </p>
                  )}
                </div>

                {/* Right Column: Status Badge + PDF / DOI Buttons */}
                <div className="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-2.5 pt-1">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium px-3 py-1 rounded-md border ${getStatusBadgeClasses(
                      pub.status
                    )}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{pub.status}</span>
                  </span>

                  {pub.pdfUrl && (
                    <a
                      href={pub.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-700 dark:text-blue-300 hover:text-white bg-blue-50 dark:bg-blue-950/70 hover:bg-blue-600 dark:hover:bg-blue-600 border border-blue-200/80 dark:border-blue-800/60 hover:border-blue-600 px-3.5 py-1.5 rounded-lg transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View PDF</span>
                    </a>
                  )}

                  {pub.doiUrl && (
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500/50 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>External / DOI</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
