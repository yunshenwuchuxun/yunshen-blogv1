import type { ReactNode } from 'react';

export interface WorkProps {
	children: ReactNode;
	progress: number;
}

export function WorkRight({ children, progress }: WorkProps) {
	const translateY = Math.max(-50, -(progress - 0.5) * 50);

	return (
		<div
			className='flex h-screen flex-1 justify-center lg:items-center'
			style={{ transform: `translateY(${translateY}px)` }}
		>
			<div className='w-full max-w-[46rem] px-5 pt-6 sm:px-8 lg:px-10 lg:pt-0'>
				{children}
			</div>
		</div>
	);
}
