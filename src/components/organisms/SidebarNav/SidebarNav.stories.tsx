import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, within, userEvent } from '@storybook/test';
import { LayoutDashboard, Users, FileText, CreditCard, Settings, HelpCircle } from 'lucide-react';
import SidebarNav, { NavItem } from './SidebarNav';

const mockNavItems: NavItem[] = [
	{ name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
	{ name: 'Customers', href: '/customers', icon: Users },
	{ name: 'Invoices', href: '/invoices', icon: FileText },
	{ name: 'Subscriptions', href: '/subscriptions', icon: CreditCard },
	{ name: 'Settings', href: '/settings', icon: Settings },
	{ name: 'Help & Support', href: '/support', icon: HelpCircle },
];

const meta = {
	title: 'Organisms/SidebarNav',
	component: SidebarNav,
	parameters: {
		layout: 'fullscreen',
	},
	tags: ['autodocs'],
	// Wrap the sidebar in a container with a grey background so we can see the white component clearly
	decorators: [
		(Story) => (
			<div className='h-[600px] bg-gray-50 flex'>
				<Story />
			</div>
		),
	],
	argTypes: {
		isCollapsed: { control: 'boolean' },
		activeHref: { control: 'text' },
	},
} satisfies Meta<typeof SidebarNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultExpanded: Story = {
	args: {
		items: mockNavItems,
		activeHref: '/dashboard',
		isCollapsed: false,
	},
};

export const CollapsedState: Story = {
	args: {
		items: mockNavItems,
		activeHref: '/invoices',
		isCollapsed: true,
	},
	parameters: {
		docs: {
			description: {
				story: 'When collapsed, labels are hidden and icons are perfectly centered to save horizontal screen real estate.',
			},
		},
	},
};

/**
 * A wrapper to demonstrate interactive state management for active routes and collapsing in Storybook.
 */
export const InteractiveRouting: Story = {
	args: {
		items: mockNavItems,
		activeHref: '/customers',
	},
	render: () => {
		// eslint-disable-next-line react-hooks/rules-of-hooks
		const [active, setActive] = useState('/customers');

		return <SidebarNav items={mockNavItems} activeHref={active} onNavigate={(href) => setActive(href)} />;
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// Check initial state
		await expect(canvas.getByText('Customers')).toBeInTheDocument();

		// Click a different nav item
		const settingsLink = canvas.getByText('Settings');
		await userEvent.click(settingsLink);

		// Verify collapse toggle functionality
		const collapseBtn = canvas.getByText('Collapse sidebar');
		await userEvent.click(collapseBtn);

		// After collapsing, the text should be hidden (using pure DOM query since it's a structural change)
		await expect(canvas.queryByText('Collapse sidebar')).not.toBeInTheDocument();
	},
};
