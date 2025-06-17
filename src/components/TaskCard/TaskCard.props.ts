import { type DetailedHTMLProps, type HTMLAttributes } from 'react';
import type { Task, Id } from '../../types/state';

export interface TaskCardProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  task: Task;
  deleteTask: (id: Id) => void;
  isOverlay?: boolean;
}
