import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { UsageBar } from './UsageBar';

describe('UsageBar Component', () => {
	it('renders labels, usage numbers, and units correctly', () => {
		render(<UsageBar label='API Requests' used={500} entitled={1000} unit='reqs' />);

		expect(screen.getByText('API Requests')).toBeInTheDocument();

		expect(screen.getByText('500')).toBeInTheDocument();
		// regex to match " / 1,000 " inside the parent span
		expect(screen.getByText(/1,000/)).toBeInTheDocument();
		expect(screen.getByText('reqs')).toBeInTheDocument();
	});

	it('does not show the warning message when usage is safely below threshold', () => {
		render(<UsageBar label='Seats' used={5} entitled={10} criticalThreshold={90} />);

		expect(screen.queryByText('Approaching limit capacity')).not.toBeInTheDocument();
	});

	it('displays the critical warning text when usage exceeds the threshold', () => {
		render(<UsageBar label='Storage' used={95} entitled={100} criticalThreshold={90} />);

		const warning = screen.getByText('Approaching limit capacity');
		expect(warning).toBeInTheDocument();
		expect(warning).toHaveClass('text-[#DC2626]');
	});
});
