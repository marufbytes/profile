import {
  getCertifications,
  getClubs,
  getSkillCategories,
} from "@/lib/data";
import { SkillsCertsClubsClient } from "@/components/admin/SkillsCertsClubsClient";

export default async function AdminSkillsPage() {
  const [skillCategories, certifications, clubs] = await Promise.all([
    getSkillCategories(true),
    getCertifications(true),
    getClubs(true),
  ]);

  return (
    <SkillsCertsClubsClient
      skillCategories={skillCategories}
      certifications={certifications}
      clubs={clubs}
    />
  );
}
