import { describe, it, expect } from 'vitest';
import { formatCurrency, getStatusLabel, calculateTierPrice, Tier } from './helpers';

describe('Utility Functions', () => {
	describe('formatCurrency', () => {
		it('formats standard USD amounts correctly', () => {
			expect(formatCurrency(1234.56)).toBe('$1,234.56');
			expect(formatCurrency(0)).toBe('$0.00');
		});

		it('supports alternative currency codes', () => {
			expect(formatCurrency(100, 'EUR').replace(/\s/g, '')).toBe('€100.00');
		});
	});

	describe('getStatusLabel', () => {
		it('returns correct label and color for known statuses', () => {
			expect(getStatusLabel('paid')).toEqual({ label: 'Paid', color: 'emerald' });
			expect(getStatusLabel('OVERDUE')).toEqual({ label: 'Overdue', color: 'red' }); // Tests case insensitivity
		});

		it('falls back to Unknown for unrecognized statuses', () => {
			expect(getStatusLabel('deleted')).toEqual({ label: 'Unknown', color: 'gray' });
		});
	});

	describe('calculateTierPrice', () => {
		const mockTiers: Tier[] = [
			{ firstUnit: 1, lastUnit: 100, unitAmount: 1, flatAmount: 10 },
			{ firstUnit: 101, lastUnit: null, unitAmount: 0.5 }, // Infinite upper bound
		];

		it('calculates price for standard usage within first tier', () => {
			// 50 units * $1 + $10 flat fee = $60
			expect(calculateTierPrice(50, mockTiers)).toBe(60);
		});

		it('calculates graduated overages across multiple tiers', () => {
			// First tier: (100 * $1) + $10 flat = $110
			// Second tier: (50 * $0.50) = $25
			// Total = $135
			expect(calculateTierPrice(150, mockTiers)).toBe(135);
		});

		it('returns 0 for 0 usage', () => {
			expect(calculateTierPrice(0, mockTiers)).toBe(0);
		});
	});
});
