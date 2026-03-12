import { NextResponse } from "next/server";
import { getOpenShotSidecarConfig } from "@/lib/openshot/config";

export async function GET() {
	const { baseUrl, timeoutMs } = getOpenShotSidecarConfig();
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const response = await fetch(`${baseUrl}/health`, {
			signal: controller.signal,
		});

		if (!response.ok) {
			return NextResponse.json(
				{
					connected: false,
					baseUrl,
					error: `OpenShot sidecar responded with ${response.status}`,
				},
				{ status: 502 },
			);
		}

		const payload = (await response.json().catch(() => null)) as
			| Record<string, unknown>
			| null;

		return NextResponse.json({
			connected: true,
			baseUrl,
			payload,
		});
	} catch (error) {
		return NextResponse.json(
			{
				connected: false,
				baseUrl,
				error:
					error instanceof Error
						? error.message
						: "OpenShot sidecar is unreachable",
			},
			{ status: 503 },
		);
	} finally {
		clearTimeout(timeout);
	}
}
