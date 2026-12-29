'use client';

import { format } from 'date-fns';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { ThoughtItem } from '../components/thoughts';
import {
	BLOG_CATEGORIES,
	type BlogCategory,
	isValidCategory,
} from './taxonomy';
import type { BlogPostSummary, SeriesSummary } from './utils';

type ActiveTab = 'all' | BlogCategory;

const PAGE_SIZE = 20;

interface BlogExplorerProps {
	posts: BlogPostSummary[];
	seriesList: SeriesSummary[];
}

export default function BlogExplorer({ posts, seriesList }: BlogExplorerProps) {
	const searchParams = useSearchParams();
	const rawCategory = searchParams.get('category') ?? '';
	const initialTab: ActiveTab = isValidCategory(rawCategory)
		? rawCategory
		: 'all';

	const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab);
	const [showSeriesPosts, setShowSeriesPosts] = useState(false);
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

	const categoryCounts = useMemo(() => {
		const counts = new Map<ActiveTab, number>([['all', posts.length]]);
		for (const post of posts) {
			const cat = post.metadata.category;
			counts.set(cat, (counts.get(cat) ?? 0) + 1);
		}
		return counts;
	}, [posts]);

	const filteredPosts = useMemo(
		() =>
			activeTab === 'all'
				? posts
				: posts.filter((post) => post.metadata.category === activeTab),
		[posts, activeTab],
	);

	const visibleSeries = useMemo(() => {
		if (activeTab === 'all') {
			return seriesList.filter((series) => series.featured);
		}
		return seriesList.filter((series) => series.category === activeTab);
	}, [seriesList, activeTab]);

	const visibleSeriesSlugs = useMemo(
		() => new Set(visibleSeries.map((series) => series.slug)),
		[visibleSeries],
	);

	const displayedPostsSource = useMemo(() => {
		if (showSeriesPosts || visibleSeriesSlugs.size === 0) {
			return filteredPosts;
		}
		return filteredPosts.filter(
			(post) => !post.series || !visibleSeriesSlugs.has(post.series.slug),
		);
	}, [filteredPosts, showSeriesPosts, visibleSeriesSlugs]);

	const displayedPosts = displayedPostsSource.slice(0, visibleCount);
	const remainingCount = displayedPostsSource.length - displayedPosts.length;

	const handleSelectTab = (tab: ActiveTab) => {
		setActiveTab(tab);
		setVisibleCount(PAGE_SIZE);
		const url = new URL(window.location.href);
		if (tab === 'all') {
			url.searchParams.delete('category');
		} else {
			url.searchParams.set('category', tab);
		}
		window.history.replaceState({}, '', url.toString());
	};

	const handleToggleSeriesPosts = () => {
		setShowSeriesPosts((prev) => !prev);
		setVisibleCount(PAGE_SIZE);
	};

	const tabs: Array<{ id: ActiveTab; label: string; count: number }> = [
		{ id: 'all', label: '全部', count: categoryCounts.get('all') ?? 0 },
		...BLOG_CATEGORIES.map((category) => ({
			id: category.id,
			label: category.label,
			count: categoryCounts.get(category.id) ?? 0,
		})),
	];

	const activeCategoryMeta =
		activeTab === 'all'
			? undefined
			: BLOG_CATEGORIES.find((cat) => cat.id === activeTab);

	return (
		<div className='space-y-10'>
			<div className='space-y-3'>
				<div
					role='tablist'
					aria-label='博客分类'
					className='flex flex-wrap gap-2 border-b border-gray-200 pb-4 dark:border-gray-800'
				>
					{tabs.map((tab) => {
						const isSelected = activeTab === tab.id;
						return (
							<button
								key={tab.id}
								type='button'
								role='tab'
								aria-selected={isSelected}
								onClick={() => handleSelectTab(tab.id)}
								className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
									isSelected
										? 'border-primary-500 bg-primary-500 text-white'
										: 'border-gray-300 text-gray-700 hover:border-primary-500 hover:text-primary-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-400 dark:hover:text-primary-400'
								}`}
							>
								<span>{tab.label}</span>
								<span
									className={`text-xs ${
										isSelected
											? 'text-white/85'
											: 'text-gray-500 dark:text-gray-400'
									}`}
								>
									{tab.count}
								</span>
							</button>
						);
					})}
				</div>
				{activeCategoryMeta && (
					<p className='text-sm text-gray-500 dark:text-gray-400'>
						{activeCategoryMeta.description}
					</p>
				)}
			</div>

			{visibleSeries.length > 0 && (
				<section aria-labelledby='series-heading' className='space-y-4'>
					<div className='flex items-baseline justify-between gap-4'>
						<h2
							id='series-heading'
							className='text-lg font-semibold text-black dark:text-white'
						>
							{activeTab === 'all' ? '核心系列专栏' : '相关系列专栏'}
						</h2>
						<span className='text-xs text-gray-500 dark:text-gray-400'>
							点击进入按章节顺序阅读
						</span>
					</div>
					<div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
						{visibleSeries.map((series) => (
							<Link
								key={series.slug}
								href={`/blog/series/${series.slug}`}
								className='group flex flex-col justify-between gap-3 rounded-xl border border-gray-200 p-4 transition-colors hover:border-primary-500 dark:border-gray-800 dark:hover:border-primary-400'
							>
								<div className='space-y-1.5'>
									<div className='flex items-center justify-between gap-3'>
										<h3 className='font-semibold text-black transition-colors group-hover:text-primary-500 dark:text-white dark:group-hover:text-primary-400'>
											{series.title}
										</h3>
										<span className='shrink-0 rounded-full bg-primary-500/10 px-2.5 py-0.5 text-xs font-medium text-primary-600 dark:text-primary-400'>
											共 {series.count} 篇
										</span>
									</div>
									<p className='line-clamp-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400'>
										{series.description}
									</p>
								</div>
								<div className='flex items-center justify-between text-xs text-gray-500 dark:text-gray-400'>
									<span>
										更新于{' '}
										{format(new Date(series.latestPublishedAt), 'yyyy-MM-dd')}
									</span>
									<span className='font-medium text-primary-500 group-hover:underline'>
										查看目录 →
									</span>
								</div>
							</Link>
						))}
					</div>
				</section>
			)}

			<section aria-labelledby='articles-heading' className='space-y-2'>
				<div className='flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3 dark:border-gray-800'>
					<div className='flex items-baseline gap-2.5'>
						<h2
							id='articles-heading'
							className='text-lg font-semibold text-black dark:text-white'
						>
							{showSeriesPosts ? '全部文章' : '单篇与论文精读'}
						</h2>
						<span className='text-xs text-gray-500 dark:text-gray-400'>
							{showSeriesPosts || visibleSeriesSlugs.size === 0
								? `共 ${filteredPosts.length} 篇`
								: `${displayedPostsSource.length} 篇独立文章（全部共 ${filteredPosts.length} 篇）`}
						</span>
					</div>
					{visibleSeriesSlugs.size > 0 && (
						<button
							type='button'
							onClick={handleToggleSeriesPosts}
							aria-pressed={showSeriesPosts}
							className='inline-flex items-center gap-1.5 rounded-full border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-400 dark:hover:text-primary-400'
						>
							{showSeriesPosts ? '隐藏上方系列' : '包含系列章节'}
						</button>
					)}
				</div>

				<ul>
					{displayedPosts.map((post, index) => (
						<ThoughtItem key={post.slug} post={post} index={index} />
					))}
				</ul>

				{remainingCount > 0 && (
					<div className='flex justify-center pt-6'>
						<button
							type='button'
							onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
							className='rounded-full border border-primary-500 px-6 py-2 text-sm font-medium text-primary-500 transition-colors hover:bg-primary-500 hover:text-white'
						>
							加载更多（还有 {remainingCount} 篇）
						</button>
					</div>
				)}
			</section>
		</div>
	);
}
