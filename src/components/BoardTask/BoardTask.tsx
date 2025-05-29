import { type FC } from 'react';
import { type BoardTaskProps } from '.';
import styles from './BoardTask.module.scss';

export const BoardTask: FC<BoardTaskProps> = ({ task }) => {
  return <div className={styles.wrapper}>{task.title}</div>;
};
