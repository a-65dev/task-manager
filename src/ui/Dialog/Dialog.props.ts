import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface DialogProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  onClose: () => void;
}
