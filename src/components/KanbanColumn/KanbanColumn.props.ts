import type { ReactNode, RefCallback } from 'react';
import type { Column, Task } from '../../types/state';
import type { BgAccentColors } from '../../types/colors';

type UpdateColumnPayload = {
  title?: string;
  color?: BgAccentColors;
};

export interface KanbanColumnProps {
  column: Column;
  deleteColumn: () => void;
  updateColumn: (payload: UpdateColumnPayload) => void;
  addTask: (task: Partial<Omit<Task, 'id'>>) => void;
  tasks: ReactNode;
  isOverlay?: boolean;
  taskListRef?: RefCallback<HTMLDivElement>;
  isDisabledScroll?: boolean;
}
