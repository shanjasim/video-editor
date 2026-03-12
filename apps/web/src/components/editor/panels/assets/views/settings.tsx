"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PanelView } from "@/components/editor/panels/assets/views/base-view";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { FPS_PRESETS } from "@/constants/project-constants";
import { useEditor } from "@/hooks/use-editor";
import { useEditorStore } from "@/stores/editor-store";
import { dimensionToAspectRatio } from "@/utils/geometry";
import {
	Section,
	SectionContent,
	SectionHeader,
	SectionTitle,
} from "@/components/editor/panels/properties/section";
import { Label } from "@/components/ui/label";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { openShotCapabilities, type OpenShotCapability } from "@/lib/openshot/catalog";
import { useElementSelection } from "@/hooks/timeline/element/use-element-selection";
import { isVisualElement } from "@/lib/timeline";
import { hasEffect } from "@/lib/effects";

const ORIGINAL_PRESET_VALUE = "original";

export function findPresetIndexByAspectRatio({
	presets,
	targetAspectRatio,
}: {
	presets: Array<{ width: number; height: number }>;
	targetAspectRatio: string;
}) {
	for (let index = 0; index < presets.length; index++) {
		const preset = presets[index];
		const presetAspectRatio = dimensionToAspectRatio({
			width: preset.width,
			height: preset.height,
		});
		if (presetAspectRatio === targetAspectRatio) {
			return index;
		}
	}
	return -1;
}

export function SettingsView() {
	return (
		<PanelView contentClassName="px-0" hideHeader>
			<div className="flex flex-col">
				<Section showTopBorder={false}>
					<SectionContent>
						<ProjectInfoContent />
					</SectionContent>
				</Section>
				<Popover>
					<Section className="cursor-pointer">
						<PopoverTrigger asChild>
							<div>
								<SectionHeader
									trailing={<div className="size-4 rounded-sm bg-red-500" />}
								>
									<SectionTitle>Background</SectionTitle>
								</SectionHeader>
							</div>
						</PopoverTrigger>
					</Section>
					<PopoverContent>
						<div className="size-4 rounded-sm bg-red-500" />
					</PopoverContent>
				</Popover>
				<OpenShotIntegrationSection />
			</div>
		</PanelView>
	);
}

interface OpenShotHealthResponse {
	connected: boolean;
	baseUrl: string;
	error?: string;
	payload?: Record<string, unknown> | null;
}

function OpenShotIntegrationSection() {
	const editor = useEditor();
	const { selectedElements } = useElementSelection();
	const [health, setHealth] = useState<OpenShotHealthResponse | null>(null);
	const [capabilities, setCapabilities] = useState<OpenShotCapability[]>(openShotCapabilities);
	const [isLoading, setIsLoading] = useState(true);
	const [activeCapabilityId, setActiveCapabilityId] = useState<string | null>(null);

	useEffect(() => {
		let isCancelled = false;

		const load = async () => {
			setIsLoading(true);

			const [healthResponse, capabilitiesResponse] = await Promise.all([
				fetch("/api/openshot/health").then((response) => response.json()).catch(() => null),
				fetch("/api/openshot/capabilities")
					.then((response) => response.json())
					.catch(() => null),
			]);

			if (isCancelled) {
				return;
			}

			if (healthResponse) {
				setHealth(healthResponse as OpenShotHealthResponse);
			}

			if (
				capabilitiesResponse &&
				Array.isArray((capabilitiesResponse as { payload?: unknown }).payload)
			) {
				setCapabilities(
					(capabilitiesResponse as { payload: OpenShotCapability[] }).payload,
				);
			}

			setIsLoading(false);
		};

		void load();

		return () => {
			isCancelled = true;
		};
	}, []);

	const selectedVisual = (() => {
		if (selectedElements.length !== 1) {
			return null;
		}

		const [selection] = selectedElements;
		const track = editor.timeline.getTrackById({ trackId: selection.trackId });
		const element =
			track?.elements.find((item) => item.id === selection.elementId) ?? null;

		if (!track || !element || !isVisualElement(element)) {
			return null;
		}

		return {
			trackId: track.id,
			element,
		};
	})();

	const applyCapability = async ({
		capability,
	}: {
		capability: OpenShotCapability;
	}) => {
		if (!health?.connected) {
			toast.error("OpenShot sidecar is offline");
			return;
		}

		if (!selectedVisual) {
			toast.error("Select one visual clip on the timeline first");
			return;
		}

		if (!capability.mappedEffectType || !hasEffect({ effectType: capability.mappedEffectType })) {
			toast.error("This OpenShot capability is not wired to a local editor effect yet");
			return;
		}

		setActiveCapabilityId(capability.id);

		try {
			const response = await fetch("/api/openshot/render", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					type: "apply-effect",
					capabilityId: capability.id,
					elementId: selectedVisual.element.id,
					trackId: selectedVisual.trackId,
				}),
			});

			if (!response.ok) {
				const payload = (await response.json().catch(() => null)) as
					| { error?: string }
					| null;
				throw new Error(payload?.error || `OpenShot render request failed with ${response.status}`);
			}

			editor.timeline.addClipEffect({
				trackId: selectedVisual.trackId,
				elementId: selectedVisual.element.id,
				effectType: capability.mappedEffectType,
			});

			toast.success(`${capability.label} applied to selected clip`);
		} catch (error) {
			console.error("Failed to apply OpenShot capability:", error);
			toast.error(
				error instanceof Error
					? error.message
					: "Failed to apply OpenShot capability",
			);
		} finally {
			setActiveCapabilityId(null);
		}
	};

	return (
		<Section>
			<SectionHeader>
				<SectionTitle>OpenShot Backend</SectionTitle>
			</SectionHeader>
			<SectionContent className="space-y-4">
				<div className="rounded-xl border border-black/10 bg-black/[0.02] p-3">
					<div className="flex items-center justify-between gap-3">
						<div>
							<div className="text-sm font-medium text-neutral-900">
								Native render sidecar
							</div>
							<div className="mt-1 text-xs text-neutral-500">
								Connect a local `libopenshot` bridge for native effects, rendering,
								and export jobs.
							</div>
						</div>
						<div
							className={[
								"rounded-full px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em]",
								health?.connected
									? "bg-green-100 text-green-700"
									: "bg-amber-100 text-amber-700",
							].join(" ")}
						>
							{isLoading ? "Checking" : health?.connected ? "Connected" : "Offline"}
						</div>
					</div>
					<div className="mt-3 text-xs text-neutral-500">
						URL: {health?.baseUrl || "http://127.0.0.1:8080"}
					</div>
					{health?.error && (
						<div className="mt-2 text-xs text-red-600">{health.error}</div>
					)}
				</div>

				<div className="space-y-2">
					<div className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
						Available capability map
					</div>
					<div className="grid gap-2">
						{capabilities.slice(0, 8).map((capability) => (
							<button
								key={capability.id}
								type="button"
								className="flex items-center justify-between rounded-xl border border-black/8 bg-white px-3 py-2 text-sm transition-colors hover:bg-black/[0.03] disabled:cursor-not-allowed disabled:opacity-50"
								onClick={() => void applyCapability({ capability })}
								disabled={
									!health?.connected ||
									!selectedVisual ||
									!capability.mappedEffectType ||
									activeCapabilityId === capability.id
								}
							>
								<span>
									{activeCapabilityId === capability.id
										? `Applying ${capability.label}...`
										: capability.label}
								</span>
								<span className="text-xs uppercase tracking-[0.16em] text-neutral-400">
									{capability.category}
								</span>
							</button>
						))}
					</div>
				</div>

				<div className="text-xs text-neutral-500">
					{selectedVisual
						? "A selected visual clip is ready for OpenShot-backed actions."
						: "Select one video, image, text, or sticker clip to enable mapped OpenShot actions."}
				</div>

				<div className="flex gap-2">
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={() => window.location.reload()}
					>
						Refresh status
					</Button>
					<Button type="button" variant="outline" size="sm" disabled>
						Render bridge soon
					</Button>
				</div>
			</SectionContent>
		</Section>
	);
}

