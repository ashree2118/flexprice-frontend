import type { Meta, StoryObj } from '@storybook/react';
import { expect } from '@storybook/test';
import Spinner from './Spinner';

/**
 * A generic loading indicator used to represent processing or fetching states.
 * Automatically inherits the parent's text color and supports custom sizing.
 */
const meta = {
	title: 'Atoms/Spinner',
	component: Spinner,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		size: {
			control: 'number',
			description: 'Width and height of the SVG element in pixels',
		},
		className: {
			control: 'text',
			description: 'Additional Tailwind classes, typically used for text coloring',
		},
	},
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		size: 24,
	},
};

export const Small: Story = {
	args: {
		size: 16,
	},
};

export const Large: Story = {
	args: {
		size: 48,
	},
};

export const PrimaryColor: Story = {
	args: {
		size: 32,
		className: 'text-[#092E44]',
	},
};

export const MutedColor: Story = {
	args: {
		size: 32,
		className: 'text-muted-foreground',
	},
};

/**
 * Validates the core rendering requirements, ensuring the element exists
 * in the DOM and the critical animation classes are applied.
 */
export const RenderVerification: Story = {
	args: {
		size: 32,
		className: 'custom-test-class',
	},
	play: async ({ canvasElement }) => {
		// Standard testing-library queries are less effective on plain SVGs without roles,
		// so we use direct DOM selection scoped to the canvas.
		const svgElement = canvasElement.querySelector('svg');

		await expect(svgElement).toBeInTheDocument();
		await expect(svgElement).toHaveClass('animate-spin');
		await expect(svgElement).toHaveClass('custom-test-class');
		await expect(svgElement).toHaveAttribute('viewBox', '0 0 24 24');
		await expect(svgElement).toHaveStyle({ width: '32px', height: '32px' });
	},
};
