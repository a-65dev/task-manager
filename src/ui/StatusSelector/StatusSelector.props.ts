import type { DetailedHTMLProps, SelectHTMLAttributes } from 'react';
import type { Column } from '../../types/state';

export interface StatusSelectorProps
  extends DetailedHTMLProps<
    SelectHTMLAttributes<HTMLSelectElement>,
    HTMLSelectElement
  > {
  options: Column[];
}
