import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { BgAccentColors, BgAccentColorValues } from '../../types/colors';

export interface ColorPickerProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  initialColor?: BgAccentColors;
  availableColors?: Record<BgAccentColors, BgAccentColorValues>;
  onColorChange: (color: BgAccentColors) => void;
  position?: 'center' | 'right' | 'left';
}
