import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface TaskDescriptionProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  text: string;
}
