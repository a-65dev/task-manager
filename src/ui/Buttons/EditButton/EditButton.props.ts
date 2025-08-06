import type { ButtonHTMLAttributes } from 'react';

export interface EditButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
}
