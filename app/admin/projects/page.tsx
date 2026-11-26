import { getProjects } from "@/lib/data";
import { ProjectsManagerClient } from "@/components/admin/ProjectsManagerClient";

export default async function AdminProjectsPage() {
  const projects = await getProjects({ includeHidden: true });
  return <ProjectsManagerClient initialProjects={projects} />;
}
