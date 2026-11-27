import { PrismaClient } from "@prisma/client";
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_CLUBS,
  DEFAULT_EDUCATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_PUBLICATIONS,
  DEFAULT_SKILL_CATEGORIES,
} from "../lib/fallback-data";

const prisma = new PrismaClient();

export interface SeedOptions {
  /**
   * false (default): non-destructive. Only inserts records that do not exist yet
   *   and never touches fields edited in the Admin Panel.
   * true: overwrites existing seeded records and prunes obsolete publications
   *   (used only by the explicit CLI seed).
   */
  overwrite?: boolean;
}

export async function runIdempotentSeed(
  client: PrismaClient = prisma,
  options: SeedOptions = {}
) {
  const overwrite = options.overwrite ?? false;

  /** Create when missing; update only in overwrite mode. */
  async function sync<T extends { id: string }>(
    find: () => Promise<T | null>,
    create: () => Promise<unknown>,
    update: (existing: T) => Promise<unknown>
  ) {
    const existing = await find();
    if (!existing) {
      await create();
    } else if (overwrite) {
      await update(existing);
    }
  }

  // 1. Profile
  const { id: _profileId, socialLinks, ...profileRest } = DEFAULT_PROFILE;
  const profileData = {
    ...profileRest,
    socialLinks: socialLinks as unknown as object,
  };
  await sync(
    () => client.profile.findUnique({ where: { id: "default" } }),
    () => client.profile.create({ data: { id: "default", ...profileData } }),
    () =>
      client.profile.update({ where: { id: "default" }, data: profileData })
  );

  // 2. Projects (unique slug)
  for (const proj of DEFAULT_PROJECTS) {
    const { id: _id, ...data } = proj;
    await sync(
      () => client.project.findUnique({ where: { slug: data.slug } }),
      () => client.project.create({ data }),
      (e) => client.project.update({ where: { id: e.id }, data })
    );
  }

  // 3. Publications (by title)
  for (const pub of DEFAULT_PUBLICATIONS) {
    const { id: _id, ...data } = pub;
    await sync(
      () => client.publication.findFirst({ where: { title: data.title } }),
      () => client.publication.create({ data }),
      (e) => client.publication.update({ where: { id: e.id }, data })
    );
  }
  if (overwrite) {
    await client.publication.deleteMany({
      where: { title: { notIn: DEFAULT_PUBLICATIONS.map((p) => p.title) } },
    });
  }

  // 4. Experiences (role + organization)
  for (const exp of DEFAULT_EXPERIENCES) {
    const { id: _id, ...data } = exp;
    await sync(
      () =>
        client.experience.findFirst({
          where: { role: data.role, organization: data.organization },
        }),
      () => client.experience.create({ data }),
      (e) => client.experience.update({ where: { id: e.id }, data })
    );
  }

  // 5. Education (degree + institution)
  const existingSsc = await client.education.findFirst({
    where: { institution: "Maniknagar Model High School" },
    orderBy: { sortOrder: "asc" },
  });
  for (const edu of DEFAULT_EDUCATIONS) {
    const { id: _id, ...rawData } = edu;
    const data =
      rawData.degree === "Junior School Certificate (JSC)" && existingSsc
        ? {
            ...rawData,
            location: existingSsc.location || rawData.location,
            logoUrl: existingSsc.logoUrl ?? rawData.logoUrl,
          }
        : rawData;
    await sync(
      () =>
        client.education.findFirst({
          where: { degree: data.degree, institution: data.institution },
        }),
      () => client.education.create({ data }),
      (e) => client.education.update({ where: { id: e.id }, data })
    );
  }

  // 6. Skill categories (name)
  for (const cat of DEFAULT_SKILL_CATEGORIES) {
    const { id: _id, ...data } = cat;
    await sync(
      () => client.skillCategory.findFirst({ where: { name: data.name } }),
      () => client.skillCategory.create({ data }),
      (e) => client.skillCategory.update({ where: { id: e.id }, data })
    );
  }

  // 7. Certifications (title + issuer)
  for (const cert of DEFAULT_CERTIFICATIONS) {
    const { id: _id, ...data } = cert;
    await sync(
      () =>
        client.certification.findFirst({
          where: { title: data.title, issuer: data.issuer },
        }),
      () => client.certification.create({ data }),
      (e) => client.certification.update({ where: { id: e.id }, data })
    );
  }

  // 8. Clubs (organization)
  if (overwrite) {
    // Migrate legacy APAC name cleanly (overwrite mode only)
    const legacyApac = await client.club.findFirst({
      where: { organization: "AIUB Performing Arts Club" },
    });
    const updatedApac = await client.club.findFirst({
      where: { organization: "AIUB Performing Arts Club (APAC)" },
    });
    if (legacyApac && !updatedApac) {
      await client.club.update({
        where: { id: legacyApac.id },
        data: { organization: "AIUB Performing Arts Club (APAC)" },
      });
    } else if (legacyApac && updatedApac) {
      await client.club.delete({ where: { id: legacyApac.id } });
    }
  }

  for (const club of DEFAULT_CLUBS) {
    const { id: _id, ...data } = club;
    await sync(
      () => client.club.findFirst({ where: { organization: data.organization } }),
      () => client.club.create({ data }),
      (e) => client.club.update({ where: { id: e.id }, data })
    );
  }
}

async function main() {
  console.log("Running seed for Maruf Ahammed portfolio (overwrite mode)...");
  await runIdempotentSeed(prisma, { overwrite: true });
  console.log("Seed completed cleanly with zero duplicate records!");
}

// Execute only when invoked directly via CLI
const isDirectRun =
  typeof process !== "undefined" &&
  process.argv[1] &&
  process.argv[1].replace(/\\/g, "/").endsWith("prisma/seed.ts");

if (isDirectRun) {
  main()
    .catch((e) => {
      console.error("Error seeding database:", e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
