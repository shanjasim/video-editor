import type { EffectDefinition, EffectParamValues } from "@/types/effects";
import adjustFragmentShader from "./adjust.frag.glsl";
import distortionFragmentShader from "./distortion.frag.glsl";
import embossFragmentShader from "./emboss.frag.glsl";
import glitchFragmentShader from "./glitch.frag.glsl";
import pixelateFragmentShader from "./pixelate.frag.glsl";
import shakeFragmentShader from "./shake.frag.glsl";
import sharpenFragmentShader from "./sharpen.frag.glsl";
import vignetteFragmentShader from "./vignette.frag.glsl";

type NumericMap = Record<string, number>;

const intensityParam = {
	key: "intensity",
	label: "Intensity",
	type: "number" as const,
	default: 50,
	min: 0,
	max: 100,
	step: 1,
};

function getNumber({
	effectParams,
	key,
	fallback,
}: {
	effectParams: EffectParamValues;
	key: string;
	fallback: number;
}) {
	const value = effectParams[key];
	if (typeof value === "number") {
		return value;
	}
	if (typeof value === "string") {
		const parsed = Number.parseFloat(value);
		return Number.isFinite(parsed) ? parsed : fallback;
	}
	return fallback;
}

function createSinglePassDefinition({
	type,
	name,
	keywords,
	params,
	fragmentShader,
	uniforms,
}: {
	type: string;
	name: string;
	keywords: string[];
	params?: EffectDefinition["params"];
	fragmentShader: string;
	uniforms: (args: {
		effectParams: EffectParamValues;
		width: number;
		height: number;
	}) => NumericMap;
}): EffectDefinition {
	return {
		type,
		name,
		keywords,
		params: params ?? [intensityParam],
		renderer: {
			type: "webgl",
			passes: [{ fragmentShader, uniforms }],
		},
	};
}

function createShakeDefinition({
	type,
	name,
	keywords,
	amplitude,
	frequency,
	directionBias,
	rgbSplit = 0,
}: {
	type: string;
	name: string;
	keywords: string[];
	amplitude: number;
	frequency: number;
	directionBias: [number, number];
	rgbSplit?: number;
}): EffectDefinition {
	return createSinglePassDefinition({
		type,
		name,
		keywords,
		fragmentShader: shakeFragmentShader,
		uniforms: ({ effectParams, width, height }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			const multiplier = intensity / 50;
			return {
				u_amplitude: amplitude * multiplier,
				u_frequency: frequency,
				u_directionBias: directionBias,
				u_seed: amplitude * 3.17 + frequency,
				u_rgbSplit: rgbSplit * multiplier,
			};
		},
	});
}

function createAdjustDefinition({
	type,
	name,
	keywords,
	settings,
}: {
	type: string;
	name: string;
	keywords: string[];
	settings: NumericMap;
}): EffectDefinition {
	return createSinglePassDefinition({
		type,
		name,
		keywords,
		fragmentShader: adjustFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			const mixStrength = intensity / 50;
			return {
				u_brightness: (settings.u_brightness ?? 0) * mixStrength,
				u_contrast: 1 + (settings.u_contrast ?? 0) * (mixStrength - 1),
				u_saturation: 1 + (settings.u_saturation ?? 0) * (mixStrength - 1),
				u_invert: Math.min((settings.u_invert ?? 0) * (intensity / 100), 1),
				u_grayscale: Math.min((settings.u_grayscale ?? 0) * (intensity / 100), 1),
				u_sepia: Math.min((settings.u_sepia ?? 0) * (intensity / 100), 1),
				u_posterize: Math.max(settings.u_posterize ?? 0, 0),
			};
		},
	});
}

