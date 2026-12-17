// Some lecture slugs predate the CS336 prefix. Keep the reading order explicit.
export const readingSeries = [
	{
		tag: 'CS336',
		slugs: [
			'cs336-tokenizer',
			'cs336-pytorch-resource-accounting',
			'cs336-transformer-architecture-variants',
			'cs336-mixture-of-experts',
			'cs336-gpu-optimization',
			'cs336-gpu-high-performance-programming',
			'cs336-distributed-training',
			'scaling-laws',
			'llm-inference',
			'llm-evaluation',
			'data-engineering',
			'training-pipeline',
			'rlvr',
			'cs336-assignment1-code-walkthrough',
			'cs336-assignment1-experiments',
			'cs336-assignment2-experiments',
			'cs336-assignment2-flashattention',
			'cs336-assignment2-distributed',
			'cs336-assignment3-scaling',
			'cs336-assignment4-data',
			'cs336-assignment4-experiments',
			'cs336-assignment5-grpo',
			'cs336-assignment5-experiments',
		],
	},
	{
		tag: 'Agentic RL',
		slugs: [
			'agentic-rl',
			'agentic-rl-grpo',
			'agentic-rl-gspo',
			'agentic-rl-dapo',
			'agentic-rl-search-r1',
			'agentic-rl-retool',
			'agentic-rl-pytrio-jev',
			'agentic-rl-tournament-grpo',
			'agentic-rl-general-opd',
			'agentic-rl-opsd',
			'agentic-rl-medical-opd',
			'agentic-rl-alfworld',
			'agentic-rl-tempo',
			'agentic-rl-agentopsd',
			'agentic-rl-vision-grpo',
			'agentic-rl-spec-o3',
		],
	},
];

export const seriesBySlug = new Map(
	readingSeries.flatMap((series) =>
		series.slugs.map((slug) => [slug, series] as const),
	),
);

// Keep each series at its newest visible post. Only include posts in this view.
export function inReadingOrder<T extends { slug: string }>(posts: T[]): T[] {
	const bySlug = new Map(posts.map((post) => [post.slug, post]));
	const shown = new Set<string>();
	const ordered: T[] = [];
	for (const post of posts) {
		const series = seriesBySlug.get(post.slug);
		if (!series) {
			ordered.push(post);
			continue;
		}
		if (shown.has(series.tag)) continue;
		shown.add(series.tag);
		for (const slug of series.slugs) {
			const chapter = bySlug.get(slug);
			if (chapter) ordered.push(chapter);
		}
	}
	return ordered;
}
