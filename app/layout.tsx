import 'katex/dist/katex.min.css';
import 'lenis/dist/lenis.css';
import Analytics from 'app/components/analytics/analytics';
import LenisProvider from 'app/components/providers/LenisProvider';
import ThemeProvider from 'app/components/providers/ThemeProvider';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import GoogleAnalytics from './components/analytics/google-analytics';
import TopNav from './components/layouts/top-nav/top-nav';
import { mukta } from './fonts';
import { siteUrl } from './lib/site';
import './tailwind.css';

export const metadata: Metadata = {
	title: {
		template: '%s | Yun Shen',
		default: 'Yun Shen',
	},
	description: '记录思考、感悟与成长',
	metadataBase: new URL(siteUrl),
	verification: {
		google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
		other: process.env.BING_SITE_VERIFICATION?.trim()
			? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION.trim() }
			: undefined,
	},
};

interface RootLayoutProps {
	children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
	return (
		<html lang='zh-Hans' suppressHydrationWarning className={mukta.className}>
			<head>
				<link
					rel='apple-touch-icon'
					sizes='76x76'
					href='/static/favicons/favicon.ico'
				/>
				<link
					rel='icon'
					type='image/png'
					sizes='32x32'
					href='/static/favicons/favicon.ico'
				/>
				<link
					rel='icon'
					type='image/png'
					sizes='16x16'
					href='/static/favicons/favicon.ico'
				/>
				<meta name='msapplication-TileColor' content='#000000' />
				<meta name='theme-color' content='#ffffff' />
				<link rel='alternate' type='application/rss+xml' href='/feed.xml' />
			</head>
			<body className='bg-white text-black antialiased dark:bg-black dark:text-white selection:bg-primary-500 selection:text-white'>
				<ThemeProvider
					attribute='class'
					defaultTheme='light'
					enableSystem={false}
					themes={['light', 'dark']}
				>
					<LenisProvider>
						<TopNav />
						{children}
					</LenisProvider>
					{process.env.NODE_ENV === 'production' && (
						<>
							<Analytics />
							<GoogleAnalytics />
						</>
					)}
				</ThemeProvider>
			</body>
		</html>
	);
}
