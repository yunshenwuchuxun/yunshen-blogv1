import { createPageMetadata } from '../lib/seo';
import AboutTitle from './about-title';

export const metadata = createPageMetadata({
	path: '/about',
	title: 'About',
	description:
		'关于 Yun — 电子科技大学人工智能方向研究生，关注大模型、Agent 与开源工具。',
});

export default function Page() {
	return <AboutTitle />;
}
