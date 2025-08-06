import type { InputHTMLAttributes, RefObject } from 'react';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: RefObject<HTMLInputElement | null>;
}
