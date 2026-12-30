export interface ProjectShowcase {
	metrics: { value: string; label: string; url?: string; context: string }[];
	dataNote: string;
	advantages: { title: string; description: string }[];
	listings: { label: string; url: string }[];
}

// Public source snapshots. Keep the date and measurement scope with each metric.
export const projectShowcases: Record<string, ProjectShowcase> = {
	'smart-drawio': {
		metrics: [
			{
				value: '365',
				label: 'GitHub Stars',
				url: 'https://github.com/yunshenwuchuxun/smart-drawio-next',
				context: 'GitHub 公开仓库数据，365 Stars，核验于 2026-12-17',
			},
			{
				value: '48',
				label: 'GitHub Forks',
				url: 'https://github.com/yunshenwuchuxun/smart-drawio-next/forks',
				context: 'GitHub 公开仓库数据，48 Forks，核验于 2026-12-17',
			},
			{
				value: '5',
				label: 'MCP Tools',
				url: 'https://github.com/yunshenwuchuxun/smart-drawio-next/blob/main/packages/mcp/README.md',
				context:
					'生成、校验、保守修复、样式处理与选项发现；local stdio MCP v0.1.0',
			},
		],
		dataNote:
			'公开数据快照 · 2026.12.17 · MCP npm 包截至 12.16 累计下载 726 次（含重复下载）',
		advantages: [
			{
				title: '三种入口，同一份可编辑图表',
				description:
					'Web 与 MCP 共享绘图核心，独立 Skill 复用 Agent 模型；三种入口都围绕可编辑的 Draw.io XML 组织生成、编辑与处理。',
			},
			{
				title: '把图表当作工程对象',
				description:
					'结构校验覆盖 ID、parent 与引用，配合保守修复、布局整理和样式包，让生成后的图表可以继续检查与迭代。',
			},
			{
				title: '按任务组合模型与本地工具',
				description:
					'Skill 复用 Agent 的模型；MCP 的校验、修复、样式和选项查询在本地运行，生成工具再按需调用配置的模型 API。',
			},
		],
		listings: [
			{
				label: 'MCP Registry',
				url: 'https://registry.modelcontextprotocol.io/v0.1/servers/io.github.yunshenwuchuxun%2Fsmart-drawio/versions/0.1.0',
			},
			{
				label: 'npm · MCP Server',
				url: 'https://www.npmjs.com/package/@yunshenwuchuxun/smart-drawio-mcp',
			},
			{
				label: 'Skill & MCP Release',
				url: 'https://github.com/yunshenwuchuxun/smart-drawio-next/releases/tag/tools-v0.1.0',
			},
		],
	},
	'latex-paper-skills': {
		metrics: [
			{
				value: '287',
				label: 'GitHub Stars',
				url: 'https://github.com/yunshenwuchuxun/latex-paper-skills',
				context: 'GitHub 公开仓库数据，287 Stars、25 Forks，核验于 2026-12-17',
			},
			{
				value: '2,712',
				label: 'npm 累计下载',
				url: 'https://api.npmjs.org/downloads/point/2026-10-14:2026-12-16/latex-paper-skills',
				context: '安装器自 2026-10-14 发布至 2026-12-16 累计下载 2,712 次',
			},
			{
				value: '8',
				label: '完整科研工作流',
				url: 'https://github.com/yunshenwuchuxun/latex-paper-skills/blob/main/README.zh-CN.md',
				context: '1 个完整 Skill 入口包含 8 个源工作流，以及共享脚本和模板',
			},
		],
		dataNote:
			'公开数据快照 · 2026.12.17 · npm 累计至 12.16 · GitHub 同期 25 Forks',
		advantages: [
			{
				title: '把研究过程做成工作流',
				description:
					'用计划审批、Issues CSV 和结果状态组织任务，把贡献、证据、实验、引用与编译放在同一个可追踪的论文工程中。',
			},
			{
				title: '一次安装，保留共享依赖',
				description:
					'完整 bundle 同时分发 8 个工作流、_shared、脚本和模板，减少拆开安装源目录造成的依赖缺失，支持 Codex 与 Claude Code。',
			},
			{
				title: '用完整案例呈现交付',
				description:
					'公开 PEFT 综述与入流预测实证两套案例，展示计划、文献、真实结果、BibTeX、LaTeX 源码和 PDF 如何衔接。',
			},
		],
		listings: [
			{
				label: 'Skills.sh',
				url: 'https://skills.sh/yunshenwuchuxun/latex-paper-skills/latex-paper-skills',
			},
			{
				label: 'npm · Skill 安装器',
				url: 'https://www.npmjs.com/package/latex-paper-skills',
			},
			{
				label: 'ClawHub',
				url: 'https://clawhub.ai/yunshenwuchuxun/plugins/latex-paper-skills',
			},
			{
				label: 'LobeHub',
				url: 'https://lobehub.com/skills/yunshenwuchuxun-latex-paper-skills',
			},
		],
	},
	'ofox-desktop': {
		metrics: [
			{
				value: '400+',
				label: 'OAuth 授权用户',
				context: 'Ofox Desktop OAuth 授权登录用户数已超 400，统计于 2026-12-29',
			},
			{
				value: '18',
				label: '可接入 AI 工具',
				url: 'https://github.com/ofoxai/ofox-desktop/blob/main/docs/agent-wiring.md',
				context:
					'10 个核心全功能工具（接入/会话/用量/MCP/Skills）+ 8 个扩展绑定工具，核验于 2026-12-29',
			},
			{
				value: '2',
				label: '桌面平台',
				url: 'https://ofox.ai/zh/desktop#desktop-install',
				context: 'macOS Apple Silicon 与 Windows x64',
			},
		],
		dataNote:
			'当前发布版 v1.5.7 · OAuth 授权用户 400+ · 10 个核心工具支持会话/用量/MCP/Skills，另 8 个支持原生接入 · 核验于 2026.12.29',
		advantages: [
			{
				title: '打通多工具配置',
				description:
					'接入 18 个 AI 工具，自动发现客户端、管理工具专属 Key、写入原生配置，支持冲突检查、批量解绑与保留数据的卸载。',
			},
			{
				title: '连接工作上下文',
				description:
					'跨工具整理本地会话，按来源能力搜索、导出与续聊；指令、MCP 和 Skills 集中维护、按需分发。',
			},
			{
				title: '交付完整产品体验',
				description:
					'从双平台安装、签名校验更新，到多模态助手、视频导演、PPT 生成与用量分析，都在一个桌面端里完成。',
			},
		],
		listings: [],
	},
	'ofox-design': {
		metrics: [
			{
				value: '39',
				label: '图像与视频模型',
				context:
					'24 款图像模型（Google / OpenAI / 火山引擎 / 阿里百炼 / 微软）+ 15 款视频模型（Seedance / 通义万相 / HappyWan / MiniMax 海螺）',
			},
			{
				value: '16',
				label: '最高参考图与 GIF 帧数',
				context:
					'GPT Image 2.6 支持最多 16 张静态参考图与自定义 2–16 帧 GIF 动图；视频支持图/视/音混合参考',
			},
			{
				value: '4',
				label: '全站多语言',
				context:
					'简体中文、English、日本語、Русский 四语 SSR 自动判定与实时切换',
			},
		],
		dataNote:
			'线上运行（d.ofox.ai）· 节点画布 + 39 款模型 · Next.js 16 + Go + PostgreSQL + Valkey + R2 / Workers · 2026.12.29',
		advantages: [
			{
				title: '画布上直接做多步迭代',
				description:
					'从单图生成延伸到节点画布，支持局部重绘、扩图、去背景、首帧转视频与版本并排对比，每步产物都保留来源关系。',
			},
			{
				title: '模型规则与计价一处维护',
				description:
					'39 款模型的尺寸、参考图上限和视频费率由后端 profile 统一派生，避免前后端漂移，高价视频提交前先做余额校验与二次确认。',
			},
			{
				title: '媒体直出与边缘鉴权',
				description:
					'公开封面走 CDN，私有图经 Cloudflare Worker Ed25519 验签后回源 R2 并支持 KV 秒级吊销，应用服务器不中转媒体流量。',
			},
		],
		listings: [],
	},
	'ofox-skills': {
		metrics: [
			{
				value: '3,481',
				label: 'npm 累计下载',
				url: 'https://api.npmjs.org/downloads/point/2026-09-07:2026-12-16/ofox-skills',
				context:
					'ofox-skills 安装器自 2026-09-07 发布至 2026-12-16 累计下载 3,481 次',
			},
			{
				value: '498',
				label: 'Skills.sh 累计安装',
				url: 'https://skills.sh/ofoxai/skills',
				context:
					'Skills.sh 仓库目录的累计安装次数，含开发辅助技能，核验于 2026-12-17',
			},
			{
				value: '3',
				label: '技能平台收录',
				url: 'https://ofox.ai/docs/integrations/claude-code/skills',
				context:
					'Skills.sh、ClawHub、Skills Directory 均有公开技能条目；见下方收录链接',
			},
		],
		dataNote:
			'公开数据快照 · 2026.12.17（npm 累计至 12.16，Skills.sh 按整个仓库统计）',
		advantages: [
			{
				title: '从场景编排到交付',
				description:
					'把创作 brief、参数校验、执行和结果保存连成工作流，场景技能共享稳定的图片与视频执行层。',
			},
			{
				title: '费用与结果可追踪',
				description:
					'dry-run 先估价再执行；视频附任务、提示词、参数和实际费用记录，让创作过程可以回看。',
			},
			{
				title: '解决跨 Agent 分发',
				description:
					'完整安装同步场景与 core 依赖，doctor 检查技能是否可见，减少“装了但用不了”的断点。',
			},
		],
		listings: [
			{ label: 'Skills.sh', url: 'https://skills.sh/ofoxai/skills' },
			{
				label: 'ClawHub',
				url: 'https://clawhub.ai/ofoxai/skills/seedance-product-video',
			},
			{
				label: 'Skills Directory',
				url: 'https://www.skillsdirectory.com/authors/ofoxai',
			},
		],
	},
	'ofox-docs': {
		metrics: [
			{
				value: '10',
				label: '完整支持语言',
				url: 'https://ofox.ai/zh/docs',
				context:
					'en / zh / zh-TW / ja / ko / ru / es / fr / de / pt 十种语言，构建期强制校验界面词条一致',
			},
			{
				value: '1,360',
				label: '本地化文档页',
				url: 'https://ofox.ai/zh/docs/integrations',
				context:
					'每种语言 136 篇 MDX（开发指南 66、工具集成 37、API 参考 31、更新日志与首页），共 1,360 篇',
			},
			{
				value: '12 MiB',
				label: '裁剪后 Worker 体积',
				context:
					'构建后用 Acorn AST 剥离 10 语 MDX 正文模块（~33 MB → ~12 MiB），不随文档页数增长',
			},
		],
		dataNote:
			'线上运行（ofox.ai/zh/docs）· Next.js 16 + Nextra 4 + OpenNext Cloudflare Workers + Pagefind · 2026.12.30',
		advantages: [
			{
				title: '预渲染静态直出，不唤醒 Worker',
				description:
					'构建后把预渲染 HTML/RSC 导出到 /__s/ 静态目录，命中直接由 Cloudflare Static Assets 返回，绕开冷启动。',
			},
			{
				title: '把 MDX 正文剥出 Worker',
				description:
					'用 Acorn 解析 Turbopack 产物，将 1,360 个 MDX 正文模块替换为空壳，Worker 从逼近 64 MiB 上限降到约 12 MiB。',
			},
			{
				title: '面向开发者与 AI Agent 的双读体验',
				description:
					'支持 10 语 Pagefind 全文检索与单页 Copy Markdown，同时在构建期自动生成 llms.txt 与 llms-full.txt。',
			},
		],
		listings: [],
	},
};
