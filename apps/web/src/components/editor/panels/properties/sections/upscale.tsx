"use client";

import { useMemo, useState } from "react";
import { LoaderCircle, Sparkles, WandSparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useEditor } from "@/hooks/use-editor";
import {
	generateThumbnail,
	processMediaAssets,
} from "@/lib/media/processing";
import type { MediaAsset } from "@/types/assets";
import type { ImageElement, VideoElement } from "@/types/timeline";
import {
	Section,
	SectionContent,
	SectionField,
	SectionFields,
	SectionHeader,
	SectionTitle,
} from "../section";

const SCALE_OPTIONS = [2, 4] as const;
const UPSCALER_OPTIONS = [
	"R-ESRGAN 4x+",
	"Lanczos",
	"ESRGAN_4x",
] as const;

function clamp(value: number, min: number, max: number) {
	return Math.min(Math.max(value, min), max);
}

async function dataUrlToFile({
	dataUrl,
	fileName,
}: {
	dataUrl: string;
	fileName: string;
}) {
	const response = await fetch(dataUrl);
	const blob = await response.blob();
	return new File([blob], fileName, {
		type: blob.type || "image/png",
		lastModified: Date.now(),
	});
}

async function base64ToFile({
	base64,
	fileName,
	mimeType,
}: {
	base64: string;
	fileName: string;
	mimeType: string;
}) {
	const response = await fetch(`data:${mimeType};base64,${base64}`);
	const blob = await response.blob();
	return new File([blob], fileName, {
		type: mimeType,
		lastModified: Date.now(),
	});
}

