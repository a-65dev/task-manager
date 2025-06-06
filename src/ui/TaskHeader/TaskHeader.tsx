import { type FC } from 'react';
import type { TaskHeaderProps } from '.';
import styles from './TaskHeader.module.scss';

export const TaskHeader: FC<TaskHeaderProps> = props => {
  const { text } = props;
  return (
    <div className={styles.wrapper} {...props}>
      {text}
    </div>
  );
};
