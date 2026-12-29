import Link from 'next/link';
import { inReadingOrder, seriesBySlug } from '../series';
import type { BlogPost } from '../utils';

function ChapterLink({
	post,
	direction,
}: {
	post: BlogPost;
	direction: 'prev' | 'next';
}) {
	const next = direction === 'next';

	return (
		<Link
			href={`/blog/${post.slug}`}
			rel={direction}
			className={`group flex min-w-0 flex-1 flex-col gap-2 rounded-xl border border-neutral-200 p-4 transition-colors hover:border-primary-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 dark:border-neutral-800 dark:hover:border-primary-400 ${next ? 'items-end text-right' : 'items-start'}`}
		>
			<span
				className={`flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 ${next ? 'flex-row-reverse' : ''}`}
			>
				<svg
					aria-hidden='true'
					width='18'
					height='18'
					viewBox='0 0 24 24'
					fill='none'
					stroke='currentColor'
					strokeWidth='1.8'
					strokeLinecap='round'
					strokeLinejoin='round'
					className={next ? 'rotate-180' : ''}
				>
					<path d='M20 12H4m7-7-7 7 7 7' />
				</svg>
				{next ? '下一篇' : '上一篇'}
			</span>
			<span className='text-pretty text-sm leading-6 font-medium text-neutral-800 group-hover:text-primary-600 sm:text-base dark:text-neutral-200 dark:group-hover:text-primary-400'>
				{post.metadata.title}
			</span>
		</Link>
	);
}

export default function SeriesNavigation({
	slug,
	posts,
}: {
	slug: string;
	posts: BlogPost[];
}) {
	const series = seriesBySlug.get(slug);
	if (!series) return null;

	const chapters = inReadingOrder(
		posts.filter((post) => seriesBySlug.get(post.slug) === series),
	);
	const index = chapters.findIndex((post) => post.slug === slug);
	const previous = chapters[index - 1];
	const next = chapters[index + 1];

	return (
		<nav
			aria-label={`${series.title} 系列阅读`}
			className='mt-8 border-t border-neutral-200 pt-4 dark:border-neutral-800'
		>
			<div className='mb-3 flex flex-wrap items-center justify-between gap-x-4'>
				<div className='flex items-baseline gap-2'>
					<span className='text-lg font-semibold'>{series.title}</span>
					<span className='text-sm text-neutral-500 dark:text-neutral-400'>
						第 {index + 1} / {chapters.length} 篇
					</span>
				</div>
				<Link
					href={`/blog/series/${series.slug}`}
					className='inline-flex min-h-11 items-center gap-2 rounded text-sm font-medium text-primary-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500 dark:text-primary-400'
				>
					<svg
						aria-hidden='true'
						width='18'
						height='18'
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='1.8'
						strokeLinecap='round'
					>
						<path d='M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5' />
					</svg>
					系列目录
				</Link>
			</div>
			<div className='flex flex-col gap-3 sm:flex-row'>
				{previous && <ChapterLink post={previous} direction='prev' />}
				{next && <ChapterLink post={next} direction='next' />}
			</div>
		</nav>
	);
}
