import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface TaskHeaderProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  text: string;
}
