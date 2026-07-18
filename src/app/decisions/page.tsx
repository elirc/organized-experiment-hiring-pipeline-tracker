import { DecisionsScreen } from "@/features/decisions/components/decisions-screen";
import { getDecisionsPageData } from "@/features/decisions/server/get-decisions-page-data";

export default async function DecisionsPage() {
  const data = await getDecisionsPageData();

  return <DecisionsScreen {...data} />;
}
