// import type { DetailedHTMLProps, SelectHTMLAttributes } from 'react';
import type { Column, Id } from '../../types/state';

export interface StatusSelectorProps {
  // extends DetailedHTMLProps<
  //   SelectHTMLAttributes<HTMLSelectElement>,
  //   HTMLSelectElement
  // >
  options: Column[];
  value: Id;
  onChange: (value: Id) => void;
  onBlur?: () => void;
  name?: string;
  ref?: React.Ref<HTMLSelectElement>;
  withAddButton?: boolean;
}
