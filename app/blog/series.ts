import type { BlogCategory } from './taxonomy';

export interface BlogSeries {
	slug: string;
	title: string;
	description: string;
	category: BlogCategory;
	featured: boolean;
	slugs: readonly string[];
}

// Keep the reading order explicit for each curated series.
export const readingSeries: readonly BlogSeries[] = [
	{
		slug: 'agentic-rl',
		title: 'Agentic RL 实验笔记',
		description:
			'从 GRPO、GSPO、DAPO 到多轮工具调用与在线蒸馏，16 篇端到端强化学习复现与踩坑复盘。',
		category: 'rl',
		featured: true,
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
	{
		slug: 'cs336',
		title: 'CS336 从零构建大模型',
		description:
			'Stanford CS336 完整讲义与 5 次作业实战：分词器、Transformer、FlashAttention、分布式训练、Scaling Laws 与 RLVR。',
		category: 'post-training',
		featured: true,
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
		slug: 'pokemon-qwen-finetuning',
		title: 'Pokemon Qwen 微调实战',
		description:
			'从爬虫清洗、QLoRA + Modal 训练、评估退化定位到 DPO 偏好优化的完整后训练闭环。',
		category: 'post-training',
		featured: true,
		slugs: [
			'sft-data-engineering',
			'sft-training-qlora-modal',
			'sft-eval-v2-data-fixes',
			'dpo-v1-preference-optimization',
		],
	},
	{
		slug: 'pokemon-agent-runtime',
		title: 'Pokemon Agent Runtime',
		description:
			'多轮 Agent 应用的工程底座拆解：请求生命周期、RAG 主链、LangGraph 编排、配置热切换与 Docker 部署。',
		category: 'agent-harness',
		featured: true,
		slugs: [
			'pokemon-chat-overview',
			'pokemon-chat-request-lifecycle',
			'pokemon-chat-rag-mainline',
			'pokemon-chat-agent-orchestration',
			'pokemon-chat-config-hot-reload',
			'pokemon-chat-docker-architecture',
			'pokemon-chat-langgraph-engineering',
			'pokemon-chat-knowledge-base-rag-pipeline',
		],
	},
	{
		slug: 'claude-code-architecture',
		title: 'Claude Code 架构解析',
		description:
			'深度拆解 Claude Code 的记忆系统、工具边界设计、上下文经济学与权限审批机制。',
		category: 'agent-harness',
		featured: true,
		slugs: [
			'claude-code-memory',
			'claude-code-tool-design',
			'claude-code-context-economics',
			'claude-code-permissions',
		],
	},
	{
		slug: 'yolo-evolution',
		title: 'YOLO 演进详解',
		description:
			'从 YOLOv1 到 YOLOv8：实时目标检测框架的结构演进与工程化里程碑。',
		category: 'papers',
		featured: false,
		slugs: ['yolov1', 'yolov2', 'yolov3', 'yolov4', 'yolov5', 'yolov8'],
	},
];

export const seriesBySlug = new Map<string, BlogSeries>(
	readingSeries.flatMap((series) =>
		series.slugs.map((slug) => [slug, series] as const),
	),
);

export const seriesById = new Map<string, BlogSeries>(
	readingSeries.map((series) => [series.slug, series]),
);

export const LEGACY_TAG_TO_SERIES: Record<string, string> = {
	CS336: 'cs336',
	'Agentic RL': 'agentic-rl',
};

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
		if (shown.has(series.slug)) continue;
		shown.add(series.slug);
		for (const slug of series.slugs) {
			const chapter = bySlug.get(slug);
			if (chapter) ordered.push(chapter);
		}
	}
	return ordered;
}
