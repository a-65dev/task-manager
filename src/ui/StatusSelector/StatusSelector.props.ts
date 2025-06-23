import type { DetailedHTMLProps, SelectHTMLAttributes } from 'react';
import type { Column, Id } from '../../types/state';

export interface StatusSelectorProps
  extends DetailedHTMLProps<
    SelectHTMLAttributes<HTMLSelectElement>,
    HTMLSelectElement
  > {
  options: Column[];
  initialColumnId: Id;
}
