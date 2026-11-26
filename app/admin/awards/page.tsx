import { getAwards } from "@/lib/data";
import { AwardsManagerClient } from "@/components/admin/AwardsManagerClient";

export default async function AdminAwardsPage() {
  const awards = await getAwards({ includeHidden: true });
  return <AwardsManagerClient initialAwards={awards} />;
}
