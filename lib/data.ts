import { prisma } from "./prisma";
import {
  DEFAULT_AWARDS,
  DEFAULT_BLOG_POSTS,
  DEFAULT_CERTIFICATIONS,
  DEFAULT_CLUBS,
  DEFAULT_EDUCATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_PUBLICATIONS,
  DEFAULT_SKILL_CATEGORIES,
  type AwardData,
  type BlogPostData,
  type CertificationData,
  type ClubData,
  type ContactMessageData,
  type EducationData,
  type ExperienceData,
  type ProfileData,
  type ProjectData,
  type PublicationData,
  type SkillCategoryData,
  type SocialLinkItem,
} from "./fallback-data";

function hasDatabaseUrl(): boolean {
  return Boolean(
    process.env.DATABASE_URL &&
      !process.env.DATABASE_URL.includes("ep-example-123456")
  );
}

function normalizeSocialLinks(
  raw: unknown,
  fallbackProfile: {
    githubUrl: string;
    linkedinUrl: string;
    facebookUrl: string;
    instagramUrl: string;
  }
): SocialLinkItem[] {
  if (Array.isArray(raw) && raw.length > 0) {
    return raw
      .filter(
        (item): item is SocialLinkItem =>
          Boolean(
            item &&
              typeof item === "object" &&
              "platform" in item &&
              "url" in item &&
              typeof (item as { url: unknown }).url === "string" &&
              (item as { url: string }).url.trim() !== ""
          )
      )
      .map((item, idx) => ({
        id: item.id || `soc-${idx}`,
        platform: String(item.platform),
        url: String(item.url),
      }));
  }

  const built: SocialLinkItem[] = [];
  if (fallbackProfile.githubUrl) {
    built.push({
      id: "soc-github",
      platform: "GitHub",
      url: fallbackProfile.githubUrl,
    });
  }
  if (fallbackProfile.linkedinUrl) {
    built.push({
      id: "soc-linkedin",
      platform: "LinkedIn",
      url: fallbackProfile.linkedinUrl,
    });
  }
  if (fallbackProfile.facebookUrl) {
    built.push({
      id: "soc-facebook",
      platform: "Facebook",
      url: fallbackProfile.facebookUrl,
    });
  }
  if (fallbackProfile.instagramUrl) {
    built.push({
      id: "soc-instagram",
      platform: "Instagram",
      url: fallbackProfile.instagramUrl,
    });
  }
  return built;
}

