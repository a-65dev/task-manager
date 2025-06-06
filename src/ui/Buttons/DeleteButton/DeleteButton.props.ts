import type { ButtonHTMLAttributes } from 'react';

export interface DeleteButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  isVisible?: boolean;
}
