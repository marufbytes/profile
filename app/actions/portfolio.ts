"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  clearAdminSessionCookie,
  getAdminSession,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/auth";
import { runIdempotentSeed } from "@/prisma/seed";
import type { SocialLinkItem } from "@/lib/fallback-data";

export interface ActionResult {
  success: boolean;
  message: string;
}

function revalidateAllPortfolioRoutes() {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/projects");
  revalidatePath("/publications");
  revalidatePath("/blogs");
  revalidatePath("/contact");
  revalidatePath("/admin");
  revalidatePath("/admin/profile");
  revalidatePath("/admin/projects");
  revalidatePath("/admin/publications");
  revalidatePath("/admin/experience");
  revalidatePath("/admin/education");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/awards");
  revalidatePath("/admin/blogs");
  revalidatePath("/admin/messages");
}

async function requireAdminAuth() {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized: Admin session required.");
  }
  return session;
}

function parseList(raw: string): string[] {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseBool(formData: FormData, key: string, defaultVal = false): boolean {
  const val = formData.get(key);
  if (val === null) return defaultVal;
  return val === "on" || val === "true" || val === "1";
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// ---------------------------------------------------------------------------
// 1. Authentication Actions
// ---------------------------------------------------------------------------
export async function loginAdminAction(
  formData: FormData
): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      success: false,
      message: "Please enter both email and password.",
    };
  }

  const isValid = await verifyAdminCredentials(email, password);
  if (!isValid) {
    return {
      success: false,
      message: "Invalid admin email or password.",
    };
  }

  await setAdminSessionCookie(email);
  revalidatePath("/admin");
  return {
    success: true,
    message: "Authenticated successfully.",
  };
}

export async function logoutAdminAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// 2. Public Contact Form Action
// ---------------------------------------------------------------------------
export async function submitContactMessageAction(
  formData: FormData
): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !subject || !message) {
    return {
      success: false,
      message: "All fields are required.",
    };
  }

  let savedToDb = false;
  try {
    await prisma.contactMessage.create({
      data: { name, email, subject, message },
    });
    savedToDb = true;
    revalidatePath("/admin");
    revalidatePath("/admin/messages");
  } catch (err) {
    console.warn("Database unavailable for contact message save:", err);
  }

  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/xkoeeykd";
  let sentToFormspree = false;
  try {
    const res = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });
    sentToFormspree = res.ok;
  } catch (err) {
    console.warn("Formspree forwarding skipped or failed:", err);
  }

  if (!savedToDb && !sentToFormspree) {
    return {
      success: false,
      message:
        "Could not deliver message right now. Please email marufahammed496@gmail.com directly.",
    };
  }

  return {
    success: true,
    message:
      "Thank you! Your message has been received and Maruf will respond shortly.",
  };
}

