import { NextResponse } from "next/server";

const DEFAULT_WEBUI_URL = "http://127.0.0.1:7860";

function getWebUiConfig() {
	const baseUrl = process.env.STABLE_DIFFUSION_WEBUI_URL || DEFAULT_WEBUI_URL;
	const username = process.env.STABLE_DIFFUSION_WEBUI_USERNAME;
	const password = process.env.STABLE_DIFFUSION_WEBUI_PASSWORD;

	return { baseUrl, username, password };
}

function getAuthHeader({
	username,
	password,
}: {
	username?: string;
	password?: string;
}) {
	if (!username || !password) {
		return undefined;
	}

	return `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`;
}

export async function POST(request: Request) {
	try {
		const formData = await request.formData();
		const file = formData.get("file");
		const scale = Number(formData.get("scale") || 2);
		const upscaler = String(formData.get("upscaler") || "R-ESRGAN 4x+");

		if (!(file instanceof File)) {
			return NextResponse.json(
				{ error: "Image file is required" },
				{ status: 400 },
			);
		}

		const bytes = Buffer.from(await file.arrayBuffer());
		const image = bytes.toString("base64");
		const { baseUrl, username, password } = getWebUiConfig();
		const authHeader = getAuthHeader({ username, password });

		const response = await fetch(
			`${baseUrl.replace(/\/$/, "")}/sdapi/v1/extra-single-image`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					...(authHeader ? { Authorization: authHeader } : {}),
				},
				body: JSON.stringify({
					resize_mode: 0,
					show_extras_results: true,
					gfpgan_visibility: 0,
					codeformer_visibility: 0,
					codeformer_weight: 0,
					upscaling_resize: Number.isFinite(scale) ? scale : 2,
					upscaler_1: upscaler,
					image,
				}),
			},
		);

		if (!response.ok) {
			const details = await response.text();
			return NextResponse.json(
				{
					error:
						"Stable Diffusion WebUI upscale request failed. Make sure AUTOMATIC1111 is running with --api.",
					details,
				},
				{ status: response.status },
			);
		}

		const payload = (await response.json()) as {
			image?: string;
		};

		if (!payload.image) {
			return NextResponse.json(
				{ error: "Stable Diffusion WebUI did not return an image" },
				{ status: 502 },
			);
		}

		return NextResponse.json({
			imageBase64: payload.image,
			mimeType: "image/png",
		});
	} catch (error) {
		console.error("Upscale route failed:", error);
		return NextResponse.json(
			{
				error:
					"Could not reach Stable Diffusion WebUI. Start AUTOMATIC1111 with the API enabled and try again.",
			},
			{ status: 500 },
		);
	}
}
