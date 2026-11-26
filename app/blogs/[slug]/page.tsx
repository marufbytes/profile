import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { getBlogPostBySlug, getProfile } from "@/lib/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.published) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [profile, post] = await Promise.all([
    getProfile(),
    getBlogPostBySlug(slug),
  ]);

  if (!profile.showBlogs || !post || !post.published) {
    notFound();
  }

  return (
    <div className="bg-slate-50/80 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </Link>

        <article className="rounded-2xl p-6 sm:p-10 border border-slate-200/90 bg-white shadow-xs space-y-6">
          <div className="space-y-3 border-b border-slate-100 pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
                {post.category}
              </span>
              {post.publishedAt && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  {post.publishedAt}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              {post.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          {post.coverImageUrl && (
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={post.coverImageUrl}
                alt={post.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          )}

          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
            {post.content}
          </div>
        </article>
      </div>
    </div>
  );
}