// ---------------------------------------------------------------------------
// 3. Profile & Site Settings Actions
// ---------------------------------------------------------------------------
export async function updateProfileAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    let socialLinks: SocialLinkItem[] = [];
    const socialLinksJson = String(formData.get("socialLinksJson") ?? "").trim();
    if (socialLinksJson) {
      try {
        const parsed = JSON.parse(socialLinksJson);
        if (Array.isArray(parsed)) {
          socialLinks = parsed
            .filter((s) => s && s.platform && s.url)
            .map((s, idx) => ({
              id: String(s.id || `soc-${idx}`),
              platform: String(s.platform).trim(),
              url: String(s.url).trim(),
            }));
        }
      } catch {
        // Ignore malformed JSON
      }
    }

    const findSocial = (name: string) =>
      socialLinks.find((s) => s.platform.toLowerCase() === name.toLowerCase())
        ?.url ?? "";

    const githubUrl =
      String(formData.get("githubUrl") ?? "").trim() || findSocial("github");
    const linkedinUrl =
      String(formData.get("linkedinUrl") ?? "").trim() || findSocial("linkedin");
    const facebookUrl =
      String(formData.get("facebookUrl") ?? "").trim() || findSocial("facebook");
    const instagramUrl =
      String(formData.get("instagramUrl") ?? "").trim() ||
      findSocial("instagram");

    const data = {
      name: String(formData.get("name") ?? "").trim(),
      headline: String(formData.get("headline") ?? "").trim(),
      subtitle: String(formData.get("subtitle") ?? "").trim(),
      bio: String(formData.get("bio") ?? "").trim(),
      aboutBio: String(formData.get("aboutBio") ?? "").trim(),
      researchFocus: String(formData.get("researchFocus") ?? "").trim(),
      availabilityText: String(formData.get("availabilityText") ?? "").trim(),
      location: String(formData.get("location") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
      cvUrl: String(formData.get("cvUrl") ?? "").trim(),
      profileImageUrl: String(formData.get("profileImageUrl") ?? "").trim(),
      logoUrl: String(formData.get("logoUrl") ?? "").trim(),
      githubUrl,
      linkedinUrl,
      facebookUrl,
      instagramUrl,
      socialLinks: socialLinks as unknown as object,
      languages: parseList(String(formData.get("languages") ?? "")),
      seoTitle: String(formData.get("seoTitle") ?? "").trim() || null,
      seoDescription:
        String(formData.get("seoDescription") ?? "").trim() || null,
      showAwards: parseBool(formData, "showAwards", false),
      showBlogs: parseBool(formData, "showBlogs", false),
      showCertifications: parseBool(formData, "showCertifications", false),
      showClubs: parseBool(formData, "showClubs", false),
      showStats: parseBool(formData, "showStats", false),
    };

    await prisma.profile.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data },
    });

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: "Saved! Profile & site settings updated.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update profile.",
    };
  }
}

// ---------------------------------------------------------------------------
// 4. Projects CRUD Actions
// ---------------------------------------------------------------------------
export async function saveProjectAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const rawSlug = String(formData.get("slug") ?? "").trim();
    const slug = rawSlug || slugify(title);
    const category = String(formData.get("category") ?? "Full-Stack").trim();
    const status = String(formData.get("status") ?? "Completed").trim();
    const description = String(formData.get("description") ?? "").trim();
    const techStack = parseList(String(formData.get("techStack") ?? ""));
    const thumbnailUrl =
      String(formData.get("thumbnailUrl") ?? "").trim() || null;
    const liveUrl = String(formData.get("liveUrl") ?? "").trim() || null;
    const githubUrl = String(formData.get("githubUrl") ?? "").trim() || null;
    const featured = parseBool(formData, "featured", false);
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!title || !description) {
      return {
        success: false,
        message: "Title and description are required.",
      };
    }

    const payload = {
      title,
      slug,
      category,
      status,
      description,
      techStack,
      thumbnailUrl,
      liveUrl,
      githubUrl,
      featured,
      isVisible,
      sortOrder,
    };

    if (id && !id.startsWith("proj-")) {
      await prisma.project.update({ where: { id }, data: payload });
    } else {
      await prisma.project.upsert({
        where: { slug },
        update: payload,
        create: payload,
      });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id ? "Updated! Project saved." : "Saved! New project created.",
    };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to save project.",
    };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.project.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Project removed." };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to delete project.",
    };
  }
}

export async function toggleProjectFlagsAction(
  id: string,
  updates: { featured?: boolean; isVisible?: boolean; sortOrder?: number }
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.project.update({ where: { id }, data: updates });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Updated! Project settings saved." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update project.",
    };
  }
}

