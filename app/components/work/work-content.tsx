import Image from 'next/image';
import Link from 'next/link';
import { WorkContainer } from './work-container';
import { WorkLeft } from './work-left';
import { WorkRight } from './work-right';
import type { WorkTile, WorkTileImage } from './workTiles';

function PreviewCard({
	preview,
	title,
	featured = false,
}: {
	preview: WorkTileImage;
	title: string;
	featured?: boolean;
}) {
	return (
		<div
			className={
				featured
					? 'overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-[0_14px_38px_rgba(15,23,42,0.08)] transition-shadow duration-300 group-hover/preview:shadow-[0_18px_46px_rgba(15,23,42,0.12)]'
					: 'overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-shadow duration-300 group-hover/preview:shadow-[0_12px_30px_rgba(15,23,42,0.10)]'
			}
		>
			<Image
				src={preview.src}
				alt={preview.alt ?? title}
				width={preview.width}
				height={preview.height}
				sizes={
					featured
						? '(min-width: 1024px) 46vw, 92vw'
						: '(min-width: 1024px) 23vw, 45vw'
				}
				className='block h-auto w-full'
			/>
		</div>
	);
}

interface WorkContentProps {
	work: WorkTile;
	progress?: number;
}

export default function WorkContent({ work, progress = 0 }: WorkContentProps) {
	const { slug, title, description, image, previewImages } = work;
	const href = `/projects/${slug}`;
	const previews = previewImages?.length ? previewImages.slice(0, 3) : [image];
	const [heroPreview, ...secondaryPreviews] = previews;

	return (
		<WorkContainer>
			<WorkLeft progress={progress}>
				<Link
					href={href}
					className='group inline-flex flex-col items-start transition-opacity hover:opacity-90'
				>
					<div className='text-2xl font-medium md:text-3xl xl:text-4xl'>
						{description}
					</div>
					<span className='text-4xl font-bold tracking-tight md:text-5xl xl:text-6xl'>
						{title}
					</span>
					<span className='mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors group-hover:text-white md:text-base'>
						查看详情
						<span
							aria-hidden='true'
							className='inline-block transition-transform duration-200 group-hover:translate-x-0.5'
						>
							&#8599;
						</span>
					</span>
				</Link>
			</WorkLeft>
			<WorkRight progress={progress}>
				<Link
					href={href}
					aria-label={`查看 ${title} 项目详情`}
					className='group/preview block space-y-3.5 transition-transform duration-300 hover:-translate-y-0.5'
				>
					<PreviewCard preview={heroPreview} title={title} featured />
					{secondaryPreviews.length > 0 ? (
						<div
							className={`grid gap-3.5 ${secondaryPreviews.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}
						>
							{secondaryPreviews.map((preview) => (
								<PreviewCard
									key={preview.src}
									preview={preview}
									title={title}
								/>
							))}
						</div>
					) : null}
				</Link>
			</WorkRight>
		</WorkContainer>
	);
}
