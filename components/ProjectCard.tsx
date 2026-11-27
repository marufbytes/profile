import { ExternalLink, Layers } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import type { ProjectData } from "@/lib/fallback-data";

function getCategoryBadgeStyle(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes("full")) {
    return "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200/70 dark:border-blue-800/60";
  }
  if (lower.includes("desktop")) {
    return "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border-indigo-200/70 dark:border-indigo-800/60";
  }
  if (lower.includes("front")) {
    return "bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200/70 dark:border-sky-800/60";
  }
  return "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200/70 dark:border-blue-800/60";
}

export function ProjectCard({ project }: { project: ProjectData }) {
  const isCompletedOrLive =
    project.status.toLowerCase().includes("complete") ||
    project.status.toLowerCase().includes("live") ||
    project.status.toLowerCase().includes("active");

  return (
    <article className="group rounded-xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        {/* Compact aspect-video thumbnail */}
        <div className="aspect-video w-full rounded-lg overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 mb-4 relative">
          {project.thumbnailUrl ? (
            <img
              src={project.thumbnailUrl}
              alt={project.title}
              className="aspect-video w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50/80 via-slate-50 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/40 text-slate-600 dark:text-slate-300 p-4 text-center">
              <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 shadow-2xs flex items-center justify-center mb-2">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-blue-700 dark:text-blue-300 font-semibold">
                {project.category} Platform
              </span>
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-0.5 line-clamp-1">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Category + Status Header */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md border ${getCategoryBadgeStyle(
              project.category
            )}`}
          >
            {project.category}
          </span>
          <span
            className={`font-mono text-[11px] px-2 py-0.5 rounded-md border ${
              isCompletedOrLive
                ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/60"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/70 dark:border-slate-700"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-1.5">
          {project.title}
        </h3>

        {/* Concise Description */}
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-4">
          {project.description}
        </p>
      </div>

      {/* Bottom: Tech Stack Tags & Links */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-slate-700 dark:text-slate-300 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/80 px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-300 bg-blue-50/70 dark:bg-blue-950/70 border border-blue-200/50 dark:border-blue-800/60 px-1.5 py-0.5 rounded">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Source Code on GitHub"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 px-2 py-1 rounded-md border border-transparent hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/60 dark:hover:bg-blue-950/60 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Live Demo"
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:text-emerald-800 dark:hover:text-emerald-200 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/70 border border-emerald-200/60 dark:border-emerald-800/60 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
