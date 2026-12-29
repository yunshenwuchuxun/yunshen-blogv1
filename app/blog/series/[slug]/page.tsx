import classNames from 'classnames';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BackNavigation from '../../../components/layouts/back-navigation';
import PageContainer from '../../../components/layouts/page-container';
import { Thoughts } from '../../../components/thoughts';
import { merryWeather } from '../../../fonts';
import { createPageMetadata } from '../../../lib/seo';
import { readingSeries, seriesById } from '../../series';
import { CATEGORY_MAP } from '../../taxonomy';
import { getPostsBySeries, toPostSummary } from '../../utils';

export const dynamicParams = false;

export function generateStaticParams() {
	return readingSeries.map((series) => ({ slug: series.slug }));
}

export async function generateMetadata(props: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const params = await props.params;
	const series = seriesById.get(params.slug);
	if (!series) {
		notFound();
	}

	return createPageMetadata({
		path: `/blog/series/${encodeURIComponent(series.slug)}`,
		title: `${series.title} - Series`,
		description: series.description,
	});
}

export default async function SeriesPage(props: {
	params: Promise<{ slug: string }>;
}) {
	const params = await props.params;
	const series = seriesById.get(params.slug);
	if (!series) {
		notFound();
	}

	const chapters = getPostsBySeries(series.slug).map(toPostSummary);
	const category = CATEGORY_MAP.get(series.category);

	return (
		<PageContainer>
			<BackNavigation href='/blog' label='Blog' />
			<header className='mb-8 space-y-4'>
				<div className='flex flex-wrap items-center gap-2 text-xs'>
					<span className='inline-flex items-center rounded-full border border-primary-500/30 bg-primary-500/10 px-2.5 py-0.5 font-medium text-primary-600 dark:text-primary-400'>
						系列专栏
					</span>
					{category && (
						<Link
							href={`/blog?category=${category.id}`}
							className='inline-flex items-center rounded-full border border-gray-300 px-2.5 py-0.5 font-medium text-gray-600 transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-400 dark:hover:text-primary-400'
						>
							{category.label}
						</Link>
					)}
					<span className='text-gray-500 dark:text-gray-400'>
						共 {chapters.length} 篇 · 按推荐阅读顺序排列
					</span>
				</div>
				<h1
					className={classNames(
						'text-3xl font-bold tracking-tight text-black dark:text-white md:text-4xl',
						merryWeather.className,
					)}
				>
					{series.title}
				</h1>
				<p className='max-w-3xl text-base leading-7 text-gray-600 dark:text-gray-400'>
					{series.description}
				</p>
			</header>
			<Thoughts posts={chapters} showChapterNumbers hideSeriesBadge />
		</PageContainer>
	);
}