export async function getProfile(): Promise<ProfileData> {
  if (!hasDatabaseUrl()) return DEFAULT_PROFILE;
  try {
    const profile = await prisma.profile.findUnique({
      where: { id: "default" },
    });
    if (!profile) return DEFAULT_PROFILE;
    return {
      ...profile,
      socialLinks: normalizeSocialLinks(profile.socialLinks, profile),
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function getProjects(options?: {
  onlyFeatured?: boolean;
  includeHidden?: boolean;
}): Promise<ProjectData[]> {
  const onlyFeatured = options?.onlyFeatured ?? false;
  const includeHidden = options?.includeHidden ?? false;

  const filterFallback = () => {
    let list = [...DEFAULT_PROJECTS].sort((a, b) => a.sortOrder - b.sortOrder);
    if (!includeHidden) list = list.filter((p) => p.isVisible);
    if (onlyFeatured) list = list.filter((p) => p.featured);
    return list;
  };

  if (!hasDatabaseUrl()) return filterFallback();
  try {
    const projects = await prisma.project.findMany({
      where: {
        ...(includeHidden ? {} : { isVisible: true }),
        ...(onlyFeatured ? { featured: true } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    if (projects.length === 0 && !onlyFeatured && !includeHidden) {
      const totalCount = await prisma.project.count();
      if (totalCount === 0) return filterFallback();
    }
    return projects;
  } catch {
    return filterFallback();
  }
}

export async function getPublications(options?: {
  onlyFeatured?: boolean;
  includeHidden?: boolean;
}): Promise<PublicationData[]> {
  const onlyFeatured = options?.onlyFeatured ?? false;
  const includeHidden = options?.includeHidden ?? false;

  const filterFallback = () => {
    let list = [...DEFAULT_PUBLICATIONS].sort(
      (a, b) => a.sortOrder - b.sortOrder
    );
    if (!includeHidden) list = list.filter((p) => p.isVisible);
    if (onlyFeatured) list = list.filter((p) => p.featured);
    return list;
  };

  if (!hasDatabaseUrl()) return filterFallback();
  try {
    const pubs = await prisma.publication.findMany({
      where: {
        ...(includeHidden ? {} : { isVisible: true }),
        ...(onlyFeatured ? { featured: true } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    if (pubs.length === 0 && !onlyFeatured && !includeHidden) {
      const totalCount = await prisma.publication.count();
      if (totalCount === 0) return filterFallback();
    }
    return pubs;
  } catch {
    return filterFallback();
  }
}

export async function getExperiences(
  includeHidden = false
): Promise<ExperienceData[]> {
  if (!hasDatabaseUrl()) {
    return includeHidden
      ? DEFAULT_EXPERIENCES
      : DEFAULT_EXPERIENCES.filter((e) => e.isVisible);
  }
  try {
    const exps = await prisma.experience.findMany({
      where: includeHidden ? undefined : { isVisible: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    if (exps.length === 0 && !includeHidden) {
      const count = await prisma.experience.count();
      if (count === 0) return DEFAULT_EXPERIENCES;
    }
    return exps;
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}

export async function getEducations(
  includeHidden = false
): Promise<EducationData[]> {
  if (!hasDatabaseUrl()) {
    return includeHidden
      ? DEFAULT_EDUCATIONS
      : DEFAULT_EDUCATIONS.filter((e) => e.isVisible);
  }
  try {
    const edus = await prisma.education.findMany({
      where: includeHidden ? undefined : { isVisible: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    if (edus.length === 0 && !includeHidden) {
      const count = await prisma.education.count();
      if (count === 0) return DEFAULT_EDUCATIONS;
    }
    return edus;
  } catch {
    return DEFAULT_EDUCATIONS;
  }
}

export async function getSkillCategories(
  includeHidden = false
): Promise<SkillCategoryData[]> {
  if (!hasDatabaseUrl()) {
    return includeHidden
      ? DEFAULT_SKILL_CATEGORIES
      : DEFAULT_SKILL_CATEGORIES.filter((s) => s.isVisible);
  }
  try {
    const cats = await prisma.skillCategory.findMany({
      where: includeHidden ? undefined : { isVisible: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (cats.length === 0 && !includeHidden) {
      const count = await prisma.skillCategory.count();
      if (count === 0) return DEFAULT_SKILL_CATEGORIES;
    }
    return cats;
  } catch {
    return DEFAULT_SKILL_CATEGORIES;
  }
}

export async function getCertifications(
  includeHidden = false
): Promise<CertificationData[]> {
  if (!hasDatabaseUrl()) {
    return includeHidden
      ? DEFAULT_CERTIFICATIONS
      : DEFAULT_CERTIFICATIONS.filter((c) => c.isVisible);
  }
  try {
    const certs = await prisma.certification.findMany({
      where: includeHidden ? undefined : { isVisible: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    if (certs.length === 0 && !includeHidden) {
      const count = await prisma.certification.count();
      if (count === 0) return DEFAULT_CERTIFICATIONS;
    }
    return certs;
  } catch {
    return DEFAULT_CERTIFICATIONS;
  }
}

export async function getClubs(includeHidden = false): Promise<ClubData[]> {
  if (!hasDatabaseUrl()) {
    return includeHidden
      ? DEFAULT_CLUBS
      : DEFAULT_CLUBS.filter((c) => c.isVisible);
  }
  try {
    const clubs = await prisma.club.findMany({
      where: includeHidden ? undefined : { isVisible: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    if (clubs.length === 0 && !includeHidden) {
      const count = await prisma.club.count();
      if (count === 0) return DEFAULT_CLUBS;
    }
    return clubs;
  } catch {
    return DEFAULT_CLUBS;
  }
}

export async function getAwards(options?: {
  onlyFeatured?: boolean;
  includeHidden?: boolean;
}): Promise<AwardData[]> {
  const onlyFeatured = options?.onlyFeatured ?? false;
  const includeHidden = options?.includeHidden ?? false;
  if (!hasDatabaseUrl()) return DEFAULT_AWARDS;
  try {
    return await prisma.award.findMany({
      where: {
        ...(includeHidden ? {} : { isVisible: true }),
        ...(onlyFeatured ? { featured: true } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch {
    return DEFAULT_AWARDS;
  }
}

export async function getBlogPosts(options?: {
  onlyPublished?: boolean;
  onlyFeatured?: boolean;
}): Promise<BlogPostData[]> {
  const onlyPublished = options?.onlyPublished ?? true;
  const onlyFeatured = options?.onlyFeatured ?? false;
  if (!hasDatabaseUrl()) return DEFAULT_BLOG_POSTS;
  try {
    return await prisma.blogPost.findMany({
      where: {
        ...(onlyPublished ? { published: true } : {}),
        ...(onlyFeatured ? { featured: true } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch {
    return DEFAULT_BLOG_POSTS;
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostData | null> {
  if (!hasDatabaseUrl()) return null;
  try {
    return await prisma.blogPost.findUnique({
      where: { slug },
    });
  } catch {
    return null;
  }
}

export async function getContactMessages(): Promise<ContactMessageData[]> {
  if (!hasDatabaseUrl()) return [];
  try {
    return await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    return [];
  }
}

export async function getDashboardStats() {
  const [
    projects,
    publications,
    experiences,
    educations,
    awards,
    blogs,
    messages,
  ] = await Promise.all([
    getProjects({ includeHidden: true }),
    getPublications({ includeHidden: true }),
    getExperiences(true),
    getEducations(true),
    getAwards({ includeHidden: true }),
    getBlogPosts({ onlyPublished: false }),
    getContactMessages(),
  ]);

  return {
    totalProjects: projects.length,
    featuredProjects: projects.filter((p) => p.featured).length,
    totalPublications: publications.length,
    featuredPublications: publications.filter((p) => p.featured).length,
    totalExperiences: experiences.length,
    totalEducations: educations.length,
    totalAwards: awards.length,
    totalBlogs: blogs.length,
    publishedBlogs: blogs.filter((b) => b.published).length,
    totalMessages: messages.length,
    unreadMessages: messages.filter((m) => !m.isRead).length,
    dbConfigured: hasDatabaseUrl(),
  };
}
