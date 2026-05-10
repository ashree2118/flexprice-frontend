import React, { useRef, useState, useMemo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ColumnDef<T> {
	key: string;
	title: string;
	render: (row: T) => React.ReactNode;
	sortable?: boolean;
	width?: string | number;
}

export interface DataTableProps<T> {
	data: T[];
	columns: ColumnDef<T>[];
	isLoading?: boolean;
	emptyStateMessage?: string;
	height?: string | number;
	onSort?: (key: string, direction: 'asc' | 'desc') => void;
	currentPage?: number;
	totalPages?: number;
	onPageChange?: (page: number) => void;
}

export function DataTable<T extends { id: string | number }>({
	data,
	columns,
	isLoading = false,
	emptyStateMessage = 'No results found.',
	height = '400px',
	onSort,
	currentPage = 1,
	totalPages = 1,
	onPageChange,
}: DataTableProps<T>) {
	const parentRef = useRef<HTMLDivElement>(null);
	const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

	const sortedData = useMemo(() => {
		if (!sortConfig) return data;
		return [...data].sort((a, b) => {
			const aVal = a[sortConfig.key as keyof T];
			const bVal = b[sortConfig.key as keyof T];
			const aClean = typeof aVal === 'string' ? aVal.replace(/[$,]/g, '') : aVal;
			const bClean = typeof bVal === 'string' ? bVal.replace(/[$,]/g, '') : bVal;
			const aNum = Number(aClean);
			const bNum = Number(bClean);

			if (!isNaN(aNum) && !isNaN(bNum)) {
				return sortConfig.direction === 'asc' ? aNum - bNum : bNum - aNum;
			}
			const aStr = String(aVal).toLowerCase();
			const bStr = String(bVal).toLowerCase();
			if (aStr < bStr) return sortConfig.direction === 'asc' ? -1 : 1;
			if (aStr > bStr) return sortConfig.direction === 'asc' ? 1 : -1;
			return 0;
		});
	}, [data, sortConfig]);

	//Virtualizer with Dynamic Height Estimation
	const rowVirtualizer = useVirtualizer({
		count: isLoading ? 0 : sortedData.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => 52, // The baseline guess for row height
		overscan: 5, // Buffer rows outside viewport for smooth scrolling
	});

	const handleSort = (key: string) => {
		let direction: 'asc' | 'desc' = 'asc';
		if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
		setSortConfig({ key, direction });
		onSort?.(key, direction);
	};

	return (
		<div className='space-y-4'>
			<div
				ref={parentRef}
				className='rounded-md border border-gray-200 bg-white overflow-auto relative shadow-sm'
				style={{ height, maxHeight: height }}>
				<table className='w-full text-sm text-left flex flex-col'>
					<thead className='sticky top-0 bg-gray-50/95 backdrop-blur z-10 border-b shadow-sm w-full'>
						<tr className='flex w-full items-center px-4'>
							{columns.map((col) => (
								<th
									key={col.key}
									className='flex-1 px-4 py-3 font-semibold text-black text-xs uppercase tracking-wider whitespace-nowrap text-left'
									style={{ width: col.width }}>
									{col.sortable ? (
										<button
											type='button'
											className='flex items-center gap-1.5 hover:text-gray-900 focus:outline-none transition-colors'
											onClick={() => handleSort(col.key)}>
											{col.title}
											{sortConfig?.key === col.key ? (
												sortConfig.direction === 'asc' ? (
													<ArrowUp className='h-3 w-3' />
												) : (
													<ArrowDown className='h-3 w-3' />
												)
											) : (
												<ArrowUpDown className='h-3 w-3 opacity-40 hover:opacity-100 transition-opacity' />
											)}
										</button>
									) : (
										col.title
									)}
								</th>
							))}
						</tr>
					</thead>

					<tbody className='relative w-full block' style={{ height: `${rowVirtualizer.getTotalSize()}px` }}>
						{isLoading ? (
							Array.from({ length: 5 }).map((_, idx) => (
								<tr
									key={`skeleton-${idx}`}
									className='absolute w-full flex items-center px-4 border-b border-gray-100'
									style={{ height: 52, transform: `translateY(${idx * 52}px)` }}>
									{columns.map((col) => (
										<td key={`skel-col-${col.key}`} className='flex-1 px-4'>
											<div className='h-4 bg-gray-200 animate-pulse rounded w-2/3'></div>
										</td>
									))}
								</tr>
							))
						) : sortedData.length === 0 ? (
							<tr className='w-full flex items-center justify-center h-32'>
								<td className='text-gray-500 text-center font-medium'>{emptyStateMessage}</td>
							</tr>
						) : (
							rowVirtualizer.getVirtualItems().map((virtualRow) => {
								const row = sortedData[virtualRow.index];
								return (
									<tr
										key={row.id}
										ref={rowVirtualizer.measureElement}
										data-index={virtualRow.index}
										className='absolute w-full hover:bg-gray-50/80 transition-colors flex items-start py-3 px-4 border-b border-gray-100'
										style={{
											transform: `translateY(${virtualRow.start}px)`,
											top: 0,
											left: 0,
										}}>
										{columns.map((col) => (
											<td key={`${row.id}-${col.key}`} className='flex-1 px-4 text-left text-gray-700' style={{ width: col.width }}>
												{col.render(row)}
											</td>
										))}
									</tr>
								);
							})
						)}
					</tbody>
				</table>
			</div>

			{totalPages > 1 && (
				<div className='flex items-center justify-between px-1'>
					<span className='text-sm font-medium text-gray-500'>
						Page {currentPage} of {totalPages}
					</span>
					<div className='flex gap-2'>
						<button
							className='p-1.5 border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 disabled:opacity-50 transition-colors'
							onClick={() => onPageChange?.(currentPage - 1)}
							disabled={currentPage <= 1 || isLoading}>
							<ChevronLeft className='h-4 w-4' />
						</button>
						<button
							className='p-1.5 border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 disabled:opacity-50 transition-colors'
							onClick={() => onPageChange?.(currentPage + 1)}
							disabled={currentPage >= totalPages || isLoading}>
							<ChevronRight className='h-4 w-4' />
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

export default DataTable;
