import React from 'react';
import { CheckCircle2, Clock, AlertCircle, FileText, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type InvoiceStatus = 'paid' | 'pending' | 'open' | 'failed' | 'uncollectible' | 'draft' | string;

export interface InvoiceStatusBadgeProps {
	status: InvoiceStatus;
	/** Optional CSS classes to override sizing or layout (e.g., w-full) */
	className?: string;
}

export const InvoiceStatusBadge: React.FC<InvoiceStatusBadgeProps> = ({ status, className }) => {
	// Helper to map statuses to their specific icon and stroke color
	const getStatusConfig = (status: string): { icon: LucideIcon; iconColor: string; label: string } => {
		const normalizedStatus = status.toLowerCase();

		switch (normalizedStatus) {
			case 'paid':
				// Green check
				return { icon: CheckCircle2, iconColor: 'text-[#16A34A]', label: 'Paid' };
			case 'pending':
				// Amber clock
				return { icon: Clock, iconColor: 'text-[#D97706]', label: 'Pending' };
			case 'open':
				// Blue clock
				return { icon: Clock, iconColor: 'text-[#3B82F6]', label: 'Open' };
			case 'overdue':
			case 'failed':
			case 'uncollectible':
				// Red alert exclamation
				return {
					icon: AlertCircle,
					iconColor: 'text-[#DC2626]',
					label: status.charAt(0).toUpperCase() + status.slice(1),
				};
			case 'draft':
				// Gray document
				return { icon: FileText, iconColor: 'text-gray-500', label: 'Draft' };
			default:
				// Fallback for unknown statuses
				return {
					icon: FileText,
					iconColor: 'text-gray-500',
					label: status.charAt(0).toUpperCase() + status.slice(1),
				};
		}
	};

	const { icon: Icon, iconColor, label } = getStatusConfig(status);

	return (
		<div className={cn('inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-900', className)}>
			<Icon className={cn('w-5 h-5', iconColor)} strokeWidth={2} />
			{label}
		</div>
	);
};

export default InvoiceStatusBadge;
