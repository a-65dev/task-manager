import { type FC } from 'react';
import type { SelectorProps } from '.';
import styles from './Selector.module.scss';

export const Selector: FC<SelectorProps> = props => {
  const { options, value = options[0]?.id, onChange, ...rest } = props;

  return (
    <div className={styles.wrapper}>
      <select
        className={styles.selector}
        onChange={onChange}
        value={value}
        {...rest}
      >
        {options.map(item => (
          <option
            key={item.id}
            value={item.id}
            className={styles.selectOption}
            data-color={item.color}
          >
            {item.title}
          </option>
        ))}
      </select>
    </div>
  );
};
