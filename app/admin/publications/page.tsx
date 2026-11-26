import { getPublications } from "@/lib/data";
import { PublicationsManagerClient } from "@/components/admin/PublicationsManagerClient";

export default async function AdminPublicationsPage() {
  const publications = await getPublications({ includeHidden: true });
  return <PublicationsManagerClient initialPublications={publications} />;
}
