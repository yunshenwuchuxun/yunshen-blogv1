import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllTags, getPostsByTag, toPostSummary } from '../../blog/utils';
import Header from '../../components/header';
import BackNavigation from '../../components/layouts/back-navigation';
import PageContainer from '../../components/layouts/page-container';
import { Thoughts } from '../../components/thoughts';
import { createPageMetadata } from '../../lib/seo';

export const dynamicParams = false;

function decodeTag(value: string): string {
	try {
		return decodeURIComponent(value);
	} catch {
		notFound();
	}
}

export function generateStaticParams() {
	const tags = getAllTags();
	return tags.map(({ tag }) => ({ tag }));
}

export async function generateMetadata(props: {
	params: Promise<{ tag: string }>;
}): Promise<Metadata> {
	const params = await props.params;
	const tag = decodeTag(params.tag);
	if (getPostsByTag(tag).length === 0) {
		notFound();
	}

	return createPageMetadata({
		path: `/tags/${encodeURIComponent(tag)}`,
		title: `${tag} - Tags`,
		description: `带有 ${tag} 标签的文章 - Yun Shen`,
	});
}

export default async function TagPage(props: {
	params: Promise<{ tag: string }>;
}) {
	const params = await props.params;
	const tag = decodeTag(params.tag);
	const posts = getPostsByTag(tag).map(toPostSummary);

	if (posts.length === 0) {
		notFound();
	}

	return (
		<PageContainer>
			<BackNavigation href='/tags' label='Tags' />
			<Header title={tag} />
			<div className='space-y-6'>
				<p className='text-lg text-gray-500 dark:text-gray-400'>
					共 {posts.length} 篇带有{' '}
					<span className='font-medium text-primary-500'>{tag}</span> 标签的文章
				</p>
				<Thoughts posts={posts} />
			</div>
		</PageContainer>
	);
}
