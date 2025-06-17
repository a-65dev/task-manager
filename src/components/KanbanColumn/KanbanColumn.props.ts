import type { ReactNode, RefCallback } from 'react';
import type { Column, Task } from '../../types/state';

export interface KanbanColumnProps {
  column: Column;
  deleteColumn: () => void;
  updateColumnTitle: (title: string) => void;
  addTask: (task: Partial<Omit<Task, 'id'>>) => void;
  tasks: ReactNode;
  isOverlay?: boolean;
  taskListRef?: RefCallback<HTMLDivElement>;
  isDisabledScroll?: boolean;
}
