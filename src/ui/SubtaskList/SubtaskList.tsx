import { type FC } from 'react';
import type { SubtaskListProps } from '.';
import styles from './SubtaskList.module.scss';
import cn from 'classnames';

export const SubtaskList: FC<SubtaskListProps> = props => {
  const { subTasks } = props;
  return (
    <ul className={styles.list}>
      {subTasks.map(item => (
        <li key={item.id}>
          <label
            className={cn(styles.subTask, { [styles.checked]: item.isDone })}
          >
            <input
              type="checkbox"
              checked={item.isDone}
              onChange={e => item?.onToggle?.(item.id, e.target.checked)}
            />
            <span className={styles.checkmark} />
            {item.title}
          </label>
        </li>
      ))}
    </ul>
  );
};
