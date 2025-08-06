import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { DraftSubtask, Id } from '../../types/state';

export interface SubtaskListProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  subtasks: DraftSubtask[];
  editMode?: boolean;
  onAdd?: (title: string, isDone: boolean) => void;
  onDelete?: (id: Id) => void;
  onUpdate: (id: Id, title: string, isDone: boolean) => void;
}
