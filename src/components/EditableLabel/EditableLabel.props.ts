import type { RefObject } from 'react';
import type { BgAccentColors } from '../../types/colors';

export type EditableLabelProps<T extends object> = {
  initialValue: string;
  initialEditMode?: boolean;
  onSave: (value: string) => void;
  onChange?: (value: string) => void;
  renderView: (
    props: {
      onClick: (e: React.MouseEvent) => void;
      onKeyDown: (e: React.KeyboardEvent) => void;
      ref: RefObject<HTMLDivElement>;
    } & T,
  ) => React.ReactNode;
  viewProps?: T;
  className?: string;
  appearance?: {
    height?: 'small' | 'medium' | 'large';
    isOutline?: boolean;
    color?: BgAccentColors;
  };
  externalEditMode?: {
    isEditModeOn: boolean;
    changeEditMode: (val: boolean) => void;
  };
  disableBlurComplete?: boolean;
  placeholder?: string;
};
