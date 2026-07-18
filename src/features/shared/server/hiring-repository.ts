import { cache } from "react";

import { hiringDataset } from "@/features/shared/data/hiring-dataset";

export const getHiringDataset = cache(async () => hiringDataset);
