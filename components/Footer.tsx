"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, Mail, MapPin } from "lucide-react";
import { SocialPlatformIcon } from "@/components/BrandIcons";
import type { ProfileData } from "@/lib/fallback-data";

export function Footer({
  profile,
  showBlogsLink = false,
}: {
  profile: ProfileData;
  showBlogsLink?: boolean;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 border-t-2 border-blue-600/80 dark:border-blue-500/60 mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          {/* Brand & Bio Summary */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              {profile.logoUrl && (
                <img
                  src={profile.logoUrl}
                  alt={profile.name}
                  className="w-7 h-7 rounded-full object-cover border border-slate-700 bg-white/95"
                />
              )}
              <span className="text-base font-semibold text-white tracking-tight">
                {profile.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              {profile.subtitle}
            </p>
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-sm">
              <Link
                href="/"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                About
              </Link>
              <Link
                href="/projects"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                Projects
              </Link>
              <Link
                href="/publications"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                Publications
              </Link>
              {showBlogsLink && (
                <Link
                  href="/blogs"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Blogs
                </Link>
              )}
              <Link
                href="/contact"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              {profile.socialLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.platform}
                  title={item.platform}
                  className="p-2 rounded-lg bg-slate-800/80 dark:bg-slate-900 border border-slate-700/80 dark:border-slate-800 text-slate-300 hover:text-white hover:border-blue-500 hover:bg-blue-600/20 transition-all"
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
                  aria-label="Email"
                  title={`Email ${profile.email}`}
                  className="p-2 rounded-lg bg-slate-800/80 dark:bg-slate-900 border border-slate-700/80 dark:border-slate-800 text-slate-300 hover:text-white hover:border-blue-500 hover:bg-blue-600/20 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Admin Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400">
          <span>&copy; 2026 {profile.name}. All rights reserved.</span>
          <Link
            href="/admin"
            title="Admin Console"
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-blue-400 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Console</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
