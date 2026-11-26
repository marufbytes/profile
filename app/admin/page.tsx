import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  FilePenLine,
  FolderKanban,
  GraduationCap,
  Mail,
  Trophy,
  UserCheck,
} from "lucide-react";
import { getDashboardStats } from "@/lib/data";
import { SeedDatabaseButton } from "@/components/admin/SeedDatabaseButton";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const metricCards = [
    {
      label: "Projects",
      value: stats.totalProjects,
      sub: `${stats.featuredProjects} featured on Home`,
      href: "/admin/projects",
      icon: FolderKanban,
      tone: "bg-blue-50 text-blue-600 border-blue-200/70",
    },
    {
      label: "Publications",
      value: stats.totalPublications,
      sub: `${stats.featuredPublications} featured on Home`,
      href: "/admin/publications",
      icon: BookOpen,
      tone: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
    },
    {
      label: "Experience",
      value: stats.totalExperiences,
      sub: `${stats.totalEducations} education entries`,
      href: "/admin/experience",
      icon: Briefcase,
      tone: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
    },
    {
      label: "Awards & Honors",
      value: stats.totalAwards,
      sub: stats.totalAwards > 0 ? "Active on public site" : "Hidden until added",
      href: "/admin/awards",
      icon: Trophy,
      tone: "bg-amber-50 text-amber-600 border-amber-200/70",
    },
    {
      label: "Blog Posts",
      value: stats.totalBlogs,
      sub: `${stats.publishedBlogs} published articles`,
      href: "/admin/blogs",
      icon: FilePenLine,
      tone: "bg-sky-50 text-sky-600 border-sky-200/70",
    },
    {
      label: "Unread Messages",
      value: stats.unreadMessages,
      sub: `${stats.totalMessages} total inquiries`,
      href: "/admin/messages",
      icon: Mail,
      tone: "bg-rose-50 text-rose-600 border-rose-200/70",
    },
  ];

  const modules = [
    {
      title: "Profile, Socials & Section Toggles",
      desc: "Edit bio, CV PDF, portrait upload, dynamic social links, SEO metadata, and section visibility switches.",
      href: "/admin/profile",
      icon: UserCheck,
    },
    {
      title: "Projects & Thumbnails",
      desc: "Create, edit, upload screenshots, toggle visibility/featured flags, and reorder software projects.",
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      title: "Publications & Research PDFs",
      desc: "Manage conference papers, journal articles, abstracts, DOI links, and upload paper PDFs.",
      href: "/admin/publications",
      icon: BookOpen,
    },
    {
      title: "Experience & Leadership",
      desc: "Add or update software engineering internships, campus ambassador roles, and leadership positions.",
      href: "/admin/experience",
      icon: Briefcase,
    },
    {
      title: "Academic Education",
      desc: "Update degrees, CGPA/GPA metrics, institution logos, and external university links.",
      href: "/admin/education",
      icon: GraduationCap,
    },
    {
      title: "Skills, Certifications & Clubs",
      desc: "Manage grouped technical skills, verified certifications, and university club roles.",
      href: "/admin/skills",
      icon: Award,
    },
    {
      title: "Awards & Achievements",
      desc: "Future-ready honors, fellowships, hackathons, and competition awards (auto-displays when populated).",
      href: "/admin/awards",
      icon: Trophy,
    },
    {
      title: "Blogs & Technical Notes",
      desc: "Write and publish technical articles. Automatically enables /blogs in navigation when published.",
      href: "/admin/blogs",
      icon: FilePenLine,
    },
    {
      title: "Contact Inbox",
      desc: "Review incoming messages, toggle read/unread status, and reply directly via email.",
      href: "/admin/messages",
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="rounded-2xl p-6 border border-blue-200/70 bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/40 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-blue-700 font-semibold">
            Portfolio Control Center
          </span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            Welcome back, Maruf Ahammed
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Manage every section, upload assets, and publish updates in real time.
          </p>
        </div>
        <SeedDatabaseButton />
      </div>

      {!stats.dbConfigured && (
        <div className="rounded-xl p-4 border border-amber-200 bg-amber-50 text-xs text-amber-900 space-y-1">
          <p className="font-semibold">
            PostgreSQL DATABASE_URL not yet connected
          </p>
          <p className="text-amber-800">
            Connect your Neon PostgreSQL URL in <code className="font-mono">.env</code> and run{" "}
            <code className="font-mono">npx prisma db push</code> to persist edits.
          </p>
        </div>
      )}

      {/* 6 Metric Cards (3x2 Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {card.label}
                </p>
                <p className="text-3xl font-bold text-slate-900 font-mono mt-1.5">
                  {card.value}
                </p>
                <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
              </div>
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${card.tone}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Complete Module Directory */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Content Modules &amp; Settings
          </h2>
          <p className="text-xs text-slate-500">
            Select any module below to add, edit, reorder, or toggle visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="group rounded-xl p-5 border border-slate-200/90 bg-white shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
