import { InterviewsScreen } from "@/features/interviews/components/interviews-screen";
import { getInterviewsPageData } from "@/features/interviews/server/get-interviews-page-data";

export default async function InterviewsPage() {
  const data = await getInterviewsPageData();

  return <InterviewsScreen {...data} />;
}
