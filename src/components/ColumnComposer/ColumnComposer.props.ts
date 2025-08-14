import type { HTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';
import type { Id } from '../../types/state';

export interface ColumnComposerProps extends HTMLAttributes<HTMLDivElement> {
  initialColor?: BgAccentColors;
  initialText?: string;
  placeholder?: string;
  hasCloseButton?: boolean;
  ref?: React.Ref<HTMLDivElement>;
  onClose: () => void;
  onSubmitColumn?: (id: Id) => void;
}
