import { type FC } from 'react';
import { type BoardTaskProps } from '.';
import styles from './BoardTask.module.scss';
import { DeleteButton } from '../../ui/Buttons';

export const BoardTask: FC<BoardTaskProps> = ({ task, removeTask }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.taskHeader}>
        <div>{task.title}</div>
        <div className={styles.headerBtns}>
          <DeleteButton onClick={() => removeTask(task.id)}></DeleteButton>
        </div>
      </div>
    </div>
  );
};
