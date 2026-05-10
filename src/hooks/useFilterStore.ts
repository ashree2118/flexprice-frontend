import { useEffect, useCallback } from 'react';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type FilterRecord = Record<string, any>;

interface GlobalFilterState {
	routes: Record<string, FilterRecord>;
	setFilter: (route: string, key: string, value: any) => void;
	setAllFilters: (route: string, filters: FilterRecord) => void;
	resetFilters: (route: string) => void;
	getFilters: (route: string) => FilterRecord;
}

// 1. The core Zustand store using sessionStorage
const useGlobalFilterStore = create<GlobalFilterState>()(
	persist(
		(set, get) => ({
			routes: {},
			setFilter: (route, key, value) =>
				set((state) => ({
					routes: {
						...state.routes,
						[route]: {
							...(state.routes[route] || {}),
							[key]: value,
						},
					},
				})),
			setAllFilters: (route, filters) =>
				set((state) => ({
					routes: {
						...state.routes,
						[route]: filters,
					},
				})),
			resetFilters: (route) =>
				set((state) => ({
					routes: {
						...state.routes,
						[route]: {},
					},
				})),
			getFilters: (route) => get().routes[route] || {},
		}),
		{
			name: 'flexprice-filters',
			storage: createJSONStorage(() => sessionStorage),
		},
	),
);

// 2. The cleanly exposed Hook for components
export function useFilterStore(routeKey: string) {
	const globalStore = useGlobalFilterStore();
	const filters = globalStore.routes[routeKey] || {};

	// SYNC 1: Read fingerprint from URL on mount (enables bookmarking/sharing)
	useEffect(() => {
		if (typeof window === 'undefined') return;

		const params = new URLSearchParams(window.location.search);
		const fingerprint = params.get('f');

		if (fingerprint) {
			try {
				// Decode the shallow base64 fingerprint back into state
				const decoded = JSON.parse(atob(fingerprint));
				globalStore.setAllFilters(routeKey, decoded);
			} catch (error) {
				console.error('Failed to parse URL filter fingerprint', error);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [routeKey]);

	// SYNC 2: Write shallow fingerprint to URL without triggering re-renders
	useEffect(() => {
		if (typeof window === 'undefined') return;

		const url = new URL(window.location.href);

		if (Object.keys(filters).length === 0) {
			url.searchParams.delete('f');
		} else {
			// Encode the filter object to a single shallow query parameter
			const fingerprint = btoa(JSON.stringify(filters));
			url.searchParams.set('f', fingerprint);
		}

		// Use replaceState to update URL silently (avoids history bloat)
		window.history.replaceState(null, '', url.toString());
	}, [filters]);

	const setFilter = useCallback(
		(key: string, value: any) => {
			// Automatically strip empty strings/nulls to keep the fingerprint tiny
			if (value === '' || value === null || value === undefined) {
				const currentFilters = { ...globalStore.getFilters(routeKey) };
				delete currentFilters[key];
				globalStore.setAllFilters(routeKey, currentFilters);
			} else {
				globalStore.setFilter(routeKey, key, value);
			}
		},
		[routeKey, globalStore],
	);

	const resetFilters = useCallback(() => {
		globalStore.resetFilters(routeKey);
	}, [routeKey, globalStore]);

	const getFilters = useCallback(() => {
		return globalStore.getFilters(routeKey);
	}, [routeKey, globalStore]);

	return { filters, setFilter, resetFilters, getFilters };
}
