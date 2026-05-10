import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent, fn } from '@storybook/test';
import EmptyState from './EmptyState';

/**
 * A fallback UI component used when a list, table, or dashboard has no data to display.
 * Designed to guide the user toward their first action.
 */
const meta = {
	title: 'Organisms/EmptyState',
	component: EmptyState,
	parameters: {
		layout: 'padded',
	},
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='max-w-4xl mx-auto h-[600px] py-10 flex flex-col'>
				{/* Mocking a surrounding dashboard layout */}
				<h1 className='text-2xl font-bold text-gray-900 mb-6'>Overview</h1>
				<Story />
			</div>
		),
	],
	args: {
		onAction: fn(),
	},
	argTypes: {
		headline: { control: 'text' },
		subtext: { control: 'text' },
		actionLabel: { control: 'text' },
	},
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InitialCreation: Story = {
	args: {
		headline: 'No invoices created yet',
		subtext: 'Get started by creating your first invoice. You can generate them manually or set up recurring billing schedules.',
		actionLabel: 'Create Invoice',
	},
};

export const NoResultsFound: Story = {
	args: {
		headline: 'No matching customers',
		subtext: "We couldn't find any customers matching your current filter criteria. Try adjusting your search terms or clearing filters.",
		actionLabel: 'Clear Filters',
	},
};

export const InformationalOnly: Story = {
	args: {
		headline: 'No Active Users',
		subtext: 'There are currently no active user sessions on the platform. Data will populate here automatically when users log in.',
		// Omitting actionLabel makes it purely informational
	},
	parameters: {
		docs: {
			description: {
				story: 'If no `actionLabel` is provided, the component renders as a purely informational graphic without a button.',
			},
		},
	},
};

/**
 * Validates text rendering and button click events.
 */
export const InteractiveValidation: Story = {
	args: {
		headline: 'Draft your first plan',
		subtext: 'Pricing plans allow you to bundle features and charge customers.',
		actionLabel: 'Create Plan',
	},
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);

		// Validate text exists
		await expect(canvas.getByText('Draft your first plan')).toBeInTheDocument();

		// Find and click the CTA button
		const button = canvas.getByRole('button', { name: /create plan/i });
		await expect(button).toBeInTheDocument();

		await userEvent.click(button);

		// Verify the mock function was called
		await expect(args.onAction).toHaveBeenCalledOnce();
	},
};
