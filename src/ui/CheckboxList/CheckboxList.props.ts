import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { Id } from '../../types/state';

interface CheckboxListItem {
  id: Id;
  title: string;
  isDone: boolean;
  onToggle?: (isDone: boolean) => void;
  onEdit?: (title: string) => void;
  onDelete?: () => void;
  onAdd?: (newItem: Pick<CheckboxListItem, 'title' | 'isDone'>) => void;
  isEditing: boolean;
}

export interface CheckboxListProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  items: CheckboxListItem[];
  editMode?: boolean;
}
