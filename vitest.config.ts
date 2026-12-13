import { defineConfig } from "vitest/config";

/**
 * Root Vitest projects so flaregate `check`/`ship` can `vitest list` from the monorepo root.
 * Package-local configs stay authoritative for path aliases and coverage.
 */
export default defineConfig({
    test: {
        projects: [
            "packages/server",
            "packages/cli",
            "packages/tracker",
        ],
    },
});
