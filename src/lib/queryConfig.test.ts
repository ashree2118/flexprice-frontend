import { describe, it, expect } from 'vitest';
import { createQueryConfig, QUERY_PRESETS } from './queryConfig';

describe('createQueryConfig Caching Behavior', () => {
	const mockQueryFn = async () => 'data';

	it('applies the DEFAULT preset (5m stale, 10m gc) when no preset is specified', () => {
		const config = createQueryConfig({
			queryKey: ['test-default'],
			queryFn: mockQueryFn,
		});

		expect(config.staleTime).toBe(300000); // 5 * 60 * 1000
		expect(config.gcTime).toBe(600000); // 10 * 60 * 1000
	});

	it('applies the REALTIME preset (0 staleTime) correctly', () => {
		const config = createQueryConfig({
			queryKey: ['test-realtime'],
			queryFn: mockQueryFn,
			preset: 'REALTIME',
		});

		expect(config.staleTime).toBe(0);
		expect(config.gcTime).toBe(QUERY_PRESETS.REALTIME.gcTime);
	});

	it('applies the STATIC preset (30m staleTime) correctly', () => {
		const config = createQueryConfig({
			queryKey: ['test-static'],
			queryFn: mockQueryFn,
			preset: 'STATIC',
		});

		expect(config.staleTime).toBe(1800000); // 30 * 60 * 1000
	});

	it('allows call-site overrides to supersede preset values', () => {
		const config = createQueryConfig({
			queryKey: ['test-override'],
			queryFn: mockQueryFn,
			preset: 'STATIC',
			staleTime: 999, // Explicit override
		});

		// The override should win, despite the STATIC preset asking for 30 mins
		expect(config.staleTime).toBe(999);
		// The gcTime should remain untouched from the STATIC preset
		expect(config.gcTime).toBe(QUERY_PRESETS.STATIC.gcTime);
	});
});
