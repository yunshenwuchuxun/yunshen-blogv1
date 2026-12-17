import Header from '../components/header';
import PageContainer from '../components/layouts/page-container';
import { TagCloud } from '../components/tag-cloud';
import { Thoughts } from '../components/thoughts';
import { createPageMetadata } from '../lib/seo';
import { inReadingOrder, readingSeries } from './series';
import { getPosts } from './utils';

export const metadata = createPageMetadata({
	path: '/blog',
	title: 'Blog',
	description: 'My Blog - Yun Shen',
});

export default function ThoughtsPage() {
	const posts = inReadingOrder(getPosts());
	const series = readingSeries
		.map(({ tag }) => ({
			tag,
			count: posts.filter((post) => post.metadata.tags?.includes(tag)).length,
		}))
		.filter(({ count }) => count > 0);

	return (
		<PageContainer>
			<Header title='Blog' />
			<nav aria-label='按系列阅读' className='mb-4'>
				<TagCloud tags={series} />
			</nav>
			<Thoughts posts={posts} />
		</PageContainer>
	);
}
