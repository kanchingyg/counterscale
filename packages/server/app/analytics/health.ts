/**
 * Lightweight site-health snapshot for ops / uptime checks.
 * Reports binding presence and feature flags only — never secrets or tokens.
 */

export type SiteHealthEnv = {
    WEB_COUNTER_AE?: unknown;
    DAILY_ROLLUPS?: unknown;
    CF_STORAGE_ENABLED?: string;
    CF_AUTH_ENABLED?: string;
};

export type SiteHealth = {
    ok: true;
    service: "counterscale";
    analyticsEngine: boolean;
    dailyRollups: boolean;
    storageEnabled: boolean;
    authEnabled: boolean;
    checkedAt: string;
};

export function getSiteHealth(
    env: SiteHealthEnv,
    now: Date = new Date(),
): SiteHealth {
    return {
        ok: true,
        service: "counterscale",
        analyticsEngine: env.WEB_COUNTER_AE != null,
        dailyRollups: env.DAILY_ROLLUPS != null,
        storageEnabled: env.CF_STORAGE_ENABLED !== "false",
        authEnabled: env.CF_AUTH_ENABLED === "true",
        checkedAt: now.toISOString(),
    };
}
