import { type FC } from 'react';
import type { TextInputProps } from '.';
import styles from './TextInput.module.scss';

export const TextInput: FC<TextInputProps> = props => {
  const { ref, ...rest } = props;
  return <input type="text" className={styles.input} ref={ref} {...rest} />;
};
