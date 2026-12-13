/**
 * Root ESLint entry for flaregate `check` (runs from repo root).
 * Package-local configs remain the source of truth for `pnpm lint` / turbo.
 */
import serverConfig from "./packages/server/eslint.config.mjs";

export default [
    {
        ignores: [
            "packages/cli/**",
            "packages/tracker/**",
            "packages/eslint-config/**",
            "node_modules/**",
            ".cache/**",
        ],
    },
    ...serverConfig,
];
