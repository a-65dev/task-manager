import { type FC } from 'react';
import type { SelectorProps } from '.';
import styles from './Selector.module.scss';
import type { Id } from '../../types/state';

export const Selector: FC<SelectorProps> = props => {
  const { options, value = options[0]?.id, onChange, ...rest } = props;

  const getTitleById = (id: Id) => {
    return options.find(item => item.id === id)?.title;
  };

  return (
    <div className={styles.wrapper}>
      <select
        className={styles.selector}
        onChange={onChange}
        value={value}
        title={getTitleById(value)}
        {...rest}
      >
        {options.map(item => (
          <option
            key={item.id}
            value={item.id}
            className={styles.selectOption}
            data-color={item.color}
            title={item.title}
          >
            {item.title}
          </option>
        ))}
      </select>
    </div>
  );
};
