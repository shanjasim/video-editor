"use client";

import { ImagePlus, Layers3, Sparkles, WandSparkles } from "lucide-react";
import { PanelView } from "@/components/editor/panels/assets/views/base-view";
import { Button } from "@/components/ui/button";

const imageStyles = [
	"Product hero",
	"Editorial fashion",
	"Cinematic still",
	"Luxury ad",
	"Minimal ecommerce",
	"Neon concept",
];

const imageCards = [
	{
		title: "Generate product shot",
		copy: "Create polished stills for ads, landing pages, and launch teasers.",
		icon: ImagePlus,
	},
	{
		title: "Expand scene",
		copy: "Outpaint and restyle assets without leaving the editor workspace.",
		icon: WandSparkles,
	},
	{
		title: "Layer into timeline",
		copy: "Send generated stills to the asset bin as backgrounds, covers, or overlays.",
		icon: Layers3,
	},
];

export function ImageGenerationView() {
	return (
		<PanelView
			title="Image Generation"
			contentClassName="space-y-3 pb-3"
			actions={
				<Button
					variant="outline"
					size="sm"
					className="border-black/10 bg-white text-xs"
				>
					Templates
				</Button>
			}
		>
			<section className="overflow-hidden rounded-2xl border border-black/10 bg-[linear-gradient(135deg,#111111_0%,#1f1f1f_48%,#694513_100%)] p-4 text-white">
				<div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/55">
					<Sparkles className="h-3.5 w-3.5 text-[#f5b637]" />
					Image playground
				</div>
				<h2 className="mt-3 text-xl font-semibold tracking-[-0.04em]">
					Build cover art, product scenes, and campaign stills.
				</h2>
				<p className="mt-2 text-sm leading-6 text-white/70">
					Higgsfield-style sectioning starts with clear intent blocks. This
					panel gives image generation its own focused surface instead of hiding
					it under generic assets.
				</p>
				<div className="mt-4 rounded-2xl bg-white/8 p-3 text-sm text-white/80">
					Prompt: Matte black bottle on travertine pedestal, warm rim light,
					luxury skincare campaign, 9:16 composition
				</div>
				<div className="mt-3 flex gap-2">
					<Button className="h-9 bg-[#f5b637] px-4 text-sm text-black hover:bg-[#e1a52d]">
						Generate image
					</Button>
					<Button
						variant="outline"
						className="h-9 border-white/15 bg-transparent px-4 text-sm text-white hover:bg-white/10"
					>
						Add reference
					</Button>
				</div>
			</section>

			<section className="rounded-2xl border border-black/10 bg-white p-3">
				<div className="mb-3 flex items-center justify-between">
					<h3 className="text-sm font-semibold text-neutral-800">Style directions</h3>
					<span className="text-xs text-neutral-500">Popular presets</span>
				</div>
				<div className="grid grid-cols-2 gap-2">
					{imageStyles.map((style) => (
						<button
							key={style}
							type="button"
							className="rounded-xl border border-black/8 bg-black/[0.02] px-3 py-3 text-left text-sm transition-colors hover:bg-black/[0.05]"
						>
							{style}
						</button>
					))}
				</div>
			</section>

			<section className="grid gap-2">
				{imageCards.map((card) => {
					const Icon = card.icon;
					return (
						<div
							key={card.title}
							className="rounded-2xl border border-black/10 bg-[#fcfbf8] p-4"
						>
							<div className="flex items-start gap-3">
								<div className="rounded-xl bg-black p-2 text-white">
									<Icon className="h-4 w-4" />
								</div>
								<div>
									<h3 className="text-sm font-semibold text-neutral-900">
										{card.title}
									</h3>
									<p className="mt-1 text-sm leading-6 text-neutral-600">
										{card.copy}
									</p>
								</div>
							</div>
						</div>
					);
				})}
			</section>
		</PanelView>
	);
}
