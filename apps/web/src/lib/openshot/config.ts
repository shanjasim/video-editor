const DEFAULT_OPENSHOT_SIDECAR_URL = "http://127.0.0.1:8080";

export interface OpenShotSidecarConfig {
	baseUrl: string;
	timeoutMs: number;
}

export function getOpenShotSidecarConfig(): OpenShotSidecarConfig {
	const baseUrl =
		process.env.OPENSHOT_SIDECAR_URL?.trim() || DEFAULT_OPENSHOT_SIDECAR_URL;
	const timeoutMs = Number.parseInt(
		process.env.OPENSHOT_SIDECAR_TIMEOUT_MS || "5000",
		10,
	);

	return {
		baseUrl: baseUrl.replace(/\/$/, ""),
		timeoutMs: Number.isFinite(timeoutMs) ? timeoutMs : 5000,
	};
}
