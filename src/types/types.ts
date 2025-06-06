import type { Tag } from '../ui/Tag';

export type Id = string;

export type Column = {
  id: Id;
  title: string;
};

export type Subtask = {
  id: Id;
  title: string;
  isDone: boolean;
};

interface SubtaskCallbacks {
  onToggle?: (id: string, checked: boolean) => void;
  onEdit?: (id: string, newLabel: string) => void;
  onDelete?: (id: string) => void;
  onAdd?: (newItem: Omit<Subtask, 'id'>) => void;
}

export interface SubtaskWithCallbacks extends Subtask, SubtaskCallbacks {}

export type BgAccentColors =
  | 'grey'
  | 'rose'
  | 'green'
  | 'lavender'
  | 'lightGray';

export type Tag = {
  id: Id;
  title: string;
  color: BgAccentColors;
};

export type Task = {
  id: Id;
  columnId: Id;
  title: string;
  description?: string;
  subTasks?: Subtask[];
  tags?: Tag[];
  deadline?: Date;
};

export interface PersistentTask extends Omit<Task, 'deadline'> {
  deadline?: string;
}
