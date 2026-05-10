import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface DateRangePickerProps {
	startDate?: Date;
	endDate?: Date;
	onChange?: (range: { start?: Date; end?: Date }) => void;
	className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ startDate, endDate, onChange, className }) => {
	const [isOpen, setIsOpen] = useState(false);
	const [currentMonth, setCurrentMonth] = useState(new Date());
	const containerRef = useRef<HTMLDivElement>(null);

	const [selStart, setSelStart] = useState<Date | undefined>(startDate);
	const [selEnd, setSelEnd] = useState<Date | undefined>(endDate);

	// Keep internal state synced if parent explicitly changes props
	useEffect(() => {
		setSelStart(startDate);
	}, [startDate]);
	useEffect(() => {
		setSelEnd(endDate);
	}, [endDate]);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
	const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

	const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
	const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));

	const formatDate = (date?: Date) => {
		if (!date) return '';
		return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	};

	const handleDateClick = (day: number) => {
		const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

		let newStart = selStart;
		let newEnd = selEnd;

		// If no start date, or we already have a full range -> Start fresh
		if (!selStart || (selStart && selEnd)) {
			newStart = clickedDate;
			newEnd = undefined;
		} else {
			// We have a start date, but no end date yet
			if (clickedDate < selStart) {
				// If they clicked before the start date, reset the start date
				newStart = clickedDate;
			} else {
				// Perfect, valid end date!
				newEnd = clickedDate;
				setIsOpen(false); // Close calendar on successful range selection
			}
		}

		setSelStart(newStart);
		setSelEnd(newEnd);
		onChange?.({ start: newStart, end: newEnd });
	};

	return (
		<div className={cn('relative inline-block h-fit w-full max-w-sm', className)} ref={containerRef}>
			<button
				type='button'
				onClick={() => setIsOpen(!isOpen)}
				className={cn(
					'flex items-center justify-start w-full h-10 px-4 py-2 text-sm font-medium bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#092E44]/20',
					selStart || selEnd ? 'text-gray-900' : 'text-gray-500',
				)}>
				<CalendarIcon className='w-4 h-4 mr-2 text-gray-500' />
				{selStart ? (
					selEnd ? (
						<>
							{formatDate(selStart)} - {formatDate(selEnd)}
						</>
					) : (
						<>{formatDate(selStart)}</>
					)
				) : (
					'Filter by date...'
				)}
			</button>

			{isOpen && (
				<div className='absolute left-0 top-[calc(100%+8px)] z-50 w-[300px] bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden'>
					<div className='p-4'>
						<div className='flex items-center justify-between mb-4'>
							<button
								onClick={prevMonth}
								className='p-1.5 border border-gray-200 rounded-md hover:bg-gray-50 text-gray-600 transition-colors'>
								<ChevronLeft className='w-4 h-4' />
							</button>
							<span className='font-semibold text-gray-900 text-sm'>
								{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
							</span>
							<button
								onClick={nextMonth}
								className='p-1.5 border border-gray-200 rounded-md hover:bg-gray-50 text-gray-600 transition-colors'>
								<ChevronRight className='w-4 h-4' />
							</button>
						</div>

						<div className='grid grid-cols-7 gap-1 mb-2 text-center'>
							{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
								<span key={day} className='text-xs font-medium text-gray-500'>
									{day}
								</span>
							))}
						</div>

						<div className='grid grid-cols-7 gap-y-1 gap-x-1'>
							{Array.from({ length: firstDayOfMonth }).map((_, i) => (
								<div key={`empty-${i}`} className='w-8 h-8' />
							))}

							{Array.from({ length: daysInMonth }).map((_, i) => {
								const day = i + 1;
								const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

								const isStart = selStart?.getTime() === dateObj.getTime();
								const isEnd = selEnd?.getTime() === dateObj.getTime();
								const inRange = selStart && selEnd && dateObj > selStart && dateObj < selEnd;

								return (
									<button
										key={day}
										onClick={() => handleDateClick(day)}
										className={cn(
											'w-8 h-8 flex items-center justify-center text-sm rounded-md transition-colors',
											isStart || isEnd
												? 'bg-[#092E44] text-white font-medium shadow-md'
												: inRange
													? 'bg-[#092E44]/10 text-[#092E44]'
													: 'text-gray-700 hover:bg-gray-100',
										)}>
										{day}
									</button>
								);
							})}
						</div>
					</div>

					<div className='px-4 py-3 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between'>
						<span className='text-xs font-medium text-gray-500'>Timezone</span>
						<select className='text-xs border border-gray-200 rounded px-2 py-1 bg-white outline-none focus:ring-1 focus:ring-[#092E44]'>
							<option>Local</option>
							<option>UTC</option>
						</select>
					</div>
				</div>
			)}
		</div>
	);
};

export default DateRangePicker;
