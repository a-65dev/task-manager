import type { ButtonHTMLAttributes } from 'react';

export interface ConfirmButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
}
