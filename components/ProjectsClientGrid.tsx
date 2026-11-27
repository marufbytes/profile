"use client";

import { useMemo, useState } from "react";
import type { ProjectData } from "@/lib/fallback-data";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsClientGrid({ projects }: { projects: ProjectData[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const base = ["All", "Full-Stack", "Frontend", "Desktop"];
    for (const p of projects) {
      if (
        p.category &&
        !base.some((b) => b.toLowerCase() === p.category.toLowerCase())
      ) {
        base.push(p.category);
      }
    }
    return base;
  }, [projects]);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            p.category === selectedCategory
        );

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-4">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter(
                  (p) =>
                    p.category.toLowerCase().includes(category.toLowerCase()) ||
                    p.category === category
                ).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-300"
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-xs px-1.5 py-0.5 rounded ${
                  isActive
                    ? "bg-blue-700 text-blue-100"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive 3 / 2 / 1 Compact Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-xl p-10 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-sm text-slate-500 dark:text-slate-400">
          No projects found in the &ldquo;{selectedCategory}&rdquo; category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
