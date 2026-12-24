/**
 * Retired 2026-12-24 (v1.68.0 database tidy-up).
 *
 * This file used to hold 78 hand-curated draft profiles. Audit showed none
 * of them reached the catalogue: 52 names matched regional source rows
 * (which win), duplicates collapsed by name, and the last 3 variants were
 * merged away by cultivar dedup. Editing them changed nothing on the site,
 * so the drafts were deleted. New brands go in `src/data/rice/sources/*.ts`
 * plus a registry row in `src/data/rice/registry.ts`.
 */
import type { RiceProfileV2 } from "@/types/rice";

export const curatedRiceProfiles: RiceProfileV2[] = [];
