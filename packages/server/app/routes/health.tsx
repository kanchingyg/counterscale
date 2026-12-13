import type { LoaderFunctionArgs } from "react-router";
import { getSiteHealth, type SiteHealth } from "~/analytics/health";

export type HealthLoaderBody = SiteHealth;

/**
 * GET /health — public, secret-free readiness signal for the Worker.
 */
export async function loader({ context }: LoaderFunctionArgs) {
    const env = context.cloudflare.env;
    const payload = getSiteHealth(env) satisfies HealthLoaderBody;

    return new Response(JSON.stringify(payload), {
        headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
            Tk: "N",
        },
    });
}
