import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/types';

export interface LabelProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  text: string;
  appearence: BgAccentColors;
}