// ---------------------------------------------------------------------------
// 5. Publications CRUD Actions
// ---------------------------------------------------------------------------
export async function savePublicationAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const conference = String(formData.get("conference") ?? "").trim();
    const venue = String(formData.get("venue") ?? "").trim();
    const date = String(formData.get("date") ?? "").trim();
    const status = String(formData.get("status") ?? "Accepted").trim();
    const type = String(formData.get("type") ?? "Full Paper").trim();
    const summary = String(formData.get("summary") ?? "").trim() || null;
    const pdfUrl = String(formData.get("pdfUrl") ?? "").trim() || null;
    const doiUrl = String(formData.get("doiUrl") ?? "").trim() || null;
    const featured = parseBool(formData, "featured", false);
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!title || !conference || !venue || !date) {
      return {
        success: false,
        message: "Title, conference, venue, and date are required.",
      };
    }

    const payload = {
      title,
      conference,
      venue,
      date,
      status,
      type,
      summary,
      pdfUrl,
      doiUrl,
      featured,
      isVisible,
      sortOrder,
    };

    if (id && !id.startsWith("pub-")) {
      await prisma.publication.update({ where: { id }, data: payload });
    } else {
      await prisma.publication.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id ? "Updated! Publication saved." : "Saved! Publication added.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to save publication.",
    };
  }
}

export async function deletePublicationAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.publication.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Publication removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to delete publication.",
    };
  }
}

export async function togglePublicationFlagsAction(
  id: string,
  updates: { featured?: boolean; isVisible?: boolean; sortOrder?: number }
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.publication.update({ where: { id }, data: updates });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Updated! Publication status saved." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update publication.",
    };
  }
}

// ---------------------------------------------------------------------------
// 6. Experience CRUD Actions
// ---------------------------------------------------------------------------
export async function saveExperienceAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim();
    const organization = String(formData.get("organization") ?? "").trim();
    const dateRange = String(formData.get("dateRange") ?? "").trim();
    const location = String(formData.get("location") ?? "Remote").trim();
    const description = String(formData.get("description") ?? "").trim();
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!role || !organization || !dateRange) {
      return {
        success: false,
        message: "Role, organization, and date range are required.",
      };
    }

    const payload = {
      role,
      organization,
      dateRange,
      location,
      description,
      isVisible,
      sortOrder,
    };

    if (id && !id.startsWith("exp-")) {
      await prisma.experience.update({ where: { id }, data: payload });
    } else {
      await prisma.experience.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id ? "Updated! Experience saved." : "Saved! Experience added.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to save experience.",
    };
  }
}

export async function toggleExperienceVisibilityAction(
  id: string,
  isVisible: boolean
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.experience.update({ where: { id }, data: { isVisible } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Updated! Experience visibility changed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update visibility.",
    };
  }
}

export async function deleteExperienceAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.experience.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Experience removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to delete experience.",
    };
  }
}

// ---------------------------------------------------------------------------
// 7. Education CRUD Actions
// ---------------------------------------------------------------------------
export async function saveEducationAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const degree = String(formData.get("degree") ?? "").trim();
    const institution = String(formData.get("institution") ?? "").trim();
    const dateRange = String(formData.get("dateRange") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();
    const statusOrGpa = String(formData.get("statusOrGpa") ?? "").trim();
    const link = String(formData.get("link") ?? "").trim() || null;
    const logoUrl = String(formData.get("logoUrl") ?? "").trim() || null;
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!degree || !institution || !dateRange) {
      return {
        success: false,
        message: "Degree, institution, and date range are required.",
      };
    }

    const payload = {
      degree,
      institution,
      dateRange,
      location,
      statusOrGpa,
      link,
      logoUrl,
      isVisible,
      sortOrder,
    };

    if (id && !id.startsWith("edu-")) {
      await prisma.education.update({ where: { id }, data: payload });
    } else {
      await prisma.education.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id ? "Updated! Education saved." : "Saved! Education added.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to save education entry.",
    };
  }
}

export async function toggleEducationVisibilityAction(
  id: string,
  isVisible: boolean
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.education.update({ where: { id }, data: { isVisible } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Updated! Education visibility changed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update visibility.",
    };
  }
}

