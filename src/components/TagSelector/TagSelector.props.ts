import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';
import type { Tag, Id } from '../../types/state';

export interface TagSelectorProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  tags: Tag[];
  onAdd: (title: string, color: BgAccentColors) => void;
  onChoose: (id: Id) => void;
  onDelete: (id: Id) => void;
  onClose: () => void;
}
