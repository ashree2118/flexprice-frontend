import { Select, SelectContent, SelectGroup, SelectItem as ShadcnSelect, SelectTrigger } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Circle } from 'lucide-react';
import React from 'react';

export interface SelectOption {
	value: string;
	label: string;
	suffixIcon?: React.ReactNode;
	prefixIcon?: React.ReactNode;
	description?: string;
	disabled?: boolean;
}

export interface Props {
	options: SelectOption[];
	value?: string;
	defaultOpen?: boolean;
	placeholder?: string;
	label?: string;
	required?: boolean;
	description?: string;
	error?: string;
	onChange?: (value: string) => void;
	disabled?: boolean;
	isRadio?: boolean;
	className?: string;
	noOptionsText?: string;
	hideSelectedTick?: boolean;
	trigger?: React.ReactNode;
	contentClassName?: string;
}

const RadioSelectItem = React.forwardRef<
	React.ElementRef<typeof SelectPrimitive.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
	<SelectPrimitive.Item
		ref={ref}
		className={cn(
			'relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-8 pr-2 text-sm outline-none transition-colors',
			'focus:bg-gray-100 data-[highlighted]:bg-gray-100',
			'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
			className,
		)}
		{...props}>
		<span className='absolute left-2 top-1/2 -translate-y-1/2 flex h-4 w-4 justify-center'>
			<SelectPrimitive.ItemIndicator className='flex items-center justify-center w-full h-full'>
				<Circle className='size-2 text-black fill-current' />
			</SelectPrimitive.ItemIndicator>
			<Circle className='size-4 text-gray-400 absolute' />
		</span>
		<SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
	</SelectPrimitive.Item>
));

const FlexPriceSelect: React.FC<Props> = ({
	disabled = false,
	options,
	value,
	placeholder = 'Select an option',
	label = '',
	required = false,
	description,
	onChange,
	error,
	isRadio,
	className,
	noOptionsText,
	defaultOpen,
	hideSelectedTick = false,
	trigger,
	contentClassName,
}) => {
	return (
		<div className={cn('space-y-1.5 flex flex-col', className)}>
			{label && (
				<label className={cn('block text-sm font-medium break-words', disabled ? 'text-gray-400' : 'text-gray-900')}>
					{label}
					{required && <span className='text-red-500 ml-1'>*</span>}
				</label>
			)}

			<Select
				defaultOpen={defaultOpen}
				value={value}
				onValueChange={(newValue) => {
					if (onChange) {
						onChange(newValue === value ? '' : newValue);
					}
				}}
				disabled={disabled}>
				<SelectTrigger className={cn('w-full bg-white', disabled && 'cursor-not-allowed opacity-50')}>
					{trigger ? (
						trigger
					) : (
						<span className={cn('truncate', value ? 'text-gray-900' : 'text-gray-500')}>
							{value ? options.find((option) => option.value === value)?.label.trim() : placeholder}
						</span>
					)}
				</SelectTrigger>

				<SelectContent
					position='popper'
					sideOffset={4}
					className={cn(
						'w-[var(--radix-select-trigger-width)] max-h-[300px]',
						'bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden',
						contentClassName,
					)}>
					<SelectGroup className='p-1'>
						{options.length > 0 &&
							options.map((option) => {
								if (isRadio) {
									return (
										<RadioSelectItem
											key={option.value}
											value={option.value}
											disabled={option.disabled}
											className={cn(option.disabled && 'select-none cursor-not-allowed')}>
											<div className='flex flex-col w-full'>
												<span className='break-words font-medium'>{option.label}</span>
												{option.description && (
													<span className='text-xs text-gray-500 break-words whitespace-normal mt-0.5'>{option.description}</span>
												)}
											</div>
										</RadioSelectItem>
									);
								} else {
									return (
										<ShadcnSelect
											key={option.value}
											value={option.value}
											disabled={option.disabled}
											className={cn(
												'w-full cursor-pointer rounded-md py-2 transition-colors relative',
												'focus:none data-[highlighted]:bg-gray-100',
												option.disabled && 'select-none cursor-not-allowed opacity-50',
												hideSelectedTick ? 'px-2 [&>span:first-child]:hidden' : 'pl-8 pr-2',
											)}>
											<div className={cn('flex w-full items-center space-x-2', option.suffixIcon && 'pr-8')}>
												{option.prefixIcon && option.prefixIcon}
												<div className='flex flex-col w-full text-left'>
													<span className='break-words font-medium'>{option.label}</span>
													{option.description && (
														<span className='text-xs text-gray-500 break-words whitespace-normal mt-0.5'>{option.description}</span>
													)}
												</div>
												{option.suffixIcon && <span className='absolute right-2 top-1/2 -translate-y-1/2'>{option.suffixIcon}</span>}
											</div>
										</ShadcnSelect>
									);
								}
							})}
						{options.length === 0 && noOptionsText && (
							<div className='flex items-center justify-center p-3 text-sm text-gray-500'>{noOptionsText}</div>
						)}
					</SelectGroup>
				</SelectContent>
			</Select>

			{description && <p className='text-sm text-gray-500 break-words'>{description}</p>}
			{error && <p className='text-sm text-red-500 break-words font-medium'>{error}</p>}
		</div>
	);
};

export default FlexPriceSelect;
