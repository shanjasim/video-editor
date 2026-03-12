"use client";

import Link from "next/link";
import {
	ArrowRight,
	Captions,
	Clapperboard,
	Layers3,
	Mic2,
	Sparkles,
	WandSparkles,
} from "lucide-react";
import { Button } from "../ui/button";

const toolSections = [
	{
		title: "Generate",
		description:
			"Create product shots, stylized scenes, talking-head variations, and motion-first b-roll directly inside the editor.",
		items: ["Text to video", "Image to video", "Prompt-based scene packs"],
	},
	{
		title: "Voice + Audio",
		description:
			"Generate narration, dub scenes, clean speech, and build sound beds without leaving the project.",
		items: ["Voiceover", "Dubbing", "Music + SFX assist"],
	},
	{
		title: "Edit Faster",
		description:
			"Use transcript edits, caption automation, jump-cut cleanup, and smart timing tools to move like a production team.",
		items: ["Captions", "Silence removal", "Auto reframing"],
	},
];

const workflowSteps = [
	{
		label: "01",
		title: "Bring in footage",
		copy: "Import raw clips, product images, voice notes, or a single prompt.",
		icon: Clapperboard,
	},
	{
		label: "02",
		title: "Generate assets",
		copy: "Create shots, narration, subtitles, backgrounds, and motion variations in context.",
		icon: Sparkles,
	},
	{
		label: "03",
		title: "Apply to timeline",
		copy: "Turn AI output into real clips, overlays, caption tracks, and audio layers with undo support.",
		icon: Layers3,
	},
	{
		label: "04",
		title: "Ship every format",
		copy: "Publish 9:16, 16:9, and square cuts from one project with reusable templates.",
		icon: WandSparkles,
	},
];

const providerGroups = [
	{
		title: "Video Models",
		stack: ["Kling", "Veo", "Wan", "Runway-ready adapters"],
	},
	{
		title: "Voice Stack",
		stack: ["ElevenLabs", "Voice cloning", "Dubbing pipelines"],
	},
	{
		title: "Asset Layer",
		stack: ["Image generation", "Background removal", "Stock + SFX search"],
	},
];

const productRows = [
	{
		title: "AI Timeline",
		copy: "Every generated result lands as an editable timeline object, not a detached file dump.",
		icon: Layers3,
	},
	{
		title: "Caption Studio",
		copy: "Word-level subtitles, highlighted karaoke styles, speaker-aware formatting, and instant presets.",
		icon: Captions,
	},
	{
		title: "Voice + Dubbing",
		copy: "Narration, cloned voices, multilingual audio, and clean replacement takes on separate tracks.",
		icon: Mic2,
	},
	{
		title: "Prompt Actions",
		copy: "Ask for scene variations, ad cuts, b-roll inserts, reframing, or brand-tailored visuals.",
		icon: Sparkles,
	},
];

