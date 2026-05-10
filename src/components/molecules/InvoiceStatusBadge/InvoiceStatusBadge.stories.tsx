import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import InvoiceStatusBadge from './InvoiceStatusBadge';

/**
 * A specialized badge component that automatically maps invoice status strings
 * to their corresponding FlexPrice brand colors and icons.
 */
const meta = {
	title: 'Molecules/InvoiceStatusBadge',
	component: InvoiceStatusBadge,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		status: {
			control: 'select',
			options: ['draft', 'open', 'paid', 'void', 'uncollectible'],
			description: 'The standard invoice status string to map',
		},
		className: {
			control: 'text',
			description: 'Optional override classes',
		},
	},
} satisfies Meta<typeof InvoiceStatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Paid: Story = {
	args: {
		status: 'paid',
	},
};

export const Open: Story = {
	args: {
		status: 'open',
	},
};

export const Draft: Story = {
	args: {
		status: 'draft',
	},
};

export const Uncollectible: Story = {
	args: {
		status: 'uncollectible',
	},
};

export const Void: Story = {
	args: {
		status: 'void',
	},
};

/**
 * Validates that the mapping logic correctly applies the status label
 * and renders the SVG icon to the DOM.
 */
export const InteractiveRenderVerification: Story = {
	args: {
		status: 'open',
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// Verify the correct text mapped from the 'open' status
		await expect(canvas.getByText('Open')).toBeInTheDocument();

		// Verify an icon was rendered
		const svgIcon = canvasElement.querySelector('svg');
		await expect(svgIcon).toBeInTheDocument();
	},
};
