import { useRef, useState } from 'react';
import type { Id } from '../types/state';
interface ColumnRefs {
  [columnId: Id]: HTMLDivElement;
}

const SCROLL_ENABLE_DELAY_MS = 300;

export function useColumnScrollManagement() {
  const scrollableContainerRefs = useRef<ColumnRefs>({});
  const [scrollDisabledComlumnIds, setScrollDisabledColumnIds] = useState<Id[]>(
    [],
  );
  const timers = useRef<Record<string, number>>({});

  const enableColumnScroll = (colId: Id) => {
    if (timers.current[colId]) {
      clearTimeout(timers.current[colId]);
    }

    timers.current[colId] = setTimeout(() => {
      setScrollDisabledColumnIds(prev => prev.filter(id => id !== colId));
      delete timers.current[colId];
    }, SCROLL_ENABLE_DELAY_MS);
  };

  const temporarilyDisableColumnScroll = (colId: Id) => {
    if (scrollDisabledComlumnIds.includes(colId)) return;
    setScrollDisabledColumnIds(arr => [...arr, colId]);

    enableColumnScroll(colId);
  };

  const resetColumnScroll = () => {
    setScrollDisabledColumnIds([]);
    for (const id in timers.current) {
      clearTimeout(timers.current[id]);
      delete timers.current[id];
    }
  };

  return {
    temporarilyDisableColumnScroll,
    resetColumnScroll,
    scrollableContainerRefs,
    scrollDisabledComlumnIds,
  };
}
