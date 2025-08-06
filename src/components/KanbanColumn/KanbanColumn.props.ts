import type { ReactNode, RefCallback } from 'react';
import type { Column } from '../../types/state';
import type { BgAccentColors } from '../../types/colors';

type UpdateColumnPayload = {
  title?: string;
  color?: BgAccentColors;
};

export interface KanbanColumnProps {
  column: Column;
  deleteColumn: () => void;
  updateColumn: (payload: UpdateColumnPayload) => void;
  addTask: () => void;
  renderTasks: (editMode: boolean) => ReactNode;
  isOverlay?: boolean;
  taskListRef?: RefCallback<HTMLDivElement>;
  isDisabledScroll?: boolean;
}
