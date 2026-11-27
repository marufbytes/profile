import Link from "next/link";
import {
  ArrowRight,
  Award as AwardIcon,
  BookOpen,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
} from "lucide-react";
import { SocialPlatformIcon } from "@/components/BrandIcons";
import {
  getAwards,
  getBlogPosts,
  getExperiences,
  getProfile,
  getProjects,
  getPublications,
  getSkillCategories,
} from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";

function getPubStatusBadge(status: string): string {
  const s = status.toLowerCase();
  if (s.includes("present") || s.includes("publish")) {
    return "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-800/60";
  }
  return "bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200/70 dark:border-blue-800/60";
}

export default async function HomePage() {
  const [
    profile,
    allProjects,
    featuredProjects,
    allPublications,
    featuredPublications,
    skillCategories,
    experiences,
    featuredAwards,
    publishedBlogs,
  ] = await Promise.all([
    getProfile(),
    getProjects(),
    getProjects({ onlyFeatured: true }),
    getPublications(),
    getPublications({ onlyFeatured: true }),
    getSkillCategories(),
    getExperiences(),
    getAwards({ onlyFeatured: true }),
    getBlogPosts({ onlyPublished: true }),
  ]);

  // Show 3 or 6 featured projects so the 3-column desktop grid stays balanced with no awkward empty slot
  const balancedFeaturedProjects =
    featuredProjects.length >= 6
      ? featuredProjects.slice(0, 6)
      : featuredProjects.length >= 3
      ? featuredProjects.slice(0, 3)
      : allProjects.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section with Soft Bluish-Slate Atmosphere */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/80 via-slate-50 to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/35 border-b border-slate-200/80 dark:border-slate-800/90">
        <div className="absolute inset-0 hero-dot-pattern pointer-events-none opacity-80" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-18 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Columns: Intro, Actions, Quick Highlights */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200/80 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 font-mono text-xs font-medium shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-blue-400" />
                </span>
                <span>{profile.availabilityText}</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {profile.name}
                </h1>
                <p className="text-base sm:text-lg font-medium text-blue-700 dark:text-blue-400">
                  {profile.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {profile.bio}
              </p>

              {/* Action Buttons & Inline Social Icons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4.5 py-2.5 rounded-lg shadow-xs transition-all"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-300 border border-slate-200/90 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500/50 text-sm font-medium px-4.5 py-2.5 rounded-lg shadow-2xs transition-all"
                >
                  <span>Contact Me</span>
                </Link>

                <div className="h-5 w-px bg-slate-300/80 dark:bg-slate-700 mx-1 hidden sm:block" />

                <div className="flex items-center gap-2">
                  {profile.socialLinks.slice(0, 4).map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={item.platform}
                      className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-500/50 shadow-2xs transition-all"
                    >
                      <SocialPlatformIcon
                        platform={item.platform}
                        className="w-4 h-4"
                      />
                    </a>
                  ))}
                  {profile.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      title="Email"
                      className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-500/50 shadow-2xs transition-all"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Quick Highlights / Stats Strip */}
              {profile.showStats && (
                <div className="pt-3 grid grid-cols-3 gap-3 max-w-lg">
                  <div className="rounded-xl px-3.5 py-2.5 bg-white/90 dark:bg-slate-900/90 border border-blue-100/90 dark:border-slate-800 shadow-2xs">
                    <p className="font-mono text-lg sm:text-xl font-bold text-blue-700 dark:text-blue-400">
                      {allProjects.length}+
                    </p>
                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Software Projects
                    </p>
                  </div>
                  <div className="rounded-xl px-3.5 py-2.5 bg-white/90 dark:bg-slate-900/90 border border-blue-100/90 dark:border-slate-800 shadow-2xs">
                    <p className="font-mono text-lg sm:text-xl font-bold text-blue-700 dark:text-blue-400">
                      {allPublications.length}
                    </p>
                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Research Papers
                    </p>
                  </div>
                  <div className="rounded-xl px-3.5 py-2.5 bg-white/90 dark:bg-slate-900/90 border border-blue-100/90 dark:border-slate-800 shadow-2xs">
                    <p className="font-mono text-lg sm:text-xl font-bold text-blue-700 dark:text-blue-400">
                      {experiences.length}
                    </p>
                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      Leadership Roles
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 Columns: Cleanly Framed Portrait Card */}
            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <div className="w-full max-w-sm rounded-2xl p-4 bg-white/95 dark:bg-slate-900/95 border border-blue-200/70 dark:border-blue-500/30 ring-4 ring-blue-100/80 dark:ring-blue-500/20 shadow-sm">
                <div className="aspect-square w-full rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                  <img
                    src={profile.profileImageUrl}
                    alt={profile.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="pt-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {profile.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>{profile.location}</span>
                    </p>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 font-medium shrink-0">
                    BSc CSE · AIUB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Selected Projects (Balanced 3 or 6 Grid) */}
      <section className="bg-slate-50/80 dark:bg-slate-950 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
                Engineering Portfolio
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                Selected Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 bg-blue-50/70 dark:bg-blue-950/60 hover:bg-blue-100/70 dark:hover:bg-blue-900/60 border border-blue-200/60 dark:border-blue-800/60 px-3.5 py-1.5 rounded-lg transition-colors self-start sm:self-auto"
            >
              <span>View All {allProjects.length} Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {balancedFeaturedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selected Publications (Structured Full-Width Academic Rows) */}
      <section className="bg-white dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
                Academic Research
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                Selected Publications
              </h2>
            </div>
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 bg-blue-50/70 dark:bg-blue-950/60 hover:bg-blue-100/70 dark:hover:bg-blue-900/60 border border-blue-200/60 dark:border-blue-800/60 px-3.5 py-1.5 rounded-lg transition-colors self-start sm:self-auto"
            >
              <span>View All {allPublications.length} Publications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {featuredPublications.slice(0, 4).map((pub) => (
              <article
                key={pub.id}
                className="group rounded-xl p-5 border border-slate-200/90 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-900/90 hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start lg:items-center">
                  {/* Left: Date & Type */}
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start gap-2 lg:gap-1">
                    <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200/60 dark:border-blue-800/60 px-2.5 py-0.5 rounded-md">
                      {pub.date}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {pub.type}
                    </span>
                  </div>

                  {/* Center: Title, Venue, Summary */}
                  <div className="lg:col-span-7 space-y-1">
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{pub.conference}</span>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
                      <span>{pub.venue}</span>
                    </p>
                    {pub.summary && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 pt-0.5">
                        {pub.summary}
                      </p>
                    )}
                  </div>

                  {/* Right: Status Badge + PDF / DOI Links */}
                  <div className="lg:col-span-3 flex items-center lg:justify-end gap-2 pt-1 lg:pt-0">
                    <span
                      className={`font-mono text-[11px] font-medium px-2.5 py-1 rounded-md border ${getPubStatusBadge(
                        pub.status
                      )}`}
                    >
                      {pub.status}
                    </span>
                    {pub.pdfUrl && (
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-700 dark:text-blue-300 hover:text-white bg-blue-50 dark:bg-blue-950/70 hover:bg-blue-600 dark:hover:bg-blue-600 border border-blue-200/80 dark:border-blue-800/60 hover:border-blue-600 px-3 py-1 rounded-lg transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}
                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500/50 px-2.5 py-1 rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>DOI</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technical Skills Overview (3-Column Responsive Grid on Bluish Tint Band) */}
      <section className="bg-blue-50/35 dark:bg-slate-950 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
              Core Competencies
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Technical Skills Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-blue-700 dark:text-blue-400 font-semibold">
                    {category.name}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    {category.skills.length} skills
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-blue-500/50 hover:bg-blue-50/60 dark:hover:bg-blue-950/50 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional 5. Featured Awards (Only shown if enabled & items exist) */}
      {profile.showAwards && featuredAwards.length > 0 && (
        <section className="bg-white dark:bg-slate-900/50 border-t border-slate-200/70 dark:border-slate-800/80 py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
                  Honors &amp; Milestones
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                  Awards &amp; Achievements
                </h2>
              </div>
              <Link
                href="/about#awards"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
              >
                <span>See All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredAwards.slice(0, 3).map((award) => (
                <div
                  key={award.id}
                  className="rounded-xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border border-blue-200/60 dark:border-blue-800/60 px-2.5 py-0.5 rounded-md">
                      <AwardIcon className="w-3.5 h-3.5" />
                      {award.date}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {award.title}
                  </h3>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                    {award.issuer}
                  </p>
                  {award.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-2">
                      {award.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional 6. Latest Blog Notes (Only shown if enabled & published posts exist) */}
      {profile.showBlogs && publishedBlogs.length > 0 && (
        <section className="bg-slate-50/80 dark:bg-slate-950 border-t border-slate-200/70 dark:border-slate-800/80 py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
                  Technical Writing
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                  Latest Articles &amp; Notes
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
              >
                <span>Read All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedBlogs.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="group rounded-xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60">
                        {post.category}
                      </span>
                      {post.publishedAt && (
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {post.publishedAt}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1.5">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 mt-4">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
