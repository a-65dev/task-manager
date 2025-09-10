import { type FC } from 'react';
import type { TextInputProps } from '.';
import styles from './TextInput.module.scss';
import cn from 'classnames';

export const TextInput: FC<TextInputProps> = props => {
  const { ref, className, ...rest } = props;
  return (
    <input
      type="text"
      className={cn(styles.input, className)}
      ref={ref}
      {...rest}
    />
  );
};
