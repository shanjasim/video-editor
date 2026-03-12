"use client";

import { Clapperboard, MoveRight, Sparkles, Video, WandSparkles } from "lucide-react";
import { PanelView } from "@/components/editor/panels/assets/views/base-view";
import { Button } from "@/components/ui/button";

const videoModes = [
	"Text to video",
	"Image to video",
	"Product camera move",
	"Talking-head b-roll",
];

const providerRows = [
	{
		title: "Prompt-based shots",
		copy: "Generate cinematic scenes, product loops, and ad-style motion clips.",
		meta: "Kling / Veo / Wan",
	},
	{
		title: "Shot extension",
		copy: "Continue a scene, create alternate takes, or produce looping variants.",
		meta: "Video-to-video",
	},
	{
		title: "Timeline insert",
		copy: "Drop generated clips into the project as new scenes or overlays.",
		meta: "Auto place",
	},
];

export function VideoGenerationView() {
	return (
		<PanelView
			title="Video Generation"
			contentClassName="space-y-3 pb-3"
			actions={
				<Button
					variant="outline"
					size="sm"
					className="border-black/10 bg-white text-xs"
				>
					Providers
				</Button>
			}
		>
			<section className="overflow-hidden rounded-2xl border border-black/10 bg-[linear-gradient(135deg,#0c0c0d_0%,#15171d_45%,#273f52_100%)] p-4 text-white">
				<div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/50">
					<Clapperboard className="h-3.5 w-3.5 text-[#88c0ff]" />
					Video studio
				</div>
				<h2 className="mt-3 text-xl font-semibold tracking-[-0.04em]">
					Generate scenes, motion loops, and short-form cuts in-editor.
				</h2>
				<p className="mt-2 text-sm leading-6 text-white/70">
					This is the section your current editor is missing. Instead of only
					importing files, users should be able to create shots directly where
					they edit.
				</p>
				<div className="mt-4 rounded-2xl border border-white/10 bg-white/6 p-3">
					<div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/45">
						<span>Current prompt</span>
						<span>8s / 9:16</span>
					</div>
					<p className="mt-3 text-sm text-white/85">
						Luxury perfume bottle rotates in a dark reflective studio, macro
						highlights, slow arc camera, premium ad style
					</p>
				</div>
				<div className="mt-3 flex gap-2">
					<Button className="h-9 bg-[#88c0ff] px-4 text-sm text-black hover:bg-[#72b5ff]">
						Generate video
					</Button>
					<Button
						variant="outline"
						className="h-9 border-white/15 bg-transparent px-4 text-sm text-white hover:bg-white/10"
					>
						Use frame reference
					</Button>
				</div>
			</section>

			<section className="rounded-2xl border border-black/10 bg-white p-3">
				<div className="mb-3 flex items-center justify-between">
					<h3 className="text-sm font-semibold text-neutral-800">Generation modes</h3>
					<span className="text-xs text-neutral-500">Ready sections</span>
				</div>
				<div className="grid gap-2">
					{videoModes.map((mode) => (
						<button
							key={mode}
							type="button"
							className="flex items-center justify-between rounded-xl border border-black/8 bg-black/[0.02] px-3 py-3 text-left text-sm transition-colors hover:bg-black/[0.05]"
						>
							<span>{mode}</span>
							<MoveRight className="h-4 w-4 text-neutral-500" />
						</button>
					))}
				</div>
			</section>

			<section className="grid gap-2">
				{providerRows.map((row, index) => {
					const Icon = index === 0 ? Sparkles : index === 1 ? WandSparkles : Video;
					return (
						<div
							key={row.title}
							className="rounded-2xl border border-black/10 bg-[#fcfbf8] p-4"
						>
							<div className="mb-2 flex items-center justify-between">
								<div className="flex items-center gap-3">
									<div className="rounded-xl bg-neutral-950 p-2 text-white">
										<Icon className="h-4 w-4" />
									</div>
									<h3 className="text-sm font-semibold text-neutral-900">
										{row.title}
									</h3>
								</div>
								<div className="rounded-full border border-black/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
									{row.meta}
								</div>
							</div>
							<p className="text-sm leading-6 text-neutral-600">{row.copy}</p>
						</div>
					);
				})}
			</section>
		</PanelView>
	);
}
