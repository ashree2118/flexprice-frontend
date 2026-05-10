import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface NavItem {
	name: string;
	href: string;
	icon: LucideIcon;
}

export interface SidebarNavProps {
	/** List of navigation items to display */
	items: NavItem[];
	/** The currently active URL path (used for highlighting) */
	activeHref?: string;
	/** Callback when a user clicks a nav item */
	onNavigate?: (href: string) => void;
	/** Optional controlled state for the sidebar collapse */
	isCollapsed?: boolean;
	/** Callback when the collapse toggle is clicked */
	onCollapseToggle?: (collapsed: boolean) => void;
	/** Additional CSS classes */
	className?: string;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
	items,
	activeHref,
	onNavigate,
	isCollapsed: controlledIsCollapsed,
	onCollapseToggle,
	className,
}) => {
	// Support both controlled and uncontrolled states
	const [localCollapsed, setLocalCollapsed] = useState(false);

	const collapsed = controlledIsCollapsed !== undefined ? controlledIsCollapsed : localCollapsed;

	const handleToggle = () => {
		const newState = !collapsed;
		setLocalCollapsed(newState);
		onCollapseToggle?.(newState);
	};

	const handleItemClick = (e: React.MouseEvent, href: string) => {
		e.preventDefault();
		onNavigate?.(href);
	};

	return (
		<aside
			className={cn(
				'flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300 ease-in-out',
				collapsed ? 'w-[72px]' : 'w-[260px]',
				className,
			)}>
			{/* Header / Logo Area */}
			<div
				className={cn(
					'flex items-center h-16 border-b border-gray-100 transition-all duration-300',
					collapsed ? 'justify-center px-0' : 'px-6',
				)}>
				<div className='flex items-center gap-3 overflow-hidden whitespace-nowrap'>
					{/* Placeholder for an actual logo icon */}
					<div className='w-8 h-8 bg-[#092E44] rounded-lg shrink-0 flex items-center justify-center'>
						<span className='text-white font-bold text-sm'>FP</span>
					</div>
					{!collapsed && <span className='text-lg font-bold text-[#092E44] tracking-tight'>FlexPrice</span>}
				</div>
			</div>

			{/* Navigation Links */}
			<nav className='flex-1 overflow-y-auto py-4 flex flex-col gap-1 px-3'>
				{items.map((item) => {
					const isActive = activeHref === item.href;
					const Icon = item.icon;

					return (
						<a
							key={item.name}
							href={item.href}
							onClick={(e) => handleItemClick(e, item.href)}
							title={collapsed ? item.name : undefined}
							className={cn(
								'group flex items-center gap-3 rounded-md px-3 py-2.5 transition-all duration-200',
								collapsed ? 'justify-center' : 'justify-start',
								isActive ? 'border border-gray-200 text-black shadow-sm' : 'text-black hover:bg-gray-100 hover:text-gray-900',
							)}>
							<Icon
								className={cn('w-5 h-5 shrink-0 transition-colors', isActive ? 'text-blue-700' : 'text-gray-700 group-hover:text-gray-900')}
							/>
							{!collapsed && <span className='font-Regular text-base whitespace-nowrap overflow-hidden'>{item.name}</span>}
						</a>
					);
				})}
			</nav>

			{/* Footer / Collapse Toggle */}
			<div className='p-3 border-t border-gray-100'>
				<button
					onClick={handleToggle}
					className={cn(
						'flex items-center justify-center w-full h-10 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-[#092E44]/20',
						!collapsed && 'justify-start px-3',
					)}>
					{collapsed ? (
						<ChevronRight className='w-5 h-5' />
					) : (
						<div className='flex items-center gap-3 w-full'>
							<ChevronLeft className='w-5 h-5 shrink-0' />
							<span className='text-sm font-medium whitespace-nowrap'>Collapse sidebar</span>
						</div>
					)}
				</button>
			</div>
		</aside>
	);
};

export default SidebarNav;
