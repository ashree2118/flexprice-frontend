import React from 'react';
import { Infinity as InfinityIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PricingTier {
	id: string | number;
	/** Optional name for the tier (e.g., "Starter", "Pro") */
	name?: string;
	/** The starting unit for this tier */
	firstUnit: number;
	/** The ending unit for this tier. Null/undefined means infinite. */
	lastUnit?: number | null;
	/** The cost per unit in this tier */
	unitAmount: number;
	/** A fixed flat fee applied when entering this tier */
	flatAmount?: number;
}

export interface PricingTierTableProps {
	/** The array of pricing tiers */
	tiers: PricingTier[];
	/** Currency symbol to display (default: '$') */
	currency?: string;
	/** Optional title for the table card */
	title?: string;
	/** Optional description for the table card */
	description?: string;
	/** Additional CSS classes */
	className?: string;
}

export const PricingTierTable: React.FC<PricingTierTableProps> = ({
	tiers,
	currency = '$',
	title = 'Pricing Breakdown',
	description = 'Graduated pricing based on your usage volume.',
	className,
}) => {
	// Format large numbers with commas
	const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

	// Format currency ensuring accurate decimal places
	const formatCurrency = (amount: number) => {
		// If it's a tiny fraction (like $0.0015), show up to 4 decimal places, else standard 2
		const fractionDigits = amount > 0 && amount < 0.01 ? 4 : 2;
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: fractionDigits,
			maximumFractionDigits: fractionDigits,
		})
			.format(amount)
			.replace('$', currency); // Swap currency symbol if needed
	};

	return (
		<div className={cn('bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden', className)}>
			{(title || description) && (
				<div className='px-6 py-5 border-b border-gray-100'>
					{title && <h3 className='text-lg font-semibold text-gray-900'>{title}</h3>}
					{description && <p className='mt-1 text-sm text-gray-500'>{description}</p>}
				</div>
			)}

			<div className='overflow-x-auto'>
				<table className='w-full text-sm text-left'>
					<thead className='bg-gray-50/50 text-xs text-gray-500 uppercase tracking-wider'>
						<tr>
							<th className='px-6 py-4 font-medium rounded-tl-lg'>Tier Range</th>
							<th className='px-6 py-4 font-medium text-right'>Flat Fee</th>
							<th className='px-6 py-4 font-medium text-right rounded-tr-lg'>Per Unit</th>
						</tr>
					</thead>
					<tbody className='divide-y divide-gray-100'>
						{tiers.map((tier) => {
							const isInfinite = tier.lastUnit === null || tier.lastUnit === undefined;

							return (
								<tr key={tier.id} className='hover:bg-gray-50/50 transition-colors group'>
									<td className='px-6 py-4'>
										<div className='flex flex-col'>
											{tier.name && <span className='font-medium text-gray-900 mb-0.5'>{tier.name}</span>}
											<div className='flex items-center gap-2 text-gray-600 font-mono text-sm'>
												<span>{formatNumber(tier.firstUnit)}</span>
												<span className='text-gray-400'>to</span>
												{isInfinite ? <InfinityIcon className='w-4 h-4 text-gray-400' /> : <span>{formatNumber(tier.lastUnit!)}</span>}
											</div>
										</div>
									</td>

									<td className='px-6 py-4 text-right'>
										{tier.flatAmount && tier.flatAmount > 0 ? (
											<span className='font-medium text-gray-700'>{formatCurrency(tier.flatAmount)}</span>
										) : (
											<span className='text-gray-400'>—</span>
										)}
									</td>

									<td className='px-6 py-4 text-right'>
										<span className={cn('font-semibold text-base', tier.unitAmount === 0 ? 'text-gray-500' : 'text-[#092E44]')}>
											{tier.unitAmount === 0 ? 'Free' : formatCurrency(tier.unitAmount)}
										</span>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
			{tiers.length > 0 && (
				<div className='px-6 py-3 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 text-center'>
					Billing is calculated progressively across the applicable usage tiers.
				</div>
			)}
		</div>
	);
};

export default PricingTierTable;
