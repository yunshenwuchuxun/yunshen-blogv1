import { Suspense } from 'react';
import Header from '../components/header';
import PageContainer from '../components/layouts/page-container';
import { createPageMetadata } from '../lib/seo';
import BlogExplorer from './blog-explorer';
import { getPosts, getSeriesSummaries, toPostSummary } from './utils';

export const metadata = createPageMetadata({
	path: '/blog',
	title: 'Blog',
	description: 'My Blog - Yun Shen',
});

export default function ThoughtsPage() {
	const posts = getPosts();
	const summaries = posts.map(toPostSummary);
	const seriesList = getSeriesSummaries(posts);

	return (
		<PageContainer>
			<Header title='Blog' />
			<Suspense
				fallback={
					<p className='py-8 text-sm text-gray-500 dark:text-gray-400'>
						加载文章列表中...
					</p>
				}
			>
				<BlogExplorer posts={summaries} seriesList={seriesList} />
			</Suspense>
		</PageContainer>
	);
}
