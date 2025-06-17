import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { Column } from '../../types/state';

export interface StatusSelectorProps
  extends DetailedHTMLProps<
    HTMLAttributes<HTMLSelectElement>,
    HTMLSelectElement
  > {
  options: Column[];
}