export const presetEffectDefinitions: EffectDefinition[] = [
	createShakeDefinition({
		type: "shake-soft",
		name: "Shake Soft",
		keywords: ["shake", "soft", "vibration"],
		amplitude: 8,
		frequency: 26,
		directionBias: [1, 0.45],
	}),
	createShakeDefinition({
		type: "shake-hard",
		name: "Shake Hard",
		keywords: ["shake", "impact", "hard"],
		amplitude: 20,
		frequency: 42,
		directionBias: [1, 0.8],
	}),
	createShakeDefinition({
		type: "shake-vertical",
		name: "Shake Vertical",
		keywords: ["shake", "vertical", "bounce"],
		amplitude: 18,
		frequency: 34,
		directionBias: [0.2, 1],
	}),
	createShakeDefinition({
		type: "shake-whip",
		name: "Shake Whip",
		keywords: ["shake", "whip", "transition"],
		amplitude: 26,
		frequency: 54,
		directionBias: [1, 0.18],
		rgbSplit: 6,
	}),
	createShakeDefinition({
		type: "shake-jitter",
		name: "Shake Jitter",
		keywords: ["shake", "jitter", "micro"],
		amplitude: 12,
		frequency: 78,
		directionBias: [1, 1],
		rgbSplit: 3,
	}),
	createSinglePassDefinition({
		type: "glitch-rgb",
		name: "Glitch RGB",
		keywords: ["glitch", "rgb", "digital"],
		fragmentShader: glitchFragmentShader,
		uniforms: ({ effectParams, width }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_split: (intensity / 100) * (width * 0.035),
				u_scanline: 0.06,
				u_noise: intensity * 0.37,
				u_jitter: intensity * 0.25,
			};
		},
	}),
	createSinglePassDefinition({
		type: "scanlines",
		name: "Scanlines",
		keywords: ["scanline", "retro", "crt"],
		fragmentShader: glitchFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_split: 0,
				u_scanline: (intensity / 100) * 0.22,
				u_noise: 1,
				u_jitter: 0,
			};
		},
	}),
	createSinglePassDefinition({
		type: "chroma-split",
		name: "Chroma Split",
		keywords: ["chroma", "rgb", "split"],
		fragmentShader: glitchFragmentShader,
		uniforms: ({ effectParams, width }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_split: (intensity / 100) * (width * 0.018),
				u_scanline: 0,
				u_noise: 0,
				u_jitter: 0,
			};
		},
	}),
	createSinglePassDefinition({
		type: "wave",
		name: "Wave",
		keywords: ["wave", "ripple", "distortion"],
		fragmentShader: distortionFragmentShader,
		uniforms: ({ effectParams, width }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_mode: 0,
				u_strength: (intensity / 100) * (width * 0.02),
				u_frequency: 24 + intensity * 0.16,
				u_zoom: 0,
			};
		},
	}),
	createSinglePassDefinition({
		type: "fisheye",
		name: "Fisheye",
		keywords: ["fisheye", "lens", "warp"],
		fragmentShader: distortionFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_mode: 1,
				u_strength: (intensity / 100) * 0.65,
				u_frequency: 0,
				u_zoom: 0,
			};
		},
	}),
	createSinglePassDefinition({
		type: "zoom-punch",
		name: "Zoom Punch",
		keywords: ["zoom", "punch", "impact"],
		fragmentShader: distortionFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_mode: 2,
				u_strength: 0,
				u_frequency: 0,
				u_zoom: intensity / 100,
			};
		},
	}),
	createSinglePassDefinition({
		type: "vignette",
		name: "Vignette",
		keywords: ["vignette", "dark", "focus"],
		fragmentShader: vignetteFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_strength: 0.95,
				u_softness: 0.1 + (intensity / 100) * 0.5,
				u_roundness: 0.7,
			};
		},
	}),
	createSinglePassDefinition({
		type: "pixelate",
		name: "Pixelate",
		keywords: ["pixel", "mosaic", "retro"],
		fragmentShader: pixelateFragmentShader,
		uniforms: ({ effectParams, width }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_pixelSize: Math.max(2.0, (intensity / 100) * (width * 0.05)),
			};
		},
	}),
	createAdjustDefinition({
		type: "posterize",
		name: "Posterize",
		keywords: ["posterize", "graphic", "toon"],
		settings: {
			u_brightness: 0,
			u_contrast: 0.25,
			u_saturation: 0.1,
			u_invert: 0,
			u_grayscale: 0,
			u_sepia: 0,
			u_posterize: 5,
		},
	}),
	createSinglePassDefinition({
		type: "sharpen",
		name: "Sharpen",
		keywords: ["sharpen", "clarity", "detail"],
		fragmentShader: sharpenFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_strength: (intensity / 100) * 0.8,
			};
		},
	}),
	createSinglePassDefinition({
		type: "emboss",
		name: "Emboss",
		keywords: ["emboss", "texture", "edge"],
		fragmentShader: embossFragmentShader,
		uniforms: ({ effectParams }) => {
			const intensity = getNumber({
				effectParams,
				key: "intensity",
				fallback: intensityParam.default,
			});
			return {
				u_strength: 0.8 + (intensity / 100) * 1.2,
			};
		},
	}),
	createAdjustDefinition({
		type: "grayscale",
		name: "Grayscale",
		keywords: ["grayscale", "mono", "black and white"],
		settings: {
			u_brightness: 0,
			u_contrast: 0.1,
			u_saturation: -1,
			u_invert: 0,
			u_grayscale: 1,
			u_sepia: 0,
			u_posterize: 0,
		},
	}),
	createAdjustDefinition({
		type: "sepia",
		name: "Sepia",
		keywords: ["sepia", "vintage", "warm"],
		settings: {
			u_brightness: 0.04,
			u_contrast: 0.1,
			u_saturation: -0.15,
			u_invert: 0,
			u_grayscale: 0,
			u_sepia: 1,
			u_posterize: 0,
		},
	}),
	createAdjustDefinition({
		type: "invert",
		name: "Invert",
		keywords: ["invert", "negative", "color"],
		settings: {
			u_brightness: 0,
			u_contrast: 0,
			u_saturation: 0,
			u_invert: 1,
			u_grayscale: 0,
			u_sepia: 0,
			u_posterize: 0,
		},
	}),
	createAdjustDefinition({
		type: "saturation-boost",
		name: "Saturation Boost",
		keywords: ["saturation", "vivid", "boost"],
		settings: {
			u_brightness: 0,
			u_contrast: 0.08,
			u_saturation: 0.8,
			u_invert: 0,
			u_grayscale: 0,
			u_sepia: 0,
			u_posterize: 0,
		},
	}),
	createAdjustDefinition({
		type: "contrast-pop",
		name: "Contrast Pop",
		keywords: ["contrast", "pop", "punch"],
		settings: {
			u_brightness: 0.01,
			u_contrast: 0.45,
			u_saturation: 0.1,
			u_invert: 0,
			u_grayscale: 0,
			u_sepia: 0,
			u_posterize: 0,
		},
	}),
	createAdjustDefinition({
		type: "fade-film",
		name: "Fade Film",
		keywords: ["fade", "film", "soft"],
		settings: {
			u_brightness: 0.08,
			u_contrast: -0.18,
			u_saturation: -0.25,
			u_invert: 0,
			u_grayscale: 0,
			u_sepia: 0.12,
			u_posterize: 0,
		},
	}),
];
