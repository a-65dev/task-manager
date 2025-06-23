import type { ButtonHTMLAttributes } from 'react';

export interface AddButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  appearance: 'big' | 'small';
  text?: string;
}
