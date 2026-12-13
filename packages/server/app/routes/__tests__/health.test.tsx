import { describe, expect, test } from "vitest";
import { loader, type HealthLoaderBody } from "../health";

describe("Health route", () => {
    test("returns JSON readiness without secrets", async () => {
        const response = await loader({
            context: {
                cloudflare: {
                    env: {
                        WEB_COUNTER_AE: {},
                        DAILY_ROLLUPS: {},
                        CF_STORAGE_ENABLED: "true",
                        CF_AUTH_ENABLED: "false",
                    },
                },
            },
        } as any);

        expect(response.status).toBe(200);
        expect(response.headers.get("Content-Type")).toBe("application/json");
        expect(response.headers.get("Cache-Control")).toBe("no-store");

        const data = (await response.json()) as HealthLoaderBody;
        expect(data.ok).toBe(true);
        expect(data.service).toBe("counterscale");
        expect(data.analyticsEngine).toBe(true);
        expect(data.dailyRollups).toBe(true);
        expect(data.storageEnabled).toBe(true);
        expect(data.authEnabled).toBe(false);
        expect(data.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    });
});
