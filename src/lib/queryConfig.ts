import { QueryClient, UseQueryOptions, DefaultError, QueryKey } from '@tanstack/react-query';

// --- 1. Define the Presets ---
const MINUTE = 60 * 1000;

export const QUERY_PRESETS = {
	// For fast-moving data like active usage or live dashboard feeds
	REALTIME: { staleTime: 0, gcTime: 10 * MINUTE },
	// The standard default (5 min stale, 10 min garbage collection)
	DEFAULT: { staleTime: 5 * MINUTE, gcTime: 10 * MINUTE },
	// For rarely changing data like plan pricing, feature flags, or tax codes
	STATIC: { staleTime: 30 * MINUTE, gcTime: 60 * MINUTE },
} as const;

export type QueryPresetKey = keyof typeof QUERY_PRESETS;

// --- 2. The Configuration Utility ---
/**
 * A type-safe wrapper around React Query v5's `queryOptions`.
 * Applies the requested preset, while still allowing explicit property overrides.
 */
export function createQueryConfig<
	TQueryFnData = unknown,
	TError = DefaultError,
	TData = TQueryFnData,
	TQueryKey extends QueryKey = QueryKey,
>(
	options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey> & { preset?: QueryPresetKey },
): UseQueryOptions<TQueryFnData, TError, TData, TQueryKey> {
	const { preset = 'DEFAULT', ...restOptions } = options;

	return {
		...QUERY_PRESETS[preset],
		...restOptions, // Specific call-site overrides take precedence
	};
}

// --- 3. The Global Query Client ---
// Use this in your <QueryClientProvider client={queryClient}> at the root of your app
export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			...QUERY_PRESETS.DEFAULT,
			retry: 1,
			refetchOnWindowFocus: false,
		},
	},
});
