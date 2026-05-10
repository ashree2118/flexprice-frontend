import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent, fn } from '@storybook/test';
import SearchBar from './SearchBar';

const meta = {
	title: 'Molecules/SearchBar',
	component: SearchBar,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-[400px] max-w-full'>
				<Story />
			</div>
		),
	],
	args: {
		onSearch: fn(),
		onChange: fn(),
	},
	argTypes: {
		placeholder: { control: 'text' },
		debounceMs: { control: 'number', description: 'Delay in ms before onSearch fires' },
		value: { control: 'text' },
	},
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		placeholder: 'Search invoices...',
	},
};

export const WithValue: Story = {
	args: {
		value: 'INV-2023-001',
	},
};

export const CustomDebounce: Story = {
	args: {
		placeholder: 'Typing with 1000ms delay...',
		debounceMs: 1000,
	},
	parameters: {
		docs: {
			description: {
				story: 'This instance waits a full second after the user stops typing before firing the `onSearch` event to save API calls.',
			},
		},
	},
};

/**
 * Validates typing interactions, clear button visibility, and exact value clearing.
 */
export const InteractiveTypingAndClear: Story = {
	args: {
		placeholder: 'Type to test clear...',
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByPlaceholderText('Type to test clear...');

		// Ensure clear button is hidden initially
		const queryClearButton = () => canvas.queryByRole('button', { name: /clear search/i });
		await expect(queryClearButton()).not.toBeInTheDocument();

		// Type into the input
		await userEvent.type(input, 'FlexPrice UI');
		await expect(input).toHaveValue('FlexPrice UI');

		// Verify clear button appeared
		const clearButton = await canvas.findByRole('button', { name: /clear search/i });
		await expect(clearButton).toBeInTheDocument();

		// Click clear button and verify input is empty
		await userEvent.click(clearButton);
		await expect(input).toHaveValue('');

		// Verify clear button disappeared again
		await expect(queryClearButton()).not.toBeInTheDocument();
	},
};