export async function deleteEducationAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.education.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Education entry removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error
          ? err.message
          : "Failed to delete education entry.",
    };
  }
}

// ---------------------------------------------------------------------------
// 8. Skills, Certifications & Clubs CRUD Actions
// ---------------------------------------------------------------------------
export async function saveSkillCategoryAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const name = String(formData.get("name") ?? "").trim();
    const skills = parseList(String(formData.get("skills") ?? ""));
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!name || skills.length === 0) {
      return {
        success: false,
        message: "Category name and at least one skill are required.",
      };
    }

    const payload = { name, skills, isVisible, sortOrder };

    if (id && !id.startsWith("skill-")) {
      await prisma.skillCategory.update({ where: { id }, data: payload });
    } else {
      await prisma.skillCategory.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id ? "Updated! Skill group saved." : "Saved! Skill group added.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to save skill category.",
    };
  }
}

export async function deleteSkillCategoryAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.skillCategory.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Skill group removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error
          ? err.message
          : "Failed to delete skill category.",
    };
  }
}

export async function saveCertificationAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const issuer = String(formData.get("issuer") ?? "").trim();
    const instructor = String(formData.get("instructor") ?? "").trim() || null;
    const date = String(formData.get("date") ?? "").trim() || null;
    const url = String(formData.get("url") ?? "").trim() || null;
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!title || !issuer) {
      return {
        success: false,
        message: "Certification title and issuer are required.",
      };
    }

    const payload = {
      title,
      issuer,
      instructor,
      date,
      url,
      isVisible,
      sortOrder,
    };

    if (id && !id.startsWith("cert-")) {
      await prisma.certification.update({ where: { id }, data: payload });
    } else {
      await prisma.certification.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id
        ? "Updated! Certification saved."
        : "Saved! Certification added.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to save certification.",
    };
  }
}

export async function deleteCertificationAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.certification.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Certification removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to delete certification.",
    };
  }
}

export async function saveClubAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const organization = String(formData.get("organization") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim();
    const dateRange = String(formData.get("dateRange") ?? "").trim() || null;
    const description = String(formData.get("description") ?? "").trim() || null;
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!organization || !role) {
      return {
        success: false,
        message: "Club/organization name and role are required.",
      };
    }

    const payload = {
      organization,
      role,
      dateRange,
      description,
      isVisible,
      sortOrder,
    };

    if (id && !id.startsWith("club-")) {
      await prisma.club.update({ where: { id }, data: payload });
    } else {
      await prisma.club.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id
        ? "Updated! Club membership saved."
        : "Saved! Club membership added.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to save club membership.",
    };
  }
}

export async function deleteClubAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.club.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Club membership removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error
          ? err.message
          : "Failed to delete club membership.",
    };
  }
}

// ---------------------------------------------------------------------------
// 9. Awards & Achievements CRUD Actions (New Future-Ready Module)
// ---------------------------------------------------------------------------
export async function saveAwardAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const issuer = String(formData.get("issuer") ?? "").trim();
    const date = String(formData.get("date") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim() || null;
    const certificateUrl =
      String(formData.get("certificateUrl") ?? "").trim() || null;
    const featured = parseBool(formData, "featured", false);
    const isVisible = parseBool(formData, "isVisible", false);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!title || !issuer || !date) {
      return {
        success: false,
        message: "Award title, issuer, and date are required.",
      };
    }

    const payload = {
      title,
      issuer,
      date,
      description,
      certificateUrl,
      featured,
      isVisible,
      sortOrder,
    };

    if (id) {
      await prisma.award.update({ where: { id }, data: payload });
    } else {
      await prisma.award.create({ data: payload });
    }

    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message: id ? "Updated! Award saved." : "Saved! Award added.",
    };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to save award.",
    };
  }
}

export async function toggleAwardFlagsAction(
  id: string,
  updates: { featured?: boolean; isVisible?: boolean }
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.award.update({ where: { id }, data: updates });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Updated! Award settings saved." };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to update award.",
    };
  }
}

