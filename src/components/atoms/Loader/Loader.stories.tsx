import type { Meta, StoryObj } from '@storybook/react';
import { expect } from '@storybook/test';
import Loader, { PageLoader } from './Loader';

/**
 * Loading indicator component that displays a spinning animation
 * alongside cycling, randomly selected text quotes.
 */
const meta = {
	title: 'Atoms/Loader',
	component: Loader,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	decorators: [
		(Story) => (
			<div className='w-[400px] h-[300px] border border-dashed border-gray-300 rounded-[7px] relative overflow-hidden bg-gray-50'>
				<Story />
			</div>
		),
	],
};

export const FullPage: StoryObj<typeof PageLoader> = {
	render: () => <PageLoader />,
	parameters: {
		layout: 'fullscreen',
	},
};

export const InteractiveRender: Story = {
	decorators: [
		(Story) => (
			<div className='w-[400px] h-[300px] border rounded-[7px] relative overflow-hidden'>
				<Story />
			</div>
		),
	],
	play: async ({ canvasElement }) => {
		const spinnerElement = canvasElement.querySelector('.animate-spin');
		await expect(spinnerElement).toBeInTheDocument();

		const quoteElement = canvasElement.querySelector('p');
		await expect(quoteElement).toBeInTheDocument();

		// Verify the initial opacity class is set correctly before the 4-second fade trigger
		await expect(quoteElement).toHaveClass('opacity-100');
	},
};
