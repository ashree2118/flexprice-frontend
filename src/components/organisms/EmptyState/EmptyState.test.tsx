import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { EmptyState } from './EmptyState';

describe('EmptyState Component', () => {
	it('renders the headline and subtext correctly', () => {
		render(<EmptyState headline='No invoices found' subtext='Create your first invoice to get started.' />);

		expect(screen.getByText('No invoices found')).toBeInTheDocument();
		expect(screen.getByText('Create your first invoice to get started.')).toBeInTheDocument();
		// Action button shouldn't exist if not provided
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	it('renders the CTA button and fires onAction when clicked', async () => {
		const mockAction = vi.fn();
		const user = userEvent.setup();

		render(<EmptyState headline='Welcome' subtext="Let's go" actionLabel='Get Started' onAction={mockAction} />);

		const button = screen.getByRole('button', { name: 'Get Started' });
		expect(button).toBeInTheDocument();

		await user.click(button);
		expect(mockAction).toHaveBeenCalledTimes(1);
	});
});
