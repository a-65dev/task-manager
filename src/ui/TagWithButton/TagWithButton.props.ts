import type { BgAccentColors } from '../../types/colors';

type ButtonClickHandler =
  | (() => void)
  | ((event: React.MouseEvent<HTMLButtonElement>) => void);

type ButtonProps = {
  // className: string;
  onClick: ButtonClickHandler;
  type?: 'button';
};

export interface TagWithButtonProps {
  text: string;
  appearance: BgAccentColors;
  renderButton: (props: ButtonProps) => React.ReactNode;
  buttonProps: { onClick: ButtonClickHandler };
}
