import React from 'react';
import { cn } from '@/lib/utils';

export interface UsageBarProps {
	label: string;
	used: number;
	entitled: number;
	unit?: string;
	warningThreshold?: number;
	criticalThreshold?: number;
	className?: string;
}

export const UsageBar: React.FC<UsageBarProps> = ({
	label,
	used,
	entitled,
	unit,
	warningThreshold = 80,
	criticalThreshold = 90,
	className,
}) => {
	// Prevent divide-by-zero and cap the visual fill at 100%
	const percentage = entitled > 0 ? Math.min(100, Math.max(0, (used / entitled) * 100)) : 100;

	// Use explicit hex colors matching FlexPrice's MetricCard to prevent Tailwind purge issues
	let progressHex = '#092E44'; // Default FlexPrice primary dark
	if (percentage >= criticalThreshold) {
		progressHex = '#DC2626'; // Standard red
	} else if (percentage >= warningThreshold) {
		progressHex = '#F59E0B'; // Standard amber
	}

	const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

	return (
		<div className={cn('flex flex-col gap-2 w-full min-w-[250px]', className)}>
			<div className='flex items-center justify-between text-sm'>
				<span className='font-medium text-gray-900'>{label}</span>
				<span className='text-gray-500'>
					<span className={cn('font-medium', percentage >= criticalThreshold ? 'text-[#DC2626]' : 'text-gray-900')}>
						{formatNumber(used)}
					</span>
					{' / '}
					{formatNumber(entitled)} {unit && <span className='ml-0.5'>{unit}</span>}
				</span>
			</div>

			<div className='h-2 w-full bg-gray-100 rounded-full overflow-hidden'>
				{/* Removed transition classes to prevent Storybook animation freeze.
                  Applied the background color via inline style to bypass Tailwind stripping.
                */}
				<div
					className='h-full rounded-full'
					style={{
						width: `${percentage}%`,
						backgroundColor: progressHex,
					}}
					role='progressbar'
					aria-valuenow={used}
					aria-valuemin={0}
					aria-valuemax={entitled}
				/>
			</div>

			{percentage >= criticalThreshold && <p className='text-xs text-[#DC2626] mt-0.5 flex items-center'>Approaching limit capacity</p>}
		</div>
	);
};

export default UsageBar;
