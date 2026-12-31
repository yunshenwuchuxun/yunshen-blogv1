import classNames from 'classnames';
import { merryWeather } from '../../fonts';
import Footer from '../layouts/footer/footer';
import SplashCursor from '../splash-cursor';
import ArrowDown from './arrow-down';

export default function Hero() {
	return (
		<main className='relative min-h-svh w-screen overflow-hidden'>
			<SplashCursor
				containerClassName='min-h-svh w-screen'
				usePrimaryColors={true}
			>
				<div
					className={classNames(
						'relative min-h-svh md:block flex flex-col',
						merryWeather.className,
					)}
				>
					<div className='md:absolute md:top-[20%] max-w-4xl flex-col space-y-8 md:space-y-10 justify-center px-8 md:px-24 lg:ml-14 flex-1 flex md:flex-none pt-28 md:pt-0 pb-8 md:pb-0'>
						<header className='space-y-3'>
							<h1 className='text-3xl font-bold md:text-5xl tracking-tight'>
								我是 Yun Shen
							</h1>
							<p className='text-lg md:text-xl text-neutral-600 dark:text-neutral-400'>
								UESTC 研究生，平时写代码、做 AI 应用和开源工具。
							</p>
						</header>
						<section className='relative z-10 space-y-6'>
							<div>
								<h2 className='text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-500 mb-3'>
									这里有什么
								</h2>
								<p className='text-base leading-relaxed text-justify text-neutral-700 dark:text-neutral-300'>
									放着 100
									多篇论文笔记和工程复盘，也整理了我做过和正在维护的项目——从
									Agent 工作台、多模态画布到桌面端与开源工具。
								</p>
							</div>
							<div>
								<h2 className='text-sm font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-500 mb-3'>
									近况
								</h2>
								<p className='text-base leading-relaxed text-justify text-neutral-700 dark:text-neutral-300'>
									关注大模型训练、Agentic RL 和 AI
									工程化落地，有想聊的或发现文章有误，欢迎邮件联系。
								</p>
							</div>
						</section>
					</div>
					<div className='md:absolute md:bottom-20 left-0 right-0 z-10 pb-10 md:pb-0'>
						<Footer variant='hero' />
					</div>
					<ArrowDown />
				</div>
			</SplashCursor>
		</main>
	);
}
