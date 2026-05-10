import { useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useFilterStore } from '@/hooks/useFilterStore';
import DataTable from '@/components/molecules/DataTable/DataTable';
import SearchBar from '@/components/molecules/SearchBar/SearchBar';
import Select from '@/components/atoms/Select/Select';

// --- MOCK DATA ---
const mockInvoices = [
	{ id: '1', invoiceNumber: 'INV-1001', customer: 'Acme Corp', status: 'paid' },
	{ id: '2', invoiceNumber: 'INV-1002', customer: 'Global Tech', status: 'pending' },
	{ id: '3', invoiceNumber: 'INV-1003', customer: 'Stark Ind', status: 'overdue' },
	{ id: '4', invoiceNumber: 'INV-1004', customer: 'Acme Corp', status: 'pending' },
	{ id: '5', invoiceNumber: 'INV-1005', customer: 'Wayne Ent', status: 'paid' },
];

const columns = [
	{ key: 'invoiceNumber', title: 'Invoice', render: (row: any) => row.invoiceNumber },
	{ key: 'customer', title: 'Customer', render: (row: any) => row.customer },
	{
		key: 'status',
		title: 'Status',
		render: (row: any) => (
			<span
				className={`px-2 py-1 text-xs rounded-full ${
					row.status === 'paid'
						? 'bg-emerald-100 text-emerald-700'
						: row.status === 'overdue'
							? 'bg-red-100 text-red-700'
							: 'bg-amber-100 text-amber-700'
				}`}>
				{row.status}
			</span>
		),
	},
];

// --- INTEGRATION WRAPPER ---
const FilterableInvoiceTable = () => {
	// 1. Initialize our custom hook keyed specifically to this route/view
	const { filters, setFilter, resetFilters } = useFilterStore('storybook-invoices');

	// 2. Derive filtered data
	const filteredData = useMemo(() => {
		return mockInvoices.filter((invoice) => {
			const matchesSearch = filters.search ? invoice.customer.toLowerCase().includes(filters.search.toLowerCase()) : true;

			const matchesStatus = filters.status ? invoice.status === filters.status : true;

			return matchesSearch && matchesStatus;
		});
	}, [filters]);

	// Used purely to visualize the URL magic in Storybook
	const urlFingerprint = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('f') : null;

	return (
		<div className='space-y-6 w-full max-w-4xl'>
			{/* Filter Controls */}
			<div className='flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm'>
				<div className='flex items-center gap-4 w-full max-w-2xl'>
					<div className='w-64'>
						<SearchBar placeholder='Search customers...' value={filters.search || ''} onChange={(val) => setFilter('search', val)} />
					</div>
					<div className='w-48'>
						<Select
							options={[
								{ label: 'All Statuses', value: '' },
								{ label: 'Paid', value: 'paid' },
								{ label: 'Pending', value: 'pending' },
								{ label: 'Overdue', value: 'overdue' },
							]}
							value={filters.status || ''}
							onChange={(val) => setFilter('status', val)}
							placeholder='Filter Status'
						/>
					</div>
				</div>
				<button
					onClick={resetFilters}
					className='px-4 py-2 text-sm text-gray-600 hover:text-gray-900 bg-gray-100 rounded-md hover:bg-gray-200'>
					Clear Filters
				</button>
			</div>

			{/* Debug Panel to prove the challenge requirements are met */}
			<div className='p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm font-mono text-gray-600 break-all'>
				<p>
					<strong className='text-gray-900'>Active Zustand State:</strong> {JSON.stringify(filters)}
				</p>
				<p className='mt-2'>
					<strong className='text-gray-900'>URL Fingerprint (?f=):</strong> {urlFingerprint || 'None (Clean URL)'}
				</p>
			</div>

			{/* The Table */}
			<DataTable data={filteredData} columns={columns} height='300px' emptyStateMessage='No invoices match your current filters.' />
		</div>
	);
};

// --- STORYBOOK META ---
const meta = {
	title: 'Organisms/DataTableWithFilters',
	component: FilterableInvoiceTable,
	parameters: { layout: 'padded' },
	tags: ['autodocs'],
} satisfies Meta<typeof FilterableInvoiceTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InteractiveFiltering: Story = {};