export async function deleteAwardAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.award.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Award removed." };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to delete award.",
    };
  }
}

// ---------------------------------------------------------------------------
// 10. Blogs / Technical Notes CRUD Actions (New Future-Ready Module)
// ---------------------------------------------------------------------------
export async function saveBlogPostAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    await requireAdminAuth();

    const id = String(formData.get("id") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const rawSlug = String(formData.get("slug") ?? "").trim();
    const slug = rawSlug || slugify(title);
    const category = String(formData.get("category") ?? "Engineering").trim();
    const excerpt = String(formData.get("excerpt") ?? "").trim();
    const content = String(formData.get("content") ?? "").trim();
    const coverImageUrl =
      String(formData.get("coverImageUrl") ?? "").trim() || null;
    const published = parseBool(formData, "published", false);
    const featured = parseBool(formData, "featured", false);
    const publishedAt =
      String(formData.get("publishedAt") ?? "").trim() ||
      new Date().toISOString().slice(0, 10);
    const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;

    if (!title || !excerpt || !content) {
      return {
        success: false,
        message: "Title, excerpt, and article content are required.",
      };
    }

    const payload = {
      title,
      slug,
      category,
      excerpt,
      content,
      coverImageUrl,
      published,
      featured,
      publishedAt,
      sortOrder,
    };

    if (id) {
      await prisma.blogPost.update({ where: { id }, data: payload });
    } else {
      await prisma.blogPost.upsert({
        where: { slug },
        update: payload,
        create: payload,
      });
    }

    revalidateAllPortfolioRoutes();
    revalidatePath(`/blogs/${slug}`);
    return {
      success: true,
      message: id ? "Updated! Article saved." : "Saved! Article created.",
    };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to save blog post.",
    };
  }
}

export async function toggleBlogFlagsAction(
  id: string,
  updates: { published?: boolean; featured?: boolean }
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    const post = await prisma.blogPost.update({ where: { id }, data: updates });
    revalidateAllPortfolioRoutes();
    revalidatePath(`/blogs/${post.slug}`);
    return {
      success: true,
      message: "Updated! Article publish status saved.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update blog post.",
    };
  }
}

export async function deleteBlogPostAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.blogPost.delete({ where: { id } });
    revalidateAllPortfolioRoutes();
    return { success: true, message: "Deleted! Article removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to delete blog post.",
    };
  }
}

// ---------------------------------------------------------------------------
// 11. Contact Messages Actions
// ---------------------------------------------------------------------------
export async function markMessageReadAction(
  id: string,
  isRead: boolean
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.contactMessage.update({
      where: { id },
      data: { isRead },
    });
    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    return {
      success: true,
      message: isRead
        ? "Updated! Message marked as read."
        : "Updated! Message marked as unread.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to update message status.",
    };
  }
}

export async function deleteContactMessageAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    await prisma.contactMessage.delete({ where: { id } });
    revalidatePath("/admin");
    revalidatePath("/admin/messages");
    return { success: true, message: "Deleted! Message removed." };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : "Failed to delete message.",
    };
  }
}

// ---------------------------------------------------------------------------
// 12. Safe Idempotent Database Seed / Sync Action
// ---------------------------------------------------------------------------
export async function seedInitialPortfolioDataAction(): Promise<ActionResult> {
  try {
    await requireAdminAuth();
    // Non-destructive: only creates missing records, never overwrites edits.
    await runIdempotentSeed(prisma, { overwrite: false });
    revalidateAllPortfolioRoutes();
    return {
      success: true,
      message:
        "Done! Missing seed records were added. Existing records were left untouched.",
    };
  } catch (err) {
    return {
      success: false,
      message:
        err instanceof Error
          ? err.message
          : "Failed to sync database. Verify DATABASE_URL.",
    };
  }
}
