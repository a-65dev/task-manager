import { type DetailedHTMLProps, type HTMLAttributes } from 'react';
import type { Id, Task } from '../../types/types';

export interface BoardTaskProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  task: Task;
  removeTask: (id: Id) => void;
  isOverlay?: boolean;
}
