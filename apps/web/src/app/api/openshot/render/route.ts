import { NextResponse } from "next/server";
import { getOpenShotSidecarConfig } from "@/lib/openshot/config";

export async function POST(request: Request) {
	const { baseUrl, timeoutMs } = getOpenShotSidecarConfig();
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), timeoutMs);

	try {
		const body = await request.json();
		const response = await fetch(`${baseUrl}/render`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(body),
			signal: controller.signal,
		});

		const payload = await response.json().catch(() => null);
		return NextResponse.json(
			{
				baseUrl,
				payload,
			},
			{ status: response.status },
		);
	} catch (error) {
		return NextResponse.json(
			{
				baseUrl,
				error:
					error instanceof Error
						? error.message
						: "OpenShot sidecar render request failed",
			},
			{ status: 503 },
		);
	} finally {
		clearTimeout(timeout);
	}
}
