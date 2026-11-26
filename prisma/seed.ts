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

export async function runIdempotentSeed(client: PrismaClient = prisma) {
  // 1. Upsert Profile
  const { id: _profileId, socialLinks, ...profileRest } = DEFAULT_PROFILE;
  await client.profile.upsert({
    where: { id: "default" },
    update: {
      ...profileRest,
      socialLinks: socialLinks as unknown as object,
    },
    create: {
      id: "default",
      ...profileRest,
      socialLinks: socialLinks as unknown as object,
    },
  });

  // 2. Upsert Projects by unique slug (no duplicates)
  for (const proj of DEFAULT_PROJECTS) {
    const { id: _id, ...data } = proj;
    await client.project.upsert({
      where: { slug: data.slug },
      update: data,
      create: data,
    });
  }

  // 3. Upsert Publications by title
  for (const pub of DEFAULT_PUBLICATIONS) {
    const { id: _id, ...data } = pub;
    const existing = await client.publication.findFirst({
      where: { title: data.title },
    });
    if (existing) {
      await client.publication.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await client.publication.create({ data });
    }
  }

  // 4. Upsert Experiences by role + organization
  for (const exp of DEFAULT_EXPERIENCES) {
    const { id: _id, ...data } = exp;
    const existing = await client.experience.findFirst({
      where: {
        role: data.role,
        organization: data.organization,
      },
    });
    if (existing) {
      await client.experience.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await client.experience.create({ data });
    }
  }

  // 5. Upsert Education by degree + institution
  for (const edu of DEFAULT_EDUCATIONS) {
    const { id: _id, ...data } = edu;
    const existing = await client.education.findFirst({
      where: {
        degree: data.degree,
        institution: data.institution,
      },
    });
    if (existing) {
      await client.education.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await client.education.create({ data });
    }
  }

  // 6. Upsert Skill Categories by name
  for (const cat of DEFAULT_SKILL_CATEGORIES) {
    const { id: _id, ...data } = cat;
    const existing = await client.skillCategory.findFirst({
      where: { name: data.name },
    });
    if (existing) {
      await client.skillCategory.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await client.skillCategory.create({ data });
    }
  }

  // 7. Upsert Certifications by title + issuer
  for (const cert of DEFAULT_CERTIFICATIONS) {
    const { id: _id, ...data } = cert;
    const existing = await client.certification.findFirst({
      where: {
        title: data.title,
        issuer: data.issuer,
      },
    });
    if (existing) {
      await client.certification.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await client.certification.create({ data });
    }
  }

  // 8. Upsert Clubs by organization (and migrate legacy "AIUB Performing Arts Club" name cleanly)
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

  for (const club of DEFAULT_CLUBS) {
    const { id: _id, ...data } = club;
    const existing = await client.club.findFirst({
      where: { organization: data.organization },
    });
    if (existing) {
      await client.club.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await client.club.create({ data });
    }
  }
}

async function main() {
  console.log("Running idempotent seed for Maruf Ahammed portfolio...");
  await runIdempotentSeed(prisma);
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
