import { type DetailedHTMLProps, type HTMLAttributes } from 'react';

export interface BoardTaskProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  title: string;
}
