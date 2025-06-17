import type { Subtask } from './state';

export type BgAccentColors =
  | 'grey'
  | 'rose'
  | 'green'
  | 'lavender'
  | 'lightGray';

interface SubtaskCallbacks {
  onToggle?: (id: string, checked: boolean) => void;
  onEdit?: (id: string, newLabel: string) => void;
  onDelete?: (id: string) => void;
  onAdd?: (newItem: Omit<Subtask, 'id'>) => void;
}

export interface SubtaskWithCallbacks extends Subtask, SubtaskCallbacks {}
