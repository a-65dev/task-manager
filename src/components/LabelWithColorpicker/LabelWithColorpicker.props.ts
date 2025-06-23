import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';

export interface LabelWithColorpickerProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  externalEditMode?: {
    isEditModeOn: boolean;
    changeEditMode: (val: boolean) => void;
  };
  updateLabelTitle: (value: string) => void;
  labelTitle: string;
  initialColor: BgAccentColors;
  updateColor: (value: BgAccentColors) => void;
}
