import type { Meta, StoryObj } from '@storybook/react';
import DataTable, { ColumnDef } from './DataTable';
import InvoiceStatusBadge from '../InvoiceStatusBadge/InvoiceStatusBadge';

const meta = {
	title: 'Molecules/DataTable',
	component: DataTable,
	parameters: { layout: 'padded' },
	tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

// --- MOCK DATA GENERATOR ---

// Generate 10,000 Rows with Dynamic Content Heights
const generateMassiveData = (count: number) => {
	return Array.from({ length: count }).map((_, i) => ({
		id: `row-${i}`,
		invoiceId: `INV-${10000 + i}`,
		// Every 7th row has a massive multi-line text block to prove dynamic height virtualization works
		customer:
			i % 7 === 0
				? `Global Enterprise Ltd. (Subsidiary of WidgetCorp International, Division ${i}) - Requires special billing`
				: `Customer ${i}`,
		amount: `$${(Math.random() * 5000).toFixed(2)}`,
		status: i % 3 === 0 ? 'Overdue' : 'Paid',
	}));
};

const massiveData = generateMassiveData(10000);

const columns: ColumnDef<any>[] = [
	{ key: 'invoiceId', title: 'Invoice ID', sortable: true, render: (row) => <span className='font-medium'>{row.invoiceId}</span> },
	{ key: 'customer', title: 'Customer (Dynamic Height)', sortable: true, render: (row) => row.customer },
	{ key: 'amount', title: 'Amount', sortable: true, render: (row) => row.amount },
	{
		key: 'status',
		title: 'Status',
		render: (row) => <InvoiceStatusBadge status={row.status} className='px-2.5 py-1 text-xs shadow-none' />,
	},
];

// --- STORIES ---

export const Virtualized10kRowsDynamicHeight: Story = {
	args: {
		data: massiveData,
		columns: columns,
		height: '500px',
	},
};
