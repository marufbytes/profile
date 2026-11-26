import { getExperiences } from "@/lib/data";
import { ExperienceManagerClient } from "@/components/admin/ExperienceManagerClient";

export default async function AdminExperiencePage() {
  const experiences = await getExperiences(true);
  return <ExperienceManagerClient initialExperiences={experiences} />;
}
