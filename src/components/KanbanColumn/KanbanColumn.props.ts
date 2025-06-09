import type { RefCallback } from 'react';
import type { Column, Id, Task } from '../../types/types';

export interface KanbanColumnProps {
  column: Column;
  removeColumn: () => void;
  updateColumnTitle: (id: Id, title: string) => void;
  createTask: (id: Id) => void;
  removeTask: (id: Id) => void;
  tasks: Task[];
  isOverlay?: boolean;
  taskListRef?: RefCallback<HTMLDivElement>;
  isDisabledScroll?: boolean;
}
