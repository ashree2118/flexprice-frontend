import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CreditCard, Wallet, Banknote, Star } from 'lucide-react';
import FlexPriceSelect from './Select';

const basicOptions = [
	{ label: 'United States', value: 'us' },
	{ label: 'United Kingdom', value: 'uk' },
	{ label: 'Canada', value: 'ca' },
];

const complexOptions = [
	{
		label: 'Credit Card',
		value: 'card',
		description: 'Pay securely with Visa or Mastercard',
		prefixIcon: <CreditCard className='w-4 h-4 text-gray-500' />,
	},
	{
		label: 'Bank Transfer',
		value: 'ach',
		description: 'Connect your local bank account',
		prefixIcon: <Banknote className='w-4 h-4 text-gray-500' />,
	},
	{
		label: 'Digital Wallet',
		value: 'wallet',
		description: 'Apple Pay or Google Pay',
		prefixIcon: <Wallet className='w-4 h-4 text-gray-500' />,
		suffixIcon: <Star className='w-4 h-4 text-amber-400 fill-current' />,
	},
];

const meta = {
	title: 'Atoms/Select',
	component: FlexPriceSelect,
	parameters: { layout: 'padded' },
	tags: ['autodocs'],
	// FIX: Locked width to 320px for realistic sizing
	decorators: [
		(Story) => (
			<div className='w-[320px] min-h-[400px]'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof FlexPriceSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

// FIX: Wrap all stories in state so they function properly
const StatefulSelect = (args: any) => {
	const [val, setVal] = useState(args.value);
	return <FlexPriceSelect {...args} value={val} onChange={setVal} />;
};

export const Default: Story = {
	render: (args) => <StatefulSelect {...args} />,
	args: {
		options: basicOptions,
		placeholder: 'Select a country...',
	},
};

export const WithLabelAndDescription: Story = {
	render: (args) => <StatefulSelect {...args} />,
	args: {
		label: 'Billing Country',
		description: 'This is used to calculate your local tax rates.',
		required: true,
		options: basicOptions,
		placeholder: 'Select a country...',
	},
};

export const RadioMode: Story = {
	render: (args) => <StatefulSelect {...args} />,
	args: {
		label: 'Select Plan',
		isRadio: true,
		options: [
			{ label: 'Starter Plan', value: 'starter', description: '$10 / month' },
			{ label: 'Pro Plan', value: 'pro', description: '$49 / month' },
			{ label: 'Enterprise', value: 'enterprise', disabled: true, description: 'Contact sales' },
		],
	},
};

export const RichOptionsWithIcons: Story = {
	render: (args) => <StatefulSelect {...args} />,
	args: {
		label: 'Payment Method',
		options: complexOptions,
		placeholder: 'How would you like to pay?',
	},
};
