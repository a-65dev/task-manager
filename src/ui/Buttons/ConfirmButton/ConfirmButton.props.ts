import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface ConfirmButtonProps
  extends DetailedHTMLProps<
    HTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  text?: string;
}
