import type { BgAccentColors } from '../../types/colors';

export type EditableLabelProps<T extends object> = {
  initialValue: string;
  onChange: (value: string) => void;
  renderView: (
    props: { onClick: (e: React.MouseEvent) => void } & T,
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
};