export function UpscaleSection({
	element,
}: {
	element: VideoElement | ImageElement;
}) {
	const editor = useEditor();
	const [scale, setScale] = useState<(typeof SCALE_OPTIONS)[number]>(2);
	const [upscaler, setUpscaler] = useState<(typeof UPSCALER_OPTIONS)[number]>(
		"R-ESRGAN 4x+",
	);
	const [isUpscaling, setIsUpscaling] = useState(false);

	const mediaAsset = useMemo(
		() =>
			editor
				.media.getAssets()
				.find((asset) => asset.id === element.mediaId) ?? null,
		[editor, element.mediaId],
	);

	const sourceLabel =
		element.type === "video" ? "Current frame from selected clip" : "Selected image";

	const handleUpscale = async () => {
		if (!mediaAsset) {
			toast.error("Selected media could not be found");
			return;
		}

		const activeProject = editor.project.getActive();
		if (!activeProject) {
			toast.error("No active project");
			return;
		}

		setIsUpscaling(true);

		try {
			const inputFile = await getSourceFileForUpscale({
				editor,
				element,
				mediaAsset,
			});

			const formData = new FormData();
			formData.append("file", inputFile);
			formData.append("scale", String(scale));
			formData.append("upscaler", upscaler);

			const response = await fetch("/api/ai/upscale", {
				method: "POST",
				body: formData,
			});

			if (!response.ok) {
				const payload = (await response.json().catch(() => null)) as
					| { error?: string }
					| null;
				throw new Error(payload?.error || `Upscale failed with ${response.status}`);
			}

			const payload = (await response.json()) as {
				imageBase64: string;
				mimeType: string;
			};

			const outputFile = await base64ToFile({
				base64: payload.imageBase64,
				fileName: buildOutputName({ asset: mediaAsset, scale }),
				mimeType: payload.mimeType,
			});

			const [processedAsset] = await processMediaAssets({
				files: [outputFile],
			});

			if (!processedAsset) {
				throw new Error("Upscaled file could not be imported");
			}

			await editor.media.addMediaAsset({
				projectId: activeProject.metadata.id,
				asset: processedAsset,
			});

			toast.success("Upscaled image added to assets");
		} catch (error) {
			console.error("Upscale failed:", error);
			toast.error(
				error instanceof Error ? error.message : "Failed to upscale selection",
			);
		} finally {
			setIsUpscaling(false);
		}
	};

	return (
		<Section collapsible defaultOpen sectionKey={`upscale:${element.id}`}>
			<SectionHeader>
				<SectionTitle>Upscale</SectionTitle>
			</SectionHeader>
			<SectionContent>
				<div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[linear-gradient(135deg,#111111_0%,#1d1d1d_52%,#5a4718_100%)] p-4 text-white">
					{isUpscaling && (
						<div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/65 backdrop-blur-sm">
							<LoaderCircle className="h-6 w-6 animate-spin text-[#f5b637]" />
							<div className="text-sm font-medium">Upscaling selection...</div>
							<div className="text-center text-xs text-white/65">
								Sending the current frame to your local Stable Diffusion WebUI.
							</div>
						</div>
					)}

					<div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/55">
						<WandSparkles className="h-3.5 w-3.5 text-[#f5b637]" />
						Stable Diffusion Upscale
					</div>
					<h3 className="mt-3 text-lg font-semibold tracking-[-0.03em]">
						Enhance the selected {element.type === "video" ? "clip frame" : "image"}
					</h3>
					<p className="mt-2 text-sm leading-6 text-white/70">
						Use AUTOMATIC1111&apos;s local extras pipeline. Videos upscale the
						current playhead frame and add the result back into assets.
					</p>
				</div>

				<SectionFields className="mt-4">
					<SectionField label="Source">
						<div className="rounded-xl border border-black/10 bg-black/[0.02] px-3 py-2 text-sm text-neutral-600">
							{sourceLabel}
						</div>
					</SectionField>

					<SectionField label="Scale">
						<div className="grid grid-cols-2 gap-2">
							{SCALE_OPTIONS.map((option) => (
								<Button
									key={option}
									type="button"
									variant={scale === option ? "default" : "outline"}
									className="justify-start"
									onClick={() => setScale(option)}
								>
									{option}x
								</Button>
							))}
						</div>
					</SectionField>

					<SectionField label="Upscaler">
						<div className="grid gap-2">
							{UPSCALER_OPTIONS.map((option) => (
								<Button
									key={option}
									type="button"
									variant={upscaler === option ? "default" : "outline"}
									className="justify-start"
									onClick={() => setUpscaler(option)}
								>
									{option}
								</Button>
							))}
						</div>
					</SectionField>
				</SectionFields>

				<div className="mt-4 flex gap-2">
					<Button
						type="button"
						onClick={handleUpscale}
						disabled={isUpscaling || !mediaAsset}
						className="flex-1"
					>
						{isUpscaling ? (
							<>
								<LoaderCircle className="h-4 w-4 animate-spin" />
								Upscaling
							</>
						) : (
							<>
								<Sparkles className="h-4 w-4" />
								{element.type === "video" ? "Upscale frame" : "Upscale image"}
							</>
						)}
					</Button>
				</div>
			</SectionContent>
		</Section>
	);
}

async function getSourceFileForUpscale({
	editor,
	element,
	mediaAsset,
}: {
	editor: ReturnType<typeof useEditor>;
	element: VideoElement | ImageElement;
	mediaAsset: MediaAsset;
}) {
	if (element.type === "image") {
		return mediaAsset.file;
	}

	const playheadTime = editor.playback.getCurrentTime();
	const localTime = clamp(
		playheadTime - element.startTime + element.trimStart,
		0,
		mediaAsset.duration ?? element.duration,
	);

	const frameDataUrl = await generateThumbnail({
		videoFile: mediaAsset.file,
		timeInSeconds: localTime,
	});

	return dataUrlToFile({
		dataUrl: frameDataUrl,
		fileName: `${mediaAsset.name.replace(/\.[^/.]+$/, "")}-frame.jpg`,
	});
}

function buildOutputName({
	asset,
	scale,
}: {
	asset: MediaAsset;
	scale: number;
}) {
	const baseName = asset.name.replace(/\.[^/.]+$/, "");
	return `${baseName}-upscaled-${scale}x.png`;
}
