import { getEducations } from "@/lib/data";
import { EducationManagerClient } from "@/components/admin/EducationManagerClient";

export default async function AdminEducationPage() {
  const educations = await getEducations(true);
  return <EducationManagerClient initialEducations={educations} />;
}
