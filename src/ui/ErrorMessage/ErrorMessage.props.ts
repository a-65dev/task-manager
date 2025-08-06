import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface ErrorMessageProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  messageText: string | undefined;
}
