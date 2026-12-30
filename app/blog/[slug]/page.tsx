import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import BackNavigation from '../../components/layouts/back-navigation';
import { TagBadge } from '../../components/tag-badge';
import { createPageMetadata } from '../../lib/seo';
import { absoluteUrl } from '../../lib/site';
import { CATEGORY_MAP } from '../taxonomy';
import { formatDate, getPostFromSlug, getPosts } from '../utils';
import PageTitle from './page-title';
import SeriesNavigation from './series-navigation';

export const dynamicParams = false;

export function generateStaticParams() {
	return getPosts().map((post) => ({ slug: post.slug }));
}

const getPublishedPost = cache(async (slug: string) => {
	const posts = getPosts();
	const summary = posts.find((post) => post.slug === slug);
	if (!summary) {
		notFound();
	}
	return { ...(await getPostFromSlug(slug)), summary, posts };
});

export async function generateMetadata(props: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const params = await props.params;
	const { metadata } = await getPublishedPost(params.slug);

	const path = `/blog/${encodeURIComponent(params.slug)}`;
	const url = absoluteUrl(path);
	const ogImage = metadata.image || '/static/og-image.png';
	const pageMetadata = createPageMetadata({
		path,
		title: metadata.title,
		description: metadata.summary,
	});

	return {
		...pageMetadata,
		openGraph: {
			...pageMetadata.openGraph,
			title: metadata.title,
			description: metadata.summary,
			type: 'article',
			url: url,
			publishedTime: metadata.publishedAt,
			authors: ['Yun Shen'],
			images: [
				{
					url: ogImage,
					width: 1200,
					height: 630,
					alt: metadata.title,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: metadata.title,
			description: metadata.summary,
			images: [ogImage],
		},
		alternates: {
			canonical: url,
		},
	};
}

export default async function Blog(props: {
	params: Promise<{ slug: string }>;
}) {
	const params = await props.params;

	const { metadata, content, summary, posts } = await getPublishedPost(
		params.slug,
	);
	const category = CATEGORY_MAP.get(summary.metadata.category);
	const { series } = summary;
	const tags = summary.metadata.tags ?? [];

	return (
		<>
			<section>
				<BackNavigation />
				<PageTitle>{metadata.title}</PageTitle>
				<div className='mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm'>
					<time className='text-neutral-600 dark:text-neutral-400'>
						{formatDate(metadata.publishedAt)}
					</time>
					{category && (
						<Link
							href={`/blog?category=${category.id}`}
							className='inline-flex items-center rounded-full border border-gray-300 px-2.5 py-0.5 text-xs font-medium text-gray-700 transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-400 dark:hover:text-primary-400'
						>
							{category.label}
						</Link>
					)}
					{series && (
						<Link
							href={`/blog/series/${series.slug}`}
							className='inline-flex items-center rounded-full border border-primary-500/40 bg-primary-500/10 px-2.5 py-0.5 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-500 hover:text-white dark:text-primary-400 dark:hover:text-white'
						>
							{series.title} · 第 {series.chapterIndex}/{series.chapterCount} 篇
						</Link>
					)}
				</div>
				{tags.length > 0 && (
					<div className='mt-3 flex flex-wrap items-center gap-2'>
						{tags.map((tag) => (
							<TagBadge key={tag} tag={tag} size='sm' clickable />
						))}
					</div>
				)}
				{metadata.image ? (
					<img
						src={metadata.image}
						alt={metadata.title}
						className='mt-6 w-full rounded-2xl border border-neutral-200 dark:border-neutral-800'
					/>
				) : null}
			</section>
			<article className='md:max-w-5xl'>{content}</article>
			<SeriesNavigation slug={params.slug} posts={posts} />
		</>
	);
}
