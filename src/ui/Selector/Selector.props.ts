// import type { DetailedHTMLProps, SelectHTMLAttributes } from 'react';
import type { BgAccentColors } from '../../types/colors';
import type { Id } from '../../types/state';

export interface SelectorProps {
  // extends DetailedHTMLProps<
  //   SelectHTMLAttributes<HTMLSelectElement>,
  //   HTMLSelectElement
  // >
  options: { id: Id; title: string; color?: BgAccentColors }[];
  value: Id;
  style?: object;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: () => void;
  name?: string;
  ref?: React.Ref<HTMLSelectElement>;
}
