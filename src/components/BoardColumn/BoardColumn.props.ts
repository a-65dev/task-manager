import type { Column, Id, Task } from '../../types/types';

export interface BoardColumnProps {
  column: Column;
  removeColumn: () => void;
  updateColumnTitle: (id: Id, title: string) => void;
  createTask: (id: Id) => void;
  removeTask: (id: Id) => void;
  tasks?: Task[];
  isOverlay?: boolean;
}
