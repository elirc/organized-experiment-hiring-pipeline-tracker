import { getDashboardPageData } from "@/features/dashboard/server/get-dashboard-page-data";
import { DashboardHome } from "@/features/dashboard/components/dashboard-home";

export default async function HomePage() {
  const data = await getDashboardPageData();

  return <DashboardHome {...data} />;
}
