import { createServer } from "node:http";

const host = process.env.OPENSHOT_SIDECAR_HOST || "127.0.0.1";
const port = Number.parseInt(process.env.OPENSHOT_SIDECAR_PORT || "8080", 10);

const capabilities = [
	{ id: "blur", label: "Blur", category: "effects" },
	{ id: "brightness", label: "Brightness", category: "effects" },
	{ id: "chroma-key", label: "Chroma Key", category: "effects" },
	{ id: "color-shift", label: "Color Shift", category: "effects" },
	{ id: "crop", label: "Crop", category: "effects" },
	{ id: "grayscale", label: "Grayscale", category: "effects" },
	{ id: "hue", label: "Hue", category: "effects" },
	{ id: "mask", label: "Mask", category: "effects" },
	{ id: "negate", label: "Negate", category: "effects" },
	{ id: "pixelate", label: "Pixelate", category: "effects" },
	{ id: "saturation", label: "Saturation", category: "effects" },
	{ id: "sharpen", label: "Sharpen", category: "effects" },
	{ id: "wave", label: "Wave", category: "effects" },
	{ id: "bezier", label: "Bezier Curves", category: "animation" },
	{ id: "keyframes", label: "Keyframe Animation", category: "animation" },
	{ id: "time-remap", label: "Time Mapping", category: "animation" },
	{ id: "ffmpeg-io", label: "FFmpeg Rendering", category: "rendering" },
	{ id: "multi-layer", label: "Multi-Layer Compositing", category: "rendering" },
];

function sendJson(response, statusCode, payload) {
	response.writeHead(statusCode, {
		"Content-Type": "application/json",
		"Access-Control-Allow-Origin": "*",
		"Access-Control-Allow-Headers": "Content-Type",
		"Access-Control-Allow-Methods": "GET,POST,OPTIONS",
	});
	response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
	return new Promise((resolve, reject) => {
		let body = "";

		request.on("data", (chunk) => {
			body += chunk;
		});

		request.on("end", () => {
			if (!body) {
				resolve({});
				return;
			}

			try {
				resolve(JSON.parse(body));
			} catch (error) {
				reject(error);
			}
		});

		request.on("error", reject);
	});
}

const server = createServer(async (request, response) => {
	const url = new URL(request.url || "/", `http://${host}:${port}`);

	if (request.method === "OPTIONS") {
		sendJson(response, 204, {});
		return;
	}

	if (request.method === "GET" && url.pathname === "/health") {
		sendJson(response, 200, {
			ok: true,
			service: "openshot-sidecar",
			mode: "stub",
			message:
				"Stub sidecar is running. Replace this process with a real libopenshot bridge to execute native jobs.",
		});
		return;
	}

	if (request.method === "GET" && url.pathname === "/capabilities") {
		sendJson(response, 200, {
			service: "openshot-sidecar",
			mode: "stub",
			capabilities,
		});
		return;
	}

	if (request.method === "POST" && url.pathname === "/render") {
		try {
			const body = await readJsonBody(request);
			sendJson(response, 202, {
				service: "openshot-sidecar",
				mode: "stub",
				status: "accepted",
				job: {
					id: `stub-${Date.now()}`,
					type: body?.type || "render",
				},
				message:
					"Stub sidecar accepted the render job. Native libopenshot execution is not wired yet.",
			});
		} catch {
			sendJson(response, 400, {
				error: "Invalid JSON body",
			});
		}
		return;
	}

	sendJson(response, 404, {
		error: "Not found",
	});
});

server.listen(port, host, () => {
	console.log(`OpenShot sidecar listening on http://${host}:${port}`);
});
