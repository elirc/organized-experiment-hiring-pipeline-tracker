import { NextResponse } from "next/server";

import { getCurrentUser } from "@/features/shared/server/current-user";
import { getWorkspaceSnapshot } from "@/features/shared/server/hiring-service";

export async function GET() {
  const [currentUser, snapshot] = await Promise.all([
    getCurrentUser(),
    getWorkspaceSnapshot(),
  ]);

  return NextResponse.json({
    currentUser: {
      id: currentUser.id,
      name: currentUser.name,
      role: currentUser.role,
    },
    jobs: snapshot.jobs.length,
    applications: snapshot.applicationRecords.length,
    upcomingInterviews: snapshot.applicationRecords
      .flatMap((record) => record.interviews)
      .filter((interview) => interview.status === "scheduled").length,
  });
}
