import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within, fn } from '@storybook/test';
import { ArrowRight, Mail } from 'lucide-react';
import Button from './Button';

const meta = {
	title: 'Atoms/Button',
	component: Button,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	args: {
		onClick: fn(),
	},
	argTypes: {
		variant: {
			control: 'select',
			options: ['default', 'black', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
			description: 'The visual style variant of the button',
		},
		size: {
			control: 'select',
			options: ['default', 'sm', 'lg', 'icon', 'xs'],
			description: 'The size profile of the button',
		},
		isLoading: {
			control: 'boolean',
			description: 'Displays a loading spinner and disables the button',
		},
		disabled: {
			control: 'boolean',
			description: 'Standard HTML disabled state',
		},
		asChild: {
			table: {
				disable: true,
			},
		},
		prefixIcon: {
			control: false,
			description: 'ReactNode rendered before the children',
		},
		suffixIcon: {
			control: false,
			description: 'ReactNode rendered after the children',
		},
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		children: 'Primary Button',
		variant: 'default',
		size: 'default',
	},
};

export const Secondary: Story = {
	args: {
		children: 'Secondary Button',
		variant: 'secondary',
	},
};

export const Outline: Story = {
	args: {
		children: 'Outline Button',
		variant: 'outline',
	},
};

export const Destructive: Story = {
	args: {
		children: 'Delete Action',
		variant: 'destructive',
	},
};

export const Ghost: Story = {
	args: {
		children: 'Ghost Button',
		variant: 'ghost',
	},
};

export const Link: Story = {
	args: {
		children: 'Link Button',
		variant: 'link',
	},
};

export const Small: Story = {
	args: {
		children: 'Small Button',
		size: 'sm',
	},
};

export const Large: Story = {
	args: {
		children: 'Large Button',
		size: 'lg',
	},
};

export const IconOnly: Story = {
	args: {
		size: 'icon',
		children: <Mail className='h-4 w-4' />,
	},
};

export const Loading: Story = {
	args: {
		children: 'Saving Changes',
		isLoading: true,
	},
};

export const WithIcons: Story = {
	args: {
		children: 'Send Email',
		prefixIcon: <Mail className='h-4 w-4' />,
		suffixIcon: <ArrowRight className='h-4 w-4' />,
	},
};

/**
 * Verifies standard click interactions and ensures the onClick handler fires correctly.
 */
export const InteractiveClick: Story = {
	args: {
		children: 'Click Me',
		variant: 'default',
	},
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const button = canvas.getByRole('button', { name: /click me/i });

		await userEvent.click(button);
		await expect(args.onClick).toHaveBeenCalled();
	},
};

/**
 * Verifies that a button in the loading state ignores click events
 * and properly updates its accessibility state.
 */
export const InteractiveLoadingState: Story = {
	args: {
		children: 'Processing',
		isLoading: true,
	},
	play: async ({ canvasElement, args }) => {
		const canvas = within(canvasElement);
		const button = canvas.getByRole('button');

		await expect(button).toBeDisabled();

		await userEvent.click(button);
		await expect(args.onClick).not.toHaveBeenCalled();
	},
};
