import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';

export interface LabelProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  text: string;
  appearance: BgAccentColors;
  isTag?: boolean;
}
