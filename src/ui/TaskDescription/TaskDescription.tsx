import { type FC } from 'react';
import type { TaskDescriptionProps } from '.';
import styles from './TaskDescription.module.scss';

export const TaskDescription: FC<TaskDescriptionProps> = props => {
  const { text } = props;
  return (
    <div className={styles.wrapper} {...props}>
      {text}
    </div>
  );
};
