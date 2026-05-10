import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import MetricCard from './MetricCard';

const meta = {
	title: 'Molecules/MetricCard',
	component: MetricCard,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-[300px]'>
				<Story />
			</div>
		),
	],
	argTypes: {
		title: {
			control: 'text',
			description: 'The title or label of the metric',
		},
		value: {
			control: 'number',
			description: 'The numeric value to display',
		},
		currency: {
			control: 'text',
			description: 'Currency code (e.g., USD, EUR) to format the value',
		},
		isPercent: {
			control: 'boolean',
			description: 'Formats the value as a percentage',
		},
		showChangeIndicator: {
			control: 'boolean',
			description: 'Displays a trend arrow icon next to the value',
		},
		isNegative: {
			control: 'boolean',
			description: 'Changes the trend arrow to downward and red',
		},
	},
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		title: 'Total Customers',
		value: 1250,
	},
};

export const CurrencyValue: Story = {
	args: {
		title: 'Monthly Recurring Revenue',
		value: 45231.89,
		currency: 'USD',
	},
};

export const PercentageValue: Story = {
	args: {
		title: 'Current Churn Rate',
		value: 2.4,
		isPercent: true,
	},
};

export const PositiveTrend: Story = {
	args: {
		title: 'Active Subscriptions',
		value: 892,
		showChangeIndicator: true,
		isNegative: false,
	},
};

export const NegativeTrend: Story = {
	args: {
		title: 'Failed Payments',
		value: 12,
		showChangeIndicator: true,
		isNegative: true,
	},
};

export const InteractiveRender: Story = {
	args: {
		title: 'Revenue Growth',
		value: 15.5,
		isPercent: true,
		showChangeIndicator: true,
		isNegative: false,
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		await expect(canvas.getByText('Revenue Growth')).toBeInTheDocument();

		const svgIcon = canvasElement.querySelector('svg');
		await expect(svgIcon).toBeInTheDocument();

		const arrowContainer = svgIcon?.parentElement;
		await expect(arrowContainer).toHaveClass('text-[#16A34A]');
	},
};
