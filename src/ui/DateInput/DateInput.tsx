import { type FC } from 'react';
import type { DateInputProps } from '.';
import styles from './DateInput.module.scss';

export const DateInput: FC<DateInputProps> = props => {
  return <input type="date" className={styles.dateInput} {...props} />;
};
