import { CandidatesScreen } from "@/features/candidates/components/candidates-screen";
import { getCandidatesPageData } from "@/features/candidates/server/get-candidates-page-data";

export default async function CandidatesPage() {
  const data = await getCandidatesPageData();

  return <CandidatesScreen {...data} />;
}
