import type { BgAccentColors } from '../../types/colors';

export interface LabelComposerProps {
  initialColor?: BgAccentColors;
  initialText?: string;
  placeholder?: string;
  onSubmit: (data: { text: string; color: BgAccentColors }) => void;
  onCancel?: () => void;
  onChange?: (data: { text: string; color: BgAccentColors }) => void;
}
