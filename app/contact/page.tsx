import type { Metadata } from "next";
import { getProfile } from "@/lib/data";
import { ContactClientSection } from "@/components/ContactClientSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Maruf Ahammed for software engineering roles, full-stack web development, or academic research collaborations.",
};

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div>
      {/* Bluish Header Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/75 via-slate-50 to-indigo-50/35 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/35 border-b border-slate-200/80 dark:border-slate-800/90 py-12 sm:py-14">
        <div className="absolute inset-0 hero-dot-pattern pointer-events-none opacity-70" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold mb-1">
            Correspondence
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Contact &amp; Collaboration
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Available for full-stack software engineering roles and applied
            AI/ML research collaborations.
          </p>
        </div>
      </section>

      {/* Main 12-Column Split */}
      <section className="bg-slate-50/80 dark:bg-slate-950 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <ContactClientSection profile={profile} />
        </div>
      </section>
    </div>
  );
}
