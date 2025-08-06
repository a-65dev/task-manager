import {
  type DetailedHTMLProps,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import type { Task, Id } from '../../types/state';

export interface TaskCardProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  task: Task;
  tags?: ReactNode;
  subtasks?: ReactNode;
  deleteTask: (id: Id) => void;
  isOverlay?: boolean;
  onEdit: () => void;
  taskRefs: (el: HTMLDivElement) => void;
  isDragDisabled?: boolean;
}
