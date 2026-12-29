'use client';

import { format } from 'date-fns';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { BlogPostSummary } from '../blog/utils';
import { TagBadge } from './tag-badge';

interface ThoughtsProps {
	posts: BlogPostSummary[];
	showChapterNumbers?: boolean;
	hideSeriesBadge?: boolean;
}

export function Thoughts({
	posts,
	showChapterNumbers = false,
	hideSeriesBadge = false,
}: ThoughtsProps) {
	return (
		<ul>
			{posts.map((post, index) => (
				<ThoughtItem
					key={post.slug}
					post={post}
					index={index}
					chapterNumber={showChapterNumbers ? index + 1 : undefined}
					hideSeriesBadge={hideSeriesBadge}
				/>
			))}
		</ul>
	);
}

export function ThoughtItem({
	post,
	index,
	chapterNumber,
	hideSeriesBadge = false,
}: {
	post: BlogPostSummary;
	index: number;
	chapterNumber?: number;
	hideSeriesBadge?: boolean;
}) {
	const [hideImage, setHideImage] = useState(false);
	const { title, publishedAt, summary, image, tags } = post.metadata;
	const { series } = post;

	return (
		<motion.li
			className='border-b border-gray-300 dark:border-gray-800 dark:hover:border-gray-700 hover:border-gray-400 transition-colors duration-300'
			initial={{ y: 8, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.25, delay: Math.min(index, 8) * 0.03 }}
		>
			<article className='py-5'>
				<div className='flex flex-col md:flex-row gap-6 items-start'>
					<div className='flex-1 space-y-3 min-w-0 w-full'>
						<div className='flex flex-col gap-1 md:flex-row md:w-full md:items-center'>
							<div className='flex items-baseline gap-2.5 min-w-0 md:max-w-2xl'>
								{chapterNumber !== undefined && (
									<span className='shrink-0 font-mono text-sm font-semibold text-primary-500'>
										{String(chapterNumber).padStart(2, '0')}
									</span>
								)}
								<h2 className='text-md font-medium text-black dark:text-white md:truncate md:pr-2 md:text-xl'>
									<Link
										href={`/blog/${post.slug}`}
										className='transition-colors hover:text-primary-500 focus:outline-none focus-visible:text-primary-500'
									>
										{title}
									</Link>
								</h2>
							</div>
							<div className='hidden md:flex mx-1 flex-1 border-b border-primary-500/40' />
							<time className='whitespace-nowrap text-sm text-gray-500 dark:text-gray-400'>
								{format(new Date(publishedAt), 'MMMM dd, yyyy')}
							</time>
						</div>

						{((series && !hideSeriesBadge) || (tags && tags.length > 0)) && (
							<div className='flex flex-wrap items-center gap-2'>
								{series && !hideSeriesBadge && (
									<Link
										href={`/blog/series/${series.slug}`}
										className='inline-flex items-center rounded-full border border-primary-500/40 bg-primary-500/10 px-2.5 py-0.5 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-500 hover:text-white dark:text-primary-400 dark:hover:text-white'
									>
										{series.title} · {series.chapterIndex}/{series.chapterCount}
									</Link>
								)}
								{tags?.map((tag) => (
									<TagBadge key={tag} tag={tag} size='sm' clickable />
								))}
							</div>
						)}

						<p className='text-sm leading-relaxed text-gray-600 dark:text-gray-400 md:text-base'>
							{summary}
						</p>
					</div>

					{image && !hideImage && (
						<Link
							href={`/blog/${post.slug}`}
							aria-label={`Read "${title}"`}
							className='hidden md:block shrink-0 overflow-hidden rounded-lg'
						>
							<Image
								src={image}
								alt={title}
								width={200}
								height={120}
								quality={85}
								className='h-[112px] w-[180px] rounded-lg object-cover transition-transform duration-300 hover:scale-[1.03]'
								onError={() => setHideImage(true)}
							/>
						</Link>
					)}
				</div>
			</article>
		</motion.li>
	);
}
