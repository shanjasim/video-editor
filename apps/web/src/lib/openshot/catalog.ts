export interface OpenShotCapability {
	id: string;
	label: string;
	category: "effects" | "animation" | "rendering";
	mappedEffectType?: string;
}

export const openShotCapabilities: OpenShotCapability[] = [
	{ id: "blur", label: "Blur", category: "effects", mappedEffectType: "blur" },
	{
		id: "brightness",
		label: "Brightness",
		category: "effects",
		mappedEffectType: "contrast-pop",
	},
	{ id: "chroma-key", label: "Chroma Key", category: "effects" },
	{
		id: "color-shift",
		label: "Color Shift",
		category: "effects",
		mappedEffectType: "chroma-split",
	},
	{ id: "crop", label: "Crop", category: "effects" },
	{
		id: "grayscale",
		label: "Grayscale",
		category: "effects",
		mappedEffectType: "grayscale",
	},
	{ id: "hue", label: "Hue", category: "effects" },
	{ id: "mask", label: "Mask", category: "effects" },
	{ id: "negate", label: "Negate", category: "effects", mappedEffectType: "invert" },
	{
		id: "pixelate",
		label: "Pixelate",
		category: "effects",
		mappedEffectType: "pixelate",
	},
	{
		id: "saturation",
		label: "Saturation",
		category: "effects",
		mappedEffectType: "saturation-boost",
	},
	{
		id: "sharpen",
		label: "Sharpen",
		category: "effects",
		mappedEffectType: "sharpen",
	},
	{ id: "wave", label: "Wave", category: "effects", mappedEffectType: "wave" },
	{ id: "bezier", label: "Bezier Curves", category: "animation" },
	{ id: "keyframes", label: "Keyframe Animation", category: "animation" },
	{ id: "time-remap", label: "Time Mapping", category: "animation" },
	{ id: "ffmpeg-io", label: "FFmpeg Rendering", category: "rendering" },
	{ id: "multi-layer", label: "Multi-Layer Compositing", category: "rendering" },
];
