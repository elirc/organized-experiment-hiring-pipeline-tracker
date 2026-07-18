import { JobsScreen } from "@/features/jobs/components/jobs-screen";
import { getJobsPageData } from "@/features/jobs/server/get-jobs-page-data";

export default async function JobsPage() {
  const data = await getJobsPageData();

  return <JobsScreen {...data} />;
}
