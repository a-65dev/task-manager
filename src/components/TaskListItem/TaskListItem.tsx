import { type FC } from 'react';
import type { TaskListItemProps } from '.';
import styles from './TaskListItem.module.scss'

export const TaskListItem: FC<TaskListItemProps> = (props) => {
  return (<div className={styles.wrapper} {...props}>
    TaskListItem component is mounted!
  </div>);
};