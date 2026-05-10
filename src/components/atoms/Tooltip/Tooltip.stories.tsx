import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within, screen } from '@storybook/test';
import Tooltip from './Tooltip';

/**
 * Contextual popup component that displays information related to an element
 * when the element receives keyboard focus or the mouse hovers over it.
 */
const meta = {
	title: 'Atoms/Tooltip',
	component: Tooltip,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		side: {
			control: 'select',
			options: ['top', 'right', 'bottom', 'left'],
			description: 'Side of the trigger to show tooltip',
		},
		align: {
			control: 'select',
			options: ['start', 'center', 'end'],
			description: 'Alignment of the tooltip',
		},
		delayDuration: {
			control: 'number',
			description: 'Delay before showing tooltip in ms',
		},
		sideOffset: {
			control: 'number',
			description: 'Offset from the trigger',
		},
		content: {
			control: 'text',
			description: 'The content to display in the tooltip',
		},
		children: {
			control: false,
			description: 'The element that triggers the tooltip',
		},
	},
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		content: 'This is a standard tooltip',
		children: <button className='px-4 py-2 border rounded-[7px] text-sm shadow-sm'>Hover me</button>,
	},
};

export const RightSide: Story = {
	args: {
		side: 'right',
		content: 'Appears on the right',
		children: <button className='px-4 py-2 border rounded-[7px] text-sm shadow-sm'>Hover right</button>,
	},
};

export const BottomSide: Story = {
	args: {
		side: 'bottom',
		content: 'Appears on the bottom',
		children: <button className='px-4 py-2 border rounded-[7px] text-sm shadow-sm'>Hover bottom</button>,
	},
};

export const LeftSide: Story = {
	args: {
		side: 'left',
		content: 'Appears on the left',
		children: <button className='px-4 py-2 border rounded-[7px] text-sm shadow-sm'>Hover left</button>,
	},
};

export const WithDelay: Story = {
	args: {
		delayDuration: 1000,
		content: 'I took 1 second to appear',
		children: <button className='px-4 py-2 border rounded-[7px] text-sm shadow-sm'>Hover and wait</button>,
	},
};

export const RichContent: Story = {
	args: {
		content: (
			<div className='flex flex-col gap-1 max-w-[200px]'>
				<p className='font-semibold text-sm'>System Update</p>
				<p className='text-xs text-muted-foreground'>Version 2.4 is ready to be installed. Restart required.</p>
			</div>
		),
		children: (
			<button className='px-4 py-2 border border-[#092E44] bg-[#092E44] text-white rounded-[7px] text-sm shadow-sm'>View Status</button>
		),
	},
};

/**
 * Validates the hover interaction and ensures the portal renders correctly in the DOM.
 */
export const InteractiveHover: Story = {
	args: {
		content: 'Interactive tooltip content',
		children: <button className='px-4 py-2 border rounded-[7px] text-sm shadow-sm'>Hover to test</button>,
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('button', { name: /hover to test/i });

		await userEvent.hover(trigger);

		const tooltipContent = await screen.findByText('Interactive tooltip content');
		await expect(tooltipContent).toBeInTheDocument();
	},
};
