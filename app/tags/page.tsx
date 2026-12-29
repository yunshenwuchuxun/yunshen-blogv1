import Link from 'next/link';
import { TAG_GROUPS } from '../blog/taxonomy';
import { getAllTags, getPosts } from '../blog/utils';
import Header from '../components/header';
import PageContainer from '../components/layouts/page-container';
import { TagCloud } from '../components/tag-cloud';
import { createPageMetadata } from '../lib/seo';

export const metadata = createPageMetadata({
	path: '/tags',
	title: 'Tags',
	description: '按主题标签浏览文章 - Yun Shen',
});

export default function TagsPage() {
	const posts = getPosts();
	const postCount = posts.length;
	const tags = getAllTags();
	const tagMap = new Map(tags.map((item) => [item.tag, item]));

	const groupedTags = TAG_GROUPS.map((group) => ({
		...group,
		tags: group.tags
			.map((tag) => tagMap.get(tag))
			.filter((tag): tag is { tag: string; count: number } => Boolean(tag)),
	})).filter((group) => group.tags.length > 0);

	const usedTags = new Set(
		groupedTags.flatMap((group) => group.tags.map(({ tag }) => tag)),
	);
	const uncategorizedTags = tags.filter(({ tag }) => !usedTags.has(tag));

	return (
		<PageContainer>
			<Header title='Tags' />
			<div className='space-y-10'>
				<div className='flex flex-wrap items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400'>
					<p>
						共 {postCount} 篇文章 · {tags.length} 个主题标签
					</p>
					<Link
						href='/blog'
						className='font-medium text-primary-500 hover:underline'
					>
						查看分类与系列专栏 →
					</Link>
				</div>
				{groupedTags.map((group) => (
					<section key={group.title} className='space-y-3'>
						<div className='space-y-1'>
							<h2 className='text-xl font-medium text-black dark:text-white'>
								{group.title}
							</h2>
							<p className='text-sm text-gray-500 dark:text-gray-400'>
								{group.description}
							</p>
						</div>
						<TagCloud tags={group.tags} showCount />
					</section>
				))}

				{uncategorizedTags.length > 0 && (
					<section className='space-y-3'>
						<div className='space-y-1'>
							<h2 className='text-xl font-medium text-black dark:text-white'>
								未分类
							</h2>
							<p className='text-sm text-gray-500 dark:text-gray-400'>
								暂未纳入主题词表的标签。
							</p>
						</div>
						<TagCloud tags={uncategorizedTags} showCount />
					</section>
				)}
			</div>
		</PageContainer>
	);
}
