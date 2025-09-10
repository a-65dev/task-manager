import { useState } from 'react';
import { FiltersContext } from './filersContext';
import type { SortOptions } from '../types/state';

export const FiltersProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [filter, setFilter] = useState('');
  const [isArchiveVisible, setIsArchiveVisible] = useState(false);
  const [sortBy, setSortBy] = useState<SortOptions>('unsorted');

  const resetFilters = () => {
    setFilter('');
    setSortBy('unsorted');
  };

  return (
    <FiltersContext.Provider
      value={{
        filter,
        sortBy,
        isArchiveVisible,
        setIsArchiveVisible,
        setFilter,
        setSortBy,
        resetFilters,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};
