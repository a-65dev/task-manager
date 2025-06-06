import type { ButtonHTMLAttributes } from 'react';

export interface AddButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  appearence: 'big' | 'small';
  text?: string;
}
