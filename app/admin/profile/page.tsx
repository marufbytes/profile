import { getProfile } from "@/lib/data";
import { ProfileFormClient } from "@/components/admin/ProfileFormClient";

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div className="space-y-5">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-blue-600 font-medium">
          Site Identity
        </p>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Profile &amp; Site Settings
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Update hero bio, research summary, contact details, CV PDF path, and
          social links.
        </p>
      </div>

      <ProfileFormClient profile={profile} />
    </div>
  );
}
