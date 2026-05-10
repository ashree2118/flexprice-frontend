// 1. Currency Formatting
export const formatCurrency = (amount: number, currencyCode = 'USD') => {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: currencyCode,
	}).format(amount);
};

// 2. Status Mapping
export const getStatusLabel = (status: string) => {
	const statusMap: Record<string, { label: string; color: string }> = {
		paid: { label: 'Paid', color: 'emerald' },
		pending: { label: 'Pending', color: 'amber' },
		overdue: { label: 'Overdue', color: 'red' },
		draft: { label: 'Draft', color: 'gray' },
	};
	return statusMap[status.toLowerCase()] || { label: 'Unknown', color: 'gray' };
};

// 3. Tier Price Calculation
export interface Tier {
	firstUnit: number;
	lastUnit: number | null;
	unitAmount: number;
	flatAmount?: number;
}

export const calculateTierPrice = (units: number, tiers: Tier[]) => {
	let total = 0;
	let remainingUnits = units;

	for (const tier of tiers) {
		if (remainingUnits <= 0) break;

		// Calculate how many units fit into this specific tier
		const tierCapacity = tier.lastUnit ? tier.lastUnit - tier.firstUnit + 1 : Infinity;
		const unitsInThisTier = Math.min(remainingUnits, tierCapacity);

		// Apply flat fee if we entered this tier
		if (unitsInThisTier > 0 && tier.flatAmount) {
			total += tier.flatAmount;
		}

		// Apply per-unit fee
		total += unitsInThisTier * tier.unitAmount;
		remainingUnits -= unitsInThisTier;
	}

	return total;
};
