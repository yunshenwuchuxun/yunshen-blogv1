import Image from 'next/image';
import Link from 'next/link';
import { BilibiliIcon } from '../components/layouts/icons/bilibili-icon';
import { GithubIcon } from '../components/layouts/icons/github-icon';
import { LinuxDoIcon } from '../components/layouts/icons/linuxdo-icon';
import { MailIcon } from '../components/layouts/icons/mail-icon';

const profileItems = [
	{ label: '所在地', value: '中国 · 成都' },
	{ label: '语言', value: '中文 / English' },
	{ label: '关注方向', value: '大模型训练、Agentic RL、多模态与 AI 工程化' },
	{ label: '常用栈', value: 'Python、PyTorch、TypeScript、Next.js、Go' },
];

const currentWork = [
	'大模型训练与 Agentic RL 相关研究及实验复现',
	'参与开发和维护 Ofox 系列产品（Agent 工作台、多模态画布、桌面端与文档站）',
	'迭代 Smart Drawio、latex-paper-skills 等开源项目与 Agent Skills',
	'在博客持续整理 100+ 篇论文精读与工程实践复盘',
];

const featuredProjects = [
	{
		title: 'Ofox Agent',
		href: '/projects/ofox-agent',
		description: '在线 AI Agent 工作台，一句话产出 PPT、报告、表格与网页代码',
	},
	{
		title: 'Ofox Design',
		href: '/projects/ofox-design',
		description: '多模型图像/视频创作台，带节点画布与图上编辑',
	},
	{
		title: 'Ofox Desktop',
		href: '/projects/ofox-desktop',
		description: '统一管理 18 个 AI 工具配置、会话、资源与用量的桌面应用',
	},
	{
		title: 'Smart Drawio',
		href: '/projects/smart-drawio',
		description: '365 Stars · 从 Web 到 Skill/MCP 的可编辑 Draw.io 图表工具',
	},
];

const blogHistory = [
	{
		date: '2026.12.30',
		text: '改造为 Next.js 静态导出并上线至 yunshen.online（GitHub Actions 增量自动部署、Certbot 自动续期 HTTPS、默认亮色主题，已累计 115 篇文章），保留原站点同步更新',
	},
	{
		date: '2026.02.01',
		text: '博客正式上线，基于 Next.js 16 + React 19 + Tailwind CSS v4 构建，使用 MDX 编写内容，部署于 Vercel',
	},
];

export default function AboutTitle() {
	return (
		<article className='mx-auto max-w-2xl'>
			{/* Profile Image */}
			<div className='mb-8 flex justify-center'>
				<div className='h-32 w-32 overflow-hidden rounded-full ring-2 ring-neutral-200 dark:ring-neutral-700'>
					<Image
						src='/static/images/avatar.webp'
						alt='Yun'
						width={128}
						height={128}
						className='h-full w-full object-cover'
						priority
						unoptimized
					/>
				</div>
			</div>

			{/* Greeting & Introduction */}
			<section className='mb-8 text-center'>
				<h1 className='mb-4 text-2xl font-bold tracking-tight md:text-3xl'>
					你好，我是 Yun
				</h1>
				<p className='leading-relaxed text-neutral-700 dark:text-neutral-300'>
					电子科技大学人工智能方向硕士研究生。平时研究大模型与 Agent，
					也做一些自己会用的 AI 产品和开源工具。
				</p>
			</section>

			{/* Social Links */}
			<div className='mb-12 flex justify-center gap-3'>
				<a
					href='https://github.com/yunshenwuchuxun'
					target='_blank'
					rel='noreferrer'
					aria-label='GitHub'
					className='transition-transform hover:scale-110'
				>
					<GithubIcon size={22} />
				</a>
				<a
					href='https://space.bilibili.com/1607409698'
					target='_blank'
					rel='noreferrer'
					aria-label='Bilibili'
					className='transition-transform hover:scale-110'
				>
					<BilibiliIcon size={22} />
				</a>
				<a
					href='https://linux.do/u/yunshen123/summary'
					target='_blank'
					rel='noreferrer'
					aria-label='Linux DO'
					className='transition-transform hover:scale-110'
				>
					<LinuxDoIcon size={22} />
				</a>
				<a
					href='mailto:yunshen123456@qq.com'
					aria-label='Email'
					className='transition-transform hover:scale-110'
				>
					<MailIcon size={22} />
				</a>
			</div>

			{/* Profile Grid */}
			<section className='mb-10'>
				<h2 className='mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400'>
					基本信息
				</h2>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
					{profileItems.map((item) => (
						<div
							key={item.label}
							className='rounded-xl border border-neutral-200/80 p-4 dark:border-neutral-800'
						>
							<div className='mb-1 text-xs font-medium text-neutral-500 dark:text-neutral-400'>
								{item.label}
							</div>
							<div className='text-sm leading-relaxed text-neutral-800 dark:text-neutral-200'>
								{item.value}
							</div>
						</div>
					))}
				</div>
			</section>

			{/* Current Work */}
			<section className='mb-10'>
				<h2 className='mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400'>
					最近在做
				</h2>
				<ul className='space-y-3 text-neutral-700 dark:text-neutral-300'>
					{currentWork.map((item) => (
						<li key={item} className='flex items-start gap-2.5'>
							<span className='select-none text-neutral-400'>•</span>
							<span className='leading-relaxed'>{item}</span>
						</li>
					))}
				</ul>
			</section>

			{/* Featured Projects */}
			<section className='mb-10'>
				<h2 className='mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400'>
					代表项目
				</h2>
				<div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
					{featuredProjects.map((project) => (
						<Link
							key={project.href}
							href={project.href}
							className='group rounded-xl border border-neutral-200/80 p-4 transition-colors hover:border-primary-400 dark:border-neutral-800 dark:hover:border-primary-500'
						>
							<div className='mb-1.5 flex items-center justify-between font-semibold text-neutral-900 group-hover:text-primary-500 dark:text-neutral-100 dark:group-hover:text-primary-400'>
								<span>{project.title}</span>
								<span
									aria-hidden='true'
									className='text-xs text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary-500'
								>
									&#8599;
								</span>
							</div>
							<p className='text-xs leading-relaxed text-neutral-600 dark:text-neutral-400'>
								{project.description}
							</p>
						</Link>
					))}
				</div>
				<div className='mt-4 flex flex-wrap gap-5 text-sm'>
					<Link
						href='/projects'
						className='text-neutral-600 underline-magical hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
					>
						查看全部项目 →
					</Link>
					<Link
						href='/blog'
						className='text-neutral-600 underline-magical hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
					>
						阅读全部文章 →
					</Link>
				</div>
			</section>

			{/* Blog History */}
			<section>
				<h2 className='mb-4 text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400'>
					站点记录
				</h2>
				<ul className='space-y-3 text-neutral-700 dark:text-neutral-300'>
					{blogHistory.map((entry) => (
						<li key={entry.date} className='flex items-start gap-2.5'>
							<span className='select-none text-neutral-400'>•</span>
							<span className='leading-relaxed'>
								<strong className='font-semibold text-neutral-900 dark:text-neutral-100'>
									{entry.date}：
								</strong>
								{entry.text}
							</span>
						</li>
					))}
				</ul>
			</section>
		</article>
	);
}
