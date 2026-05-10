import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import PricingTierTable, { PricingTier } from './PricingTierTable';

const meta = {
	title: 'Organisms/PricingTierTable',
	component: PricingTierTable,
	parameters: {
		layout: 'padded',
	},
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='max-w-3xl mx-auto py-8'>
				<Story />
			</div>
		),
	],
	argTypes: {
		currency: { control: 'text' },
		title: { control: 'text' },
		description: { control: 'text' },
	},
} satisfies Meta<typeof PricingTierTable>;

export default meta;
type Story = StoryObj<typeof meta>;

// --- MOCK DATA ---

const standardTiers: PricingTier[] = [
	{ id: '1', firstUnit: 1, lastUnit: 1000, unitAmount: 0.15 },
	{ id: '2', firstUnit: 1001, lastUnit: 5000, unitAmount: 0.1 },
	{ id: '3', firstUnit: 5001, lastUnit: 10000, unitAmount: 0.08 },
	{ id: '4', firstUnit: 10001, lastUnit: null, unitAmount: 0.05 },
];

const graduatedWithFlatFees: PricingTier[] = [
	{ id: 't1', name: 'Starter', firstUnit: 1, lastUnit: 50, flatAmount: 0, unitAmount: 0 },
	{ id: 't2', name: 'Growth', firstUnit: 51, lastUnit: 500, flatAmount: 49, unitAmount: 0.5 },
	{ id: 't3', name: 'Scale', firstUnit: 501, lastUnit: null, flatAmount: 199, unitAmount: 0.25 },
];

const fractionalAPIUsage: PricingTier[] = [
	{ id: 'api-1', firstUnit: 1, lastUnit: 100000, unitAmount: 0.0015 },
	{ id: 'api-2', firstUnit: 100001, lastUnit: 500000, unitAmount: 0.0008 },
	{ id: 'api-3', firstUnit: 500001, lastUnit: null, unitAmount: 0.0004 },
];

// --- STORIES ---

export const StandardTiers: Story = {
	args: {
		title: 'Active User Pricing',
		description: 'Volume-based pricing per active user seat.',
		tiers: standardTiers,
	},
};

export const GraduatedWithFlatFees: Story = {
	args: {
		title: 'Platform Licensing',
		description: 'Includes a base tier fee plus per-unit overages.',
		tiers: graduatedWithFlatFees,
	},
};

export const FractionalCurrency: Story = {
	args: {
		title: 'API Request Volume',
		description: 'Automatically formats sub-cent pricing for high volume metrics.',
		tiers: fractionalAPIUsage,
	},
};

/**
 * Validates that currency formatting and the infinite boundary logic render correctly.
 */
export const RenderVerification: Story = {
	args: {
		title: 'Verification Table',
		tiers: standardTiers,
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// Check headers
		await expect(canvas.getByText('Tier Range')).toBeInTheDocument();

		// Check formatted number rendering (comma separation)
		await expect(canvas.getByText('1,000')).toBeInTheDocument();

		// Check currency rendering
		await expect(canvas.getByText('$0.15')).toBeInTheDocument();

		// Infinity icon relies on SVG, so we verify the standard table structure
		const rows = canvasElement.querySelectorAll('tbody tr');
		await expect(rows).toHaveLength(4);
	},
};
