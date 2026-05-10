import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent } from '@storybook/test';
import DateRangePicker from './DateRangePicker';

const meta = {
	title: 'Molecules/DateRangePicker',
	component: DateRangePicker,
	parameters: {
		layout: 'fullscreen',
	},
	tags: ['autodocs'],
	// This decorator forces a 450px tall container so the absolute dropdown has room
	decorators: [
		(Story) => (
			<div style={{ minHeight: '450px', padding: '2rem', display: 'flex', justifyContent: 'flex-start' }}>
				<Story />
			</div>
		),
	],
	argTypes: {
		startDate: { control: 'date' },
		endDate: { control: 'date' },
	},
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const PreFilledRange: Story = {
	args: {
		startDate: new Date('2023-01-01'),
		endDate: new Date('2023-12-31'),
	},
};

export const InteractiveDropdown: Story = {
	args: {},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		const trigger = canvas.getByRole('button', { name: /filter by date/i });
		await userEvent.click(trigger);

		await expect(canvas.getByText('Local')).toBeInTheDocument();
	},
};
