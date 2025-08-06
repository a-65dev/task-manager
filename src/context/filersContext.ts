import { createContext, useContext } from 'react';
import type { SortOptions } from '../types/state';

export interface FiltersState {
  filter: string;
  sortBy: SortOptions;
  isBacklogVisible: boolean;
  setIsBacklogVisible: (value: boolean) => void;
  setFilter: (value: string) => void;
  setSortBy: (value: SortOptions) => void;
  resetFilters: () => void;
}

export const FiltersContext = createContext<FiltersState | undefined>(
  undefined,
);

export const useFiltersContext = () => {
  const context = useContext(FiltersContext);
  if (context === undefined) {
    throw new Error('useFiltersContext must be used within a FiltersProvider');
  }
  return context;
};
