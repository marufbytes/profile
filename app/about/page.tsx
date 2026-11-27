import type { Metadata } from "next";
import {
  Award,
  Briefcase,
  ExternalLink,
  Globe,
  GraduationCap,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";
import {
  getAwards,
  getCertifications,
  getClubs,
  getEducations,
  getExperiences,
  getProfile,
  getSkillCategories,
} from "@/lib/data";
import { EducationLogo } from "@/components/EducationLogo";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, software engineering experience, leadership timeline, and research focus of Maruf Ahammed.",
};

export default async function AboutPage() {
  const [
    profile,
    experiences,
    educations,
    skillCategories,
    certifications,
    clubs,
    awards,
  ] = await Promise.all([
    getProfile(),
    getExperiences(),
    getEducations(),
    getSkillCategories(),
    getCertifications(),
    getClubs(),
    getAwards(),
  ]);

  return (
    <div>
      {/* 1. Header & 2-Column Intro */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/70 via-slate-50 to-indigo-50/35 border-b border-slate-200/80 py-12 sm:py-16">
        <div className="absolute inset-0 hero-dot-pattern pointer-events-none opacity-70" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-600 font-semibold mb-1">
              Profile &amp; Direction
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              About {profile.name}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl p-6 border border-slate-200/90 bg-white shadow-xs space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-blue-700 font-semibold block">
                Software Engineering Focus
              </span>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {profile.aboutBio || profile.bio}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-600 font-mono">
                <span className="inline-flex items-center gap-1.5 bg-slate-100/90 px-2.5 py-1 rounded-md border border-slate-200/70">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-100/90 px-2.5 py-1 rounded-md border border-slate-200/70">
                  <Globe className="w-3.5 h-3.5 text-blue-600" />
                  {profile.languages.join(" / ")}
                </span>
              </div>
            </div>

            <div className="rounded-xl p-6 border border-blue-200/70 bg-white shadow-xs space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-blue-700 font-semibold block">
                Applied AI/ML &amp; Systems Research
              </span>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {profile.researchFocus}
              </p>
              <div className="pt-2 flex flex-wrap gap-1.5">
                {[
                  "Explainable AI (TreeSHAP)",
                  "Time-Series Forecasting",
                  "Acoustic Fault Diagnostics",
                  "Control Systems",
                  "FinTech Cybersecurity",
                ].map((topic) => (
                  <span
                    key={topic}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Experience & Education Side-by-Side / Stacked Timelines */}
      <section className="bg-slate-50/80 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Experience Timeline (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                  Career &amp; Campus Impact
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Experience &amp; Leadership
                </h2>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-blue-500/70 space-y-5">
              {experiences.map((exp) => {
                const isPresent = exp.dateRange
                  .toLowerCase()
                  .includes("present");
                return (
                  <div
                    key={exp.id}
                    className="relative rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <span className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-base font-semibold text-slate-900">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-blue-700">
                          {exp.organization}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs shrink-0">
                        <span
                          className={`px-2.5 py-0.5 rounded-md border ${
                            isPresent
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                              : "bg-blue-50 text-blue-700 border-blue-200/60"
                          }`}
                        >
                          {exp.dateRange}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/70">
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education Timeline (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                  Academic Credentials
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Education
                </h2>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-blue-500/70 space-y-5">
              {educations.map((edu) => (
                <div
                  key={edu.id}
                  className="relative rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all space-y-3"
                >
                  <span className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100" />

                  <div className="flex items-start gap-3">
                    <EducationLogo
                      degree={edu.degree}
                      institution={edu.institution}
                      logoUrl={edu.logoUrl}
                    />
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-base font-semibold text-slate-900 leading-snug">
                        {edu.degree}
                      </h3>
                      {edu.link ? (
                        <a
                          href={edu.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
                        >
                          <span className="truncate">{edu.institution}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-slate-700">
                          {edu.institution}
                        </p>
                      )}
                      {edu.location && (
                        <p className="text-xs text-slate-500">{edu.location}</p>
                      )}
                    </div>
                  </div>

                  {(edu.dateRange || edu.statusOrGpa) && (
                    <div
                      className={`flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 ${
                        edu.dateRange ? "justify-between" : "justify-end"
                      }`}
                    >
                      {edu.dateRange && (
                        <span className="font-mono text-xs text-slate-500">
                          {edu.dateRange}
                        </span>
                      )}
                      {edu.statusOrGpa && (
                        <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
                          {edu.statusOrGpa}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Optional Awards & Achievements Section (3-Column Grid when present) */}
      {profile.showAwards && awards.length > 0 && (
        <section
          id="awards"
          className="bg-white border-y border-slate-200/70 py-14 sm:py-16"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                  Recognition
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Awards &amp; Achievements
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {awards.map((award) => (
                <div
                  key={award.id}
                  className="rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-medium px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
                        {award.date}
                      </span>
                      {award.certificateUrl && (
                        <a
                          href={award.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800"
                        >
                          <span>Certificate</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {award.title}
                    </h3>
                    <p className="text-xs font-medium text-blue-700 mt-0.5">
                      {award.issuer}
                    </p>
                    {award.description && (
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {award.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Clubs & Extracurricular Leadership + Certifications (3-Column Grid) */}
      {(profile.showClubs || profile.showCertifications) && (
        <section className="bg-blue-50/35 border-t border-slate-200/70 py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
            {/* Clubs 3-Column Grid */}
            {profile.showClubs && clubs.length > 0 && (
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-white border border-blue-200/70 text-blue-600 flex items-center justify-center shadow-2xs">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                      Community &amp; Culture
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      Clubs &amp; Extracurricular Leadership
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clubs.map((club) => {
                    const isActive =
                      club.dateRange?.toLowerCase().includes("present") ||
                      club.dateRange?.toLowerCase().includes("active");
                    return (
                      <div
                        key={club.id}
                        className="rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
                              {club.role}
                            </span>
                            {club.dateRange && (
                              <span
                                className={`font-mono text-[11px] px-2 py-0.5 rounded-md border ${
                                  isActive
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                                    : "bg-slate-100 text-slate-600 border-slate-200/70"
                                }`}
                              >
                                {club.dateRange}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-semibold text-slate-900 leading-snug">
                            {club.organization}
                          </h3>
                          {club.description && (
                            <p className="text-sm text-slate-600 leading-relaxed mt-2">
                              {club.description}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Certifications & Technical Skills Summary (3-Column Grid) */}
            {profile.showCertifications && certifications.length > 0 && (
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-white border border-blue-200/70 text-blue-600 flex items-center justify-center shadow-2xs">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                      Verified Training
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      Certifications &amp; Technical Stack
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                            {cert.date || "Certified"}
                          </span>
                          {cert.url && (
                            <a
                              href={cert.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800"
                            >
                              <span>Verify</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-slate-900">
                          {cert.title}
                        </h3>
                        <p className="text-sm font-medium text-blue-700 mt-0.5">
                          {cert.issuer}
                        </p>
                        {cert.instructor && (
                          <p className="text-xs text-slate-500 mt-2">
                            Instructor: {cert.instructor}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  {skillCategories.slice(0, 2).map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-blue-700 font-semibold mb-2.5">
                        {cat.name}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.skills.map((s) => (
                          <span
                            key={s}
                            className="font-mono text-xs px-2 py-0.5 rounded bg-slate-50 text-slate-700 border border-slate-200/80"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
