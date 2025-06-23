import { type FC } from 'react';
import type { StatusSelectorProps } from '.';
import styles from './StatusSelector.module.scss';

export const StatusSelector: FC<StatusSelectorProps> = props => {
  const { options } = props;
  return (
    <select className={styles.selector} {...props}>
      {options.map(item => (
        <option
          key={item.id}
          value={item.title}
          className={styles.selectOption}
        >
          {item.title}
        </option>
      ))}
    </select>
  );
};
