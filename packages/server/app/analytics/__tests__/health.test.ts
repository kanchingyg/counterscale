import { describe, expect, test } from "vitest";
import { getSiteHealth } from "../health";

describe("getSiteHealth", () => {
    test("reports bindings and flags without requiring secrets", () => {
        const now = new Date("2024-06-15T12:00:00.000Z");
        const health = getSiteHealth(
            {
                WEB_COUNTER_AE: {},
                DAILY_ROLLUPS: {},
                CF_STORAGE_ENABLED: "true",
                CF_AUTH_ENABLED: "true",
            },
            now,
        );

        expect(health).toEqual({
            ok: true,
            service: "counterscale",
            analyticsEngine: true,
            dailyRollups: true,
            storageEnabled: true,
            authEnabled: true,
            checkedAt: "2024-06-15T12:00:00.000Z",
        });
    });

    test("treats missing bindings and storage disabled as false", () => {
        const health = getSiteHealth({
            CF_STORAGE_ENABLED: "false",
            CF_AUTH_ENABLED: "false",
        });

        expect(health.ok).toBe(true);
        expect(health.analyticsEngine).toBe(false);
        expect(health.dailyRollups).toBe(false);
        expect(health.storageEnabled).toBe(false);
        expect(health.authEnabled).toBe(false);
        expect(health.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    });
});
