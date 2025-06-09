// TaskManagerContext.ts
import type { Column, Id, Task } from './types';

export interface TaskManagerContext {
  tasks: Task[];
  columns: Column[];
  switchColumns: (col1Id: Id, col2Id: Id) => void;
  updateColumnTitle: (id: Id, title: string) => void;
  removeColumn: (id: Id) => void;
  createNewColumn: () => void;
  switchTasks: (taskId: Id, task2Id: Id) => void;
  switchTaskColumn: (taskId: Id, toColumn: Id) => void;
  removeTask: (id: Id) => void;
  createTask: (columnId: Id) => void;
}
