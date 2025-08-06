import type { HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';

export interface ColumnComposerProps extends HTMLAttributes<HTMLDivElement> {
  initialColor?: BgAccentColors;
  initialText?: string;
  placeholder?: string;
  hasCloseButton?: boolean;
  ref?: React.Ref<HTMLDivElement>;
  onClose: () => void;
  onSubmitColumn?: (data: { text: string; color: BgAccentColors }) => void;
  onCancel?: () => void;
  onDataChange?: (data: { text: string; color: BgAccentColors }) => void;
}
