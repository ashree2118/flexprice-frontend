import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import UsageBar from './UsageBar';

/**
 * Visual indicator tracking consumed resources against a predefined entitlement limit.
 * Automatically shifts color states based on capacity thresholds.
 */
const meta = {
	title: 'Molecules/UsageBar',
	component: UsageBar,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-[400px] p-6 border rounded-xl bg-white shadow-sm'>
				<Story />
			</div>
		),
	],
	argTypes: {
		label: { control: 'text', description: 'Name of the metric' },
		used: { control: 'number', description: 'Units consumed' },
		entitled: { control: 'number', description: 'Total units allowed' },
		unit: { control: 'text', description: 'Unit suffix' },
		warningThreshold: { control: 'number', description: 'Percentage to trigger warning color' },
		criticalThreshold: { control: 'number', description: 'Percentage to trigger critical color' },
	},
} satisfies Meta<typeof UsageBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		label: 'API Requests',
		used: 4500,
		entitled: 10000,
		unit: 'reqs',
	},
};

export const WarningState: Story = {
	args: {
		label: 'Storage',
		used: 85,
		entitled: 100,
		unit: 'GB',
	},
	parameters: {
		docs: {
			description: {
				story: 'Turns yellow when usage exceeds the 80% default warning threshold.',
			},
		},
	},
};

export const CriticalState: Story = {
	args: {
		label: 'Active Users',
		used: 480,
		entitled: 500,
		unit: 'seats',
	},
	parameters: {
		docs: {
			description: {
				story: 'Turns red and displays a warning message when usage exceeds the 90% critical threshold.',
			},
		},
	},
};

export const OverLimit: Story = {
	args: {
		label: 'Monthly Emails',
		used: 12500,
		entitled: 10000,
	},
	parameters: {
		docs: {
			description: {
				story: 'Safely caps the progress bar visual at 100% without breaking layout, while correctly displaying the overage numbers.',
			},
		},
	},
};

/**
 * Validates formatting, threshold calculations, and DOM rendering.
 */
export const InteractiveValidation: Story = {
	args: {
		label: 'Compute Hours',
		used: 950,
		entitled: 1000,
		unit: 'hrs',
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// Check text rendering
		await expect(canvas.getByText('Compute Hours')).toBeInTheDocument();

		// Check that threshold warning triggered
		await expect(canvas.getByText('Approaching limit capacity')).toBeInTheDocument();

		// Validate the ARIA roles for accessibility
		const progressBar = canvas.getByRole('progressbar');
		await expect(progressBar).toHaveAttribute('aria-valuenow', '950');
		await expect(progressBar).toHaveAttribute('aria-valuemax', '1000');

		// Verify critical color class was applied
		await expect(progressBar).toHaveClass('bg-red-500');
	},
};
