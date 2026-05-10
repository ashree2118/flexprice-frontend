import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchBarProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
	onChange?: (value: string) => void;
	onSearch?: (value: string) => void;
	debounceMs?: number;
	value?: string;
	containerClassName?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
	onChange,
	onSearch,
	debounceMs = 300,
	value = '',
	placeholder = 'Search...',
	className,
	containerClassName,
	...props
}) => {
	const [localValue, setLocalValue] = useState(value);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		setLocalValue(value);
	}, [value]);

	useEffect(() => {
		const handler = setTimeout(() => {
			if (onSearch) {
				onSearch(localValue);
			}
		}, debounceMs);

		return () => clearTimeout(handler);
	}, [localValue, debounceMs, onSearch]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = e.target.value;
		setLocalValue(newValue);
		if (onChange) {
			onChange(newValue);
		}
	};

	const handleClear = () => {
		setLocalValue('');
		if (onChange) onChange('');
		if (onSearch) onSearch('');
		inputRef.current?.focus();
	};

	return (
		<div className={cn('relative w-full min-w-[200px]', containerClassName)}>
			<Search className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none' />

			<input
				ref={inputRef}
				type='text'
				value={localValue}
				onChange={handleChange}
				placeholder={placeholder}
				className={cn(
					'w-full h-10 pl-10 pr-10 text-base bg-gray-100/50 border border-gray-200 rounded-md shadow-sm',
					'focus:bg-white focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 transition-colors',
					'placeholder:text-gray-400',
					className,
				)}
				{...props}
			/>

			{localValue && (
				<button
					type='button'
					onClick={handleClear}
					className='absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 rounded-md hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 focus:bg-white transition-colors'
					aria-label='Clear search'>
					<X className='w-4 h-4' />
				</button>
			)}
		</div>
	);
};

export default SearchBar;
