import { ExternalLink, Layers } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import type { ProjectData } from "@/lib/fallback-data";

function getCategoryBadgeStyle(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes("full")) {
    return "bg-blue-50 text-blue-700 border-blue-200/70";
  }
  if (lower.includes("desktop")) {
    return "bg-indigo-50 text-indigo-700 border-indigo-200/70";
  }
  if (lower.includes("front")) {
    return "bg-sky-50 text-sky-700 border-sky-200/70";
  }
  return "bg-blue-50 text-blue-700 border-blue-200/70";
}

export function ProjectCard({ project }: { project: ProjectData }) {
  const isCompletedOrLive =
    project.status.toLowerCase().includes("complete") ||
    project.status.toLowerCase().includes("live") ||
    project.status.toLowerCase().includes("active");

  return (
    <article className="group rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        {/* Compact aspect-video thumbnail */}
        <div className="aspect-video w-full rounded-lg overflow-hidden border border-slate-200/80 bg-slate-100 mb-4 relative">
          {project.thumbnailUrl ? (
            <img
              src={project.thumbnailUrl}
              alt={project.title}
              className="aspect-video w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50/80 via-slate-50 to-indigo-50/50 text-slate-600 p-4 text-center">
              <div className="w-9 h-9 rounded-lg bg-white border border-blue-200/80 text-blue-600 shadow-2xs flex items-center justify-center mb-2">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-blue-700 font-semibold">
                {project.category} Platform
              </span>
              <span className="text-xs font-medium text-slate-700 mt-0.5 line-clamp-1">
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
                ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                : "bg-slate-100 text-slate-600 border-slate-200/70"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-1.5">
          {project.title}
        </h3>

        {/* Concise Description */}
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
          {project.description}
        </p>
      </div>

      {/* Bottom: Tech Stack Tags & Links */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] text-slate-700 bg-slate-100/90 border border-slate-200/70 px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="font-mono text-[11px] text-blue-700 bg-blue-50/70 border border-blue-200/50 px-1.5 py-0.5 rounded">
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
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 px-2 py-1 rounded-md border border-transparent hover:border-blue-200 hover:bg-blue-50/60 transition-colors"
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
              className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/60 transition-colors"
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
