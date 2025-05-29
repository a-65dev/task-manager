import { type FC } from 'react';
import { type BoardTaskProps } from '.';
import styles from './BoardTask.module.scss';

export const BoardTask: FC<BoardTaskProps> = ({ title }: { title: string }) => {
  return <div className={styles.wrapper}>{title}</div>;
};
