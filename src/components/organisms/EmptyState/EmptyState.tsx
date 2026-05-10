import React from 'react';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
	/** The primary headline text */
	headline: string;
	/** The secondary descriptive text */
	subtext: string;
	/** The Lucide icon to display above the text */
	icon?: LucideIcon;
	/** Text for the Call-To-Action button (omitting this hides the button) */
	actionLabel?: string;
	/** Function to execute when the CTA button is clicked */
	onAction?: () => void;
	/** Additional CSS classes for the outer container */
	className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ headline, subtext, actionLabel, onAction, className }) => {
	return (
		<div
			className={cn(
				'flex flex-col items-center justify-center w-full min-h-[400px] p-8 text-center bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-2xl',
				className,
			)}>
			<h3 className='text-2xl font-semibold text-gray-900 tracking-tight'>{headline}</h3>

			<p className='max-w-sm mt-2 text-base font-medium text-gray-500 leading-relaxed'>{subtext}</p>

			{actionLabel && onAction && (
				<button
					type='button'
					onClick={onAction}
					className='inline-flex items-center justify-center px-5 py-2.5 mt-6 text-sm font-medium text-white transition-colors bg-[#092E44] rounded-lg shadow-sm hover:bg-[#092E44]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#092E44]'>
					{actionLabel}
				</button>
			)}
		</div>
	);
};

export default EmptyState;
