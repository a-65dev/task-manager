import { type FC } from 'react';
import { type BoardTaskProps } from '.';
import styles from './BoardTask.module.scss';
import { DeleteButton } from '../../ui/Buttons';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import cn from 'classnames';

export const BoardTask: FC<BoardTaskProps> = ({
  task,
  removeTask,
  isOverlay,
}) => {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = { transition, transform: CSS.Translate.toString(transform) };

  if (isDragging)
    return (
      <div
        className={cn(styles.wrapper, styles.dragged)}
        ref={setNodeRef}
        style={style}
      ></div>
    );

  return (
    <div className={styles.wrapper} ref={setNodeRef} style={style}>
      <div
        className={cn(styles.taskHeader, { [styles.overlay]: isOverlay })}
        {...attributes}
        {...listeners}
      >
        <div>{task.title}</div>
        <div className={styles.headerBtns}>
          <DeleteButton onClick={() => removeTask(task.id)}></DeleteButton>
        </div>
      </div>
    </div>
  );
};
