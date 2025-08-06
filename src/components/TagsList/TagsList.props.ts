import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { Id, Tag } from '../../types/state';
import type { BgAccentColors } from '../../types/colors';

export interface TagsListProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  tags: Tag[];
  taskTags: Tag[];
  isEdit?: boolean;
  onAdd: (title: string, color: BgAccentColors, id?: Id) => void;
  onDelete: (id: Id) => void;
  addTagToTask: (id: Id) => void;
  removeTagFromTask: (id: Id) => void;
}
