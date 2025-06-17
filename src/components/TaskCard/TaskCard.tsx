import { useState, type FC } from 'react';
import { type TaskCardProps } from '.';
import styles from './TaskCard.module.scss';
import { DeleteButton } from '../../ui/Buttons';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import cn from 'classnames';
// import { HorizontalGroup } from '../../ui/HorizontalGroup';
import { Label } from '../../ui/Label';
// import { Tag } from '../../ui/Tag';
import { TaskHeader } from '../../ui/TaskHeader';
import { TaskDescription } from '../../ui/TaskDescription';
// import { SubtaskList } from '../../ui/SubtaskList';
import type { BgAccentColors } from '../../types/types';

export const TaskCard: FC<TaskCardProps> = ({
  task,
  deleteTask,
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
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);

  const getColorByDate = (deadline: Date): BgAccentColors => {
    const now = new Date();
    const hoursDiff = Math.round(
      (now.getTime() - deadline.getTime()) / 3600000,
    );
    if (hoursDiff < 0) {
      return 'rose';
    }
    if (hoursDiff < 24) {
      return 'lavender';
    }
    return 'green';
  };

  const style = { transition, transform: CSS.Translate.toString(transform) };

  return (
    <div
      className={cn(styles.wrapper, { [styles.dragged]: isDragging })}
      ref={setNodeRef}
      style={style}
    >
      <div
        className={cn(styles.taskHeader, { [styles.overlay]: isOverlay })}
        {...attributes}
        {...listeners}
        onMouseEnter={() => setIsHeaderHovered(true)}
        onMouseLeave={() => setIsHeaderHovered(false)}
      >
        <TaskHeader text={task.title} />
        <div className={styles.headerBtns}>
          <DeleteButton
            onClick={() => deleteTask(task.id)}
            isVisible={isHeaderHovered}
          />
        </div>
      </div>

      {task.description && <TaskDescription text={task.description} />}
      {/* {task.subTasks && <SubtaskList subTasks={task.subTasks} />} */}
      {task.deadline && (
        <Label
          appearence={getColorByDate(task.deadline)}
          text={`Due ${Intl.DateTimeFormat().format(task.deadline)}`}
          style={{ alignSelf: 'start' }}
        />
      )}
      {/* {task.tags && (
        <HorizontalGroup
          itemList={task.tags.map(tag => (
            <Tag text={tag.title} appearence={tag.color} key={tag.id} />
          ))}
        />
      )} */}
    </div>
  );
};
