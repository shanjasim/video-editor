import { NextResponse } from "next/server";
import { openShotCapabilities } from "@/lib/openshot/catalog";
import { getOpenShotSidecarConfig } from "@/lib/openshot/config";

export async function GET() {
	const { baseUrl, timeoutMs } = getOpenShotSidecarConfig();
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetch(`${baseUrl}/capabilities`, {
			signal: controller.signal,
		});

		if (!response.ok) {
			throw new Error(`OpenShot sidecar responded with ${response.status}`);
		}

		const payload = (await response.json()) as unknown;
		return NextResponse.json({
			source: "sidecar",
			baseUrl,
			payload,
		});
	} catch {
		return NextResponse.json({
			source: "catalog",
			baseUrl,
			payload: openShotCapabilities,
		});
	} finally {
		clearTimeout(timeout);
	}
}
