import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';

export interface TagWithDeleteButtonProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  text: string;
  appearance: BgAccentColors;
  onDelete: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
