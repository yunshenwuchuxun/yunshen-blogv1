export type BlogCategory = 'agent-harness' | 'post-training' | 'rl' | 'papers';

export interface CategoryMeta {
	id: BlogCategory;
	label: string;
	description: string;
}

export const BLOG_CATEGORIES: readonly CategoryMeta[] = [
	{
		id: 'agent-harness',
		label: 'Agent & Harness',
		description:
			'AI Agent 架构、Harness 工程底座、上下文与工具系统、RAG 与工作流编排',
	},
	{
		id: 'post-training',
		label: 'Post-Training & LLM',
		description:
			'后训练微调（SFT / QLoRA / DPO）、大模型从零构建、数据与系统优化',
	},
	{
		id: 'rl',
		label: 'RL & Agentic RL',
		description:
			'强化学习算法（PPO / GRPO / DAPO / RLVR）、多轮工具智能体与在线蒸馏实验',
	},
	{
		id: 'papers',
		label: '论文精读',
		description: 'CV、视频理解、多模态、Transformer 与经典深度学习论文拆解',
	},
];

export const CATEGORY_MAP = new Map(BLOG_CATEGORIES.map((c) => [c.id, c]));

export function isValidCategory(value: string): value is BlogCategory {
	return CATEGORY_MAP.has(value as BlogCategory);
}

export const TAG_GROUPS = [
	{
		title: 'Agent & Harness',
		description: '智能体架构、Harness 工程底座、检索增强与工作流编排。',
		tags: ['Agent', 'Harness', 'RAG', 'LangGraph'],
	},
	{
		title: 'Post-Training & RL',
		description: '强化学习、监督微调、参数高效微调、蒸馏、训练与评测闭环。',
		tags: ['RL', 'SFT', 'PEFT', 'Distillation', 'Evaluation', 'Training'],
	},
	{
		title: 'Systems & Infra',
		description: 'GPU 算子与并行优化、PyTorch 实现与容器基础设施。',
		tags: ['GPU', 'PyTorch', 'Infra'],
	},
	{
		title: 'Model & Domains',
		description: '核心模型架构与视觉、语言、多模态领域基础。',
		tags: ['Transformer', 'Multimodal', 'CV', 'NLP'],
	},
] as const;

export const ALLOWED_TAGS: ReadonlySet<string> = new Set(
	TAG_GROUPS.flatMap((group) => group.tags),
);