function ProjectInfoContent() {
	const editor = useEditor();
	const activeProject = editor.project.getActive();
	const { canvasPresets } = useEditorStore();

	const currentCanvasSize = activeProject.settings.canvasSize;
	const currentAspectRatio = dimensionToAspectRatio(currentCanvasSize);
	const originalCanvasSize = activeProject.settings.originalCanvasSize ?? null;
	const presetIndex = findPresetIndexByAspectRatio({
		presets: canvasPresets,
		targetAspectRatio: currentAspectRatio,
	});
	const selectedPresetValue =
		presetIndex !== -1 ? presetIndex.toString() : ORIGINAL_PRESET_VALUE;

	const handleAspectRatioChange = ({ value }: { value: string }) => {
		if (value === ORIGINAL_PRESET_VALUE) {
			const canvasSize = originalCanvasSize ?? currentCanvasSize;
			editor.project.updateSettings({
				settings: { canvasSize },
			});
			return;
		}
		const index = parseInt(value, 10);
		const preset = canvasPresets[index];
		if (preset) {
			editor.project.updateSettings({ settings: { canvasSize: preset } });
		}
	};

	const handleFpsChange = ({ value }: { value: string }) => {
		const fps = parseFloat(value);
		editor.project.updateSettings({ settings: { fps } });
	};

	return (
		<div className="flex flex-col gap-4">
			<div className="flex flex-col gap-2">
				<Label>Name</Label>
				<span className="leading-none text-sm">
					{activeProject.metadata.name}
				</span>
			</div>
			<div className="flex flex-col gap-2">
				<Label>Aspect ratio</Label>
				<Select
					value={selectedPresetValue}
					onValueChange={(value) => handleAspectRatioChange({ value })}
				>
					<SelectTrigger className="w-fit">
						<SelectValue placeholder="Select an aspect ratio" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value={ORIGINAL_PRESET_VALUE}>Original</SelectItem>
						{canvasPresets.map((preset, index) => {
							const label = dimensionToAspectRatio({
								width: preset.width,
								height: preset.height,
							});
							return (
								<SelectItem key={label} value={index.toString()}>
									{label}
								</SelectItem>
							);
						})}
					</SelectContent>
				</Select>
			</div>
			<div className="flex flex-col gap-2">
				<Label>Frame rate</Label>
				<Select
					value={activeProject.settings.fps.toString()}
					onValueChange={(value) => handleFpsChange({ value })}
				>
					<SelectTrigger className="w-fit">
						<SelectValue placeholder="Select a frame rate" />
					</SelectTrigger>
					<SelectContent>
						{FPS_PRESETS.map((preset) => (
							<SelectItem key={preset.value} value={preset.value}>
								{preset.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
		</div>
	);
}
