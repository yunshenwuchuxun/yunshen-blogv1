'use client';

import { cloneElement, type ReactElement, useContext } from 'react';
import { TileContext } from './TileContext';

interface TileProps {
	page: number;
	children: ReactElement<{
		progress: number;
		opacity: number;
	}>;
}

export const Tile = ({ page, children }: TileProps) => {
	const { currentPage, numOfPages } = useContext(TileContext);
	const progress = Math.max(0, currentPage - page);

	let opacity = Math.min(1, Math.max(0, progress * 4));

	if (progress > 0.85 && page < numOfPages - 1) {
		opacity = Math.max(0, (1.0 - progress) * 4);
	}

	const isInteractive = opacity > 0.1;

	return (
		<div
			className='absolute top-0 w-full'
			style={{
				opacity,
				pointerEvents: isInteractive ? 'auto' : 'none',
				zIndex: isInteractive ? 10 : 0,
			}}
		>
			{cloneElement(children, {
				progress,
				opacity,
			})}
		</div>
	);
};
