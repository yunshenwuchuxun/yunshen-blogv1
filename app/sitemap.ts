import type { MetadataRoute } from 'next';
import { readingSeries } from './blog/series';
import { getAllTags, getPosts } from './blog/utils';
import { absoluteUrl } from './lib/site';
import { projectDetails, projects } from './projects/constants';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
	const routes = ['/', '/blog', '/projects', '/about', '/tags'];
	const projectPages = projects.flatMap((project) =>
		project.slug && projectDetails[project.slug]
			? [`/projects/${encodeURIComponent(project.slug)}`]
			: [],
	);
	const seriesPages = readingSeries.map(
		(series) => `/blog/series/${encodeURIComponent(series.slug)}`,
	);
	const tagPages = getAllTags().map(
		({ tag }) => `/tags/${encodeURIComponent(tag)}`,
	);
	const blogPages = getPosts().map(
		(post) => `/blog/${encodeURIComponent(post.slug)}`,
	);

	// Omit lastModified until a reliable content-update date is maintained.
	return [
		...new Set([
			...routes,
			...projectPages,
			...seriesPages,
			...tagPages,
			...blogPages,
		]),
	].map((path) => ({ url: absoluteUrl(path) }));
}
