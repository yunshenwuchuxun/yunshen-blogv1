export type WorkTileImage = {
	src: string;
	width: number;
	height: number;
	alt?: string;
};

export type WorkTilePreviewLayout = 'stacked' | 'feature-bottom';

export type WorkTile = {
	slug: string;
	title: string;
	description: string;
	image: WorkTileImage;
	previewImages?: WorkTileImage[];
	previewLayout?: WorkTilePreviewLayout;
};

export const workTiles: WorkTile[] = [
	{
		slug: 'ofox-agent',
		description: 'AI Agent Workspace',
		title: 'Ofox Agent',
		image: {
			src: '/static/images/project/ofox-agent-home.webp',
			width: 1313,
			height: 640,
		},
		previewImages: [
			{
				src: '/static/images/project/ofox-agent-templates.webp',
				width: 1313,
				height: 640,
				alt: 'Ofox Agent template gallery',
			},
			{
				src: '/static/images/project/ofox-agent-code-preview.webp',
				width: 1313,
				height: 640,
				alt: 'Ofox Agent live code template preview',
			},
			{
				src: '/static/images/project/ofox-agent-home.webp',
				width: 1313,
				height: 640,
				alt: 'Ofox Agent chat workspace',
			},
		],
		previewLayout: 'stacked',
	},
	{
		slug: 'ofox-design',
		description: 'AI Canvas & Media Studio',
		title: 'Ofox Design',
		image: {
			src: '/static/images/project/ofox-design-home.webp',
			width: 1307,
			height: 666,
		},
		previewImages: [
			{
				src: '/static/images/project/ofox-design-home.webp',
				width: 1307,
				height: 666,
				alt: 'Ofox Design creation studio',
			},
			{
				src: '/static/images/project/ofox-design-canvas-video.webp',
				width: 1440,
				height: 917,
				alt: 'Ofox Design video derivation canvas',
			},
			{
				src: '/static/images/project/ofox-design-canvas.webp',
				width: 1440,
				height: 917,
				alt: 'Ofox Design infinite node canvas',
			},
		],
		previewLayout: 'feature-bottom',
	},
	{
		slug: 'ofox-desktop',
		description: 'AI Workspace · 400+ Users',
		title: 'Ofox Desktop',
		image: {
			src: '/static/images/project/ofox-desktop.webp',
			width: 2880,
			height: 1800,
		},
		previewImages: [
			{
				src: '/static/images/project/ofox-desktop-sessions.webp',
				width: 2880,
				height: 1800,
				alt: 'Ofox Desktop session manager',
			},
			{
				src: '/static/images/project/ofox-desktop-library.webp',
				width: 2880,
				height: 1800,
				alt: 'Ofox Desktop MCP and Skills library',
			},
			{
				src: '/static/images/project/ofox-desktop.webp',
				width: 2880,
				height: 1800,
				alt: 'Ofox Desktop workspace overview',
			},
		],
		previewLayout: 'stacked',
	},
	{
		slug: 'smart-drawio',
		description: 'Open Source · 365 Stars',
		title: 'Smart Drawio',
		image: {
			src: '/static/images/project/smart-drawio.png',
			width: 1912,
			height: 924,
		},
		previewImages: [
			{
				src: '/static/images/project/smart-drawio-prosst.png',
				width: 1912,
				height: 924,
				alt: 'Smart Drawio ProSST example',
			},
			{
				src: '/static/images/project/smart-drawio-transformer.png',
				width: 1912,
				height: 924,
				alt: 'Smart Drawio transformer architecture example',
			},
			{
				src: '/static/images/project/smart-drawio-tools-business-clean.png',
				width: 1912,
				height: 924,
				alt: 'Smart Drawio style toolkit example',
			},
		],
		previewLayout: 'feature-bottom',
	},
];
