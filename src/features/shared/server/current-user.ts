import { cache } from "react";

import { getHiringDataset } from "@/features/shared/server/hiring-repository";

const CURRENT_USER_ID = "user_jordan";

export const getCurrentUser = cache(async () => {
  const dataset = await getHiringDataset();
  const currentUser = dataset.users.find((user) => user.id === CURRENT_USER_ID);

  if (!currentUser) {
    throw new Error("Current user was not found in the hiring dataset.");
  }

  return currentUser;
});
