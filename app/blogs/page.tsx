import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar } from "lucide-react";
import { getBlogPosts, getProfile } from "@/lib/data";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Blogs & Technical Notes",
  description:
    "Engineering articles, system design notes, and research reflections by Maruf Ahammed.",
};

export default async function BlogsPage() {
  const [profile, posts] = await Promise.all([
    getProfile(),
    getBlogPosts({ onlyPublished: true }),
  ]);

  if (!profile.showBlogs || posts.length === 0) {
    notFound();
  }

  return (
    <div>
      {/* Bluish Header Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/75 via-slate-50 to-indigo-50/35 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/35 border-b border-slate-200/80 dark:border-slate-800/90 py-12 sm:py-14">
        <div className="absolute inset-0 hero-dot-pattern pointer-events-none opacity-70" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
            Technical Writing
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Blogs &amp; Technical Notes
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Articles on full-stack engineering, database architecture, and
            applied machine learning research.
          </p>
        </div>
      </section>

      <section className="bg-slate-50/80 dark:bg-slate-950 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.slug}`}
                className="group rounded-xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:border-blue-300 dark:hover:border-blue-500/50 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video w-full rounded-lg overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 mb-4">
                    {post.coverImageUrl ? (
                      <img
                        src={post.coverImageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50/80 via-slate-50 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/40 text-blue-700 dark:text-blue-300 p-4 text-center">
                        <BookOpen className="w-5 h-5 mb-1.5 text-blue-600 dark:text-blue-400" />
                        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
                          {post.category}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60">
                      {post.category}
                    </span>
                    {post.publishedAt && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {post.publishedAt}
                      </span>
                    )}
                  </div>

                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors leading-snug mb-1.5">
                    {post.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