export function Hero() {
	return (
		<div className="relative overflow-hidden bg-[#f3efe7] text-neutral-950">
			<div className="absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,#f7d58b_0%,rgba(247,213,139,0.35)_24%,rgba(243,239,231,0)_66%)]" />
			<div className="absolute right-[-10rem] top-28 h-80 w-80 rounded-full bg-[#f5b637]/20 blur-3xl" />
			<div className="absolute left-[-8rem] top-56 h-72 w-72 rounded-full bg-[#111111]/8 blur-3xl" />

			<div className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
				<section className="grid gap-10 pb-16 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14 lg:pb-24 lg:pt-16">
					<div className="max-w-3xl">
						<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-neutral-600 backdrop-blur">
							<Sparkles className="h-3.5 w-3.5 text-[#c77c02]" />
							AI video creation suite
						</div>
						<h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
							Build studio-grade video workflows with AI inside the timeline.
						</h1>
						<p className="mt-6 max-w-2xl text-base leading-7 text-neutral-700 sm:text-lg">
							OpenCut should feel less like a basic editor and more like a
							creative operating system: generate shots, clone voices, write
							captions, and assemble deliverables in one aligned workspace.
						</p>
						<div className="mt-8 flex flex-col gap-3 sm:flex-row">
							<Link href="/projects">
								<Button className="h-12 bg-neutral-950 px-6 text-base text-white hover:bg-neutral-800">
									Open the editor
									<ArrowRight className="size-4" />
								</Button>
							</Link>
							<Button
								variant="outline"
								className="h-12 border-black/15 bg-white/70 px-6 text-base backdrop-blur"
							>
								View AI workflow map
							</Button>
						</div>
						<div className="mt-10 grid gap-3 sm:grid-cols-3">
							{[
								["10x", "faster clip production"],
								["1", "workspace for generation to export"],
								["∞", "providers behind one interface"],
							].map(([value, label]) => (
								<div
									key={label}
									className="rounded-3xl border border-black/10 bg-white/65 p-4 backdrop-blur"
								>
									<div className="text-2xl font-semibold tracking-[-0.05em]">
										{value}
									</div>
									<div className="mt-1 text-sm text-neutral-600">{label}</div>
								</div>
							))}
						</div>
					</div>

					<div className="relative">
						<div className="rounded-[2rem] border border-black/10 bg-[#111111] p-4 text-white shadow-[0_30px_90px_rgba(17,17,17,0.22)]">
							<div className="rounded-[1.5rem] border border-white/10 bg-neutral-950 p-4">
								<div className="flex items-center justify-between border-b border-white/10 pb-4">
									<div>
										<p className="text-xs uppercase tracking-[0.24em] text-white/45">
											Session
										</p>
										<h2 className="mt-2 text-xl font-medium">
											Product launch cut
										</h2>
									</div>
									<div className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">
										Active AI tools
									</div>
								</div>

								<div className="grid gap-3 pt-4">
									<div className="rounded-[1.25rem] bg-white/[0.04] p-4">
										<div className="flex items-start justify-between gap-4">
											<div>
												<p className="text-sm text-white/50">Generate shot</p>
												<p className="mt-1 text-lg">“Minimal product hero, studio light, slow push-in”</p>
											</div>
											<div className="rounded-full bg-[#f5b637] px-2.5 py-1 text-xs font-medium text-black">
												Veo / Kling
											</div>
										</div>
									</div>

									<div className="grid gap-3 md:grid-cols-2">
										<div className="rounded-[1.25rem] bg-[#181818] p-4">
											<p className="text-sm text-white/50">Voice stack</p>
											<p className="mt-2 text-lg font-medium">ElevenLabs narration</p>
											<p className="mt-1 text-sm text-white/60">
												Brand voice, multilingual dub, timeline-ready audio layer
											</p>
										</div>
										<div className="rounded-[1.25rem] bg-[#181818] p-4">
											<p className="text-sm text-white/50">Caption engine</p>
											<p className="mt-2 text-lg font-medium">Transcript to captions</p>
											<p className="mt-1 text-sm text-white/60">
												Word highlights, style presets, hook-aware formatting
											</p>
										</div>
									</div>

									<div className="rounded-[1.25rem] bg-[#181818] p-4">
										<div className="mb-3 flex items-center justify-between text-sm text-white/50">
											<span>Timeline apply</span>
											<span>Auto draft</span>
										</div>
										<div className="space-y-2">
											{[
												"Intro scene generated",
												"Voiceover placed on track 2",
												"Captions styled and synced",
												"9:16 reframing suggested",
											].map((item) => (
												<div
													key={item}
													className="flex items-center gap-3 rounded-2xl bg-white/[0.04] px-3 py-2"
												>
													<div className="h-2 w-2 rounded-full bg-[#f5b637]" />
													<span className="text-sm">{item}</span>
												</div>
											))}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="grid gap-4 border-y border-black/10 py-6 text-sm text-neutral-600 sm:grid-cols-2 lg:grid-cols-4">
					{[
						"Prompt-to-video inside the editor",
						"Voice cloning and dubbing flows",
						"Caption automation for short-form",
						"Templates for ads, socials, and product demos",
					].map((item) => (
						<div key={item} className="flex items-center gap-3">
							<div className="h-2 w-2 rounded-full bg-[#c77c02]" />
							<span>{item}</span>
						</div>
					))}
				</section>

				<section className="py-16 sm:py-20">
					<div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
						<div className="max-w-2xl">
							<p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
								Sections
							</p>
							<h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
								Organize the product like an AI-native editing suite.
							</h2>
						</div>
						<p className="max-w-xl text-sm leading-6 text-neutral-600 sm:text-base">
							Instead of a single hero and generic copy, the homepage should
							clearly segment generation, editing, voice, and workflow value.
						</p>
					</div>

					<div className="grid gap-5 lg:grid-cols-3">
						{toolSections.map((section) => (
							<div
								key={section.title}
								className="rounded-[2rem] border border-black/10 bg-white/70 p-6 shadow-[0_20px_50px_rgba(17,17,17,0.06)] backdrop-blur"
							>
								<div className="mb-6 flex items-center justify-between">
									<h3 className="text-2xl font-semibold tracking-[-0.04em]">
										{section.title}
									</h3>
									<div className="rounded-full border border-black/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-neutral-500">
										Module
									</div>
								</div>
								<p className="text-sm leading-6 text-neutral-600">
									{section.description}
								</p>
								<div className="mt-6 space-y-2">
									{section.items.map((item) => (
										<div
											key={item}
											className="rounded-2xl border border-black/8 bg-black/[0.02] px-4 py-3 text-sm"
										>
											{item}
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</section>

				<section className="grid gap-6 py-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
					<div className="rounded-[2rem] border border-black/10 bg-neutral-950 p-7 text-white">
						<p className="text-xs uppercase tracking-[0.24em] text-white/45">
							Provider layer
						</p>
						<h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
							One product surface, multiple AI engines underneath.
						</h2>
						<p className="mt-4 text-sm leading-6 text-white/65">
							Users should ask for outcomes, not vendors. Generate, dub, reframe,
							extend, and caption from a single aligned interface.
						</p>
					</div>

					<div className="grid gap-4 md:grid-cols-3">
						{providerGroups.map((group) => (
							<div
								key={group.title}
								className="rounded-[2rem] border border-black/10 bg-white/70 p-6"
							>
								<h3 className="text-lg font-semibold">{group.title}</h3>
								<div className="mt-5 space-y-2">
									{group.stack.map((item) => (
										<div
											key={item}
											className="rounded-2xl bg-black/[0.03] px-4 py-3 text-sm text-neutral-700"
										>
											{item}
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</section>

				<section className="py-16 sm:py-20">
					<div className="mb-10 max-w-2xl">
						<p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
							Workflow
						</p>
						<h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
							Make the page explain how creation moves from prompt to export.
						</h2>
					</div>

					<div className="grid gap-4 lg:grid-cols-4">
						{workflowSteps.map((step) => {
							const Icon = step.icon;
							return (
								<div
									key={step.label}
									className="rounded-[2rem] border border-black/10 bg-white/70 p-6"
								>
									<div className="flex items-center justify-between">
										<div className="rounded-full border border-black/10 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-neutral-500">
											{step.label}
										</div>
										<Icon className="h-5 w-5 text-neutral-500" />
									</div>
									<h3 className="mt-10 text-xl font-semibold tracking-[-0.03em]">
										{step.title}
									</h3>
									<p className="mt-3 text-sm leading-6 text-neutral-600">
										{step.copy}
									</p>
								</div>
							);
						})}
					</div>
				</section>

				<section className="grid gap-4 pb-20 lg:grid-cols-2">
					{productRows.map((row) => {
						const Icon = row.icon;
						return (
							<div
								key={row.title}
								className="flex items-start gap-4 rounded-[2rem] border border-black/10 bg-white/70 p-6"
							>
								<div className="rounded-2xl bg-neutral-950 p-3 text-white">
									<Icon className="h-5 w-5" />
								</div>
								<div>
									<h3 className="text-xl font-semibold tracking-[-0.03em]">
										{row.title}
									</h3>
									<p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600">
										{row.copy}
									</p>
								</div>
							</div>
						);
					})}
				</section>
			</div>
		</div>
	);
}
