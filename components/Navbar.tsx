"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, ShieldCheck, X } from "lucide-react";

interface NavbarProps {
  name: string;
  cvUrl: string;
  logoUrl?: string;
  showBlogsLink?: boolean;
}

export function Navbar({
  name,
  cvUrl,
  logoUrl,
  showBlogsLink = false,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Publications", href: "/publications" },
    ...(showBlogsLink ? [{ label: "Blogs", href: "/blogs" }] : []),
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 h-16 bg-white/85 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-full flex items-center justify-between gap-2">
        {/* Left: Hamburger (mobile only) + Brand */}
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="md:hidden -ml-2 p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 text-slate-900 font-semibold tracking-tight text-base hover:text-blue-600 transition-colors whitespace-nowrap"
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={name}
                className="w-8 h-8 rounded-full object-cover border border-blue-200/80 ring-2 ring-blue-50 shrink-0"
              />
            ) : (
              <span className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                MA
              </span>
            )}
            <span>{name}</span>
          </Link>
        </div>

        {/* Center: Navigation Links (md and up) */}
        <nav className="hidden md:flex items-center md:gap-1 lg:gap-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-2.5 lg:px-3.5 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all border ${
                isActive(item.href)
                  ? "bg-blue-50 text-blue-700 border-blue-200/70 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 border-transparent"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Download CV (md and up) */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium md:px-3 lg:px-4 py-2 rounded-lg shadow-xs whitespace-nowrap transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </div>
      </div>

      {/* Mobile Slide-Down Menu (below md) */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-5 pt-2 pb-4 space-y-1 shadow-md">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-blue-50 text-blue-700 border border-blue-200/60"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-600 text-xs font-mono"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
