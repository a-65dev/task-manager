import { type FC } from 'react';
import { type TaskCardProps } from '.';
import styles from './TaskCard.module.scss';
import { DeleteButton, EditButton } from '../../ui/Buttons';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import cn from 'classnames';
import { Label } from '../../ui/Label';
import { TaskHeader } from '../../ui/TaskHeader';
import { TaskDescription } from '../../ui/TaskDescription';
import type { BgAccentColors } from '../../types/colors';
import { useShowOnHover } from '../../hooks/useShowOnHover';
import { HorizontalGroupWithVisibility } from '../../ui/HorizontalGroup';

export const TaskCard: FC<TaskCardProps> = ({
  task,
  subtasks = [],
  tags = [],
  deleteTask,
  isOverlay,
  onEdit,
  taskRefs,
  isDragDisabled = false,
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
    disabled: isDragDisabled,
  });
  const { hoverEventHandlers, isHovered: isHeaderHovered } = useShowOnHover();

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

  // const customTransition = transition
  //   ? transition.replace(/[\d.]+ms/, '600ms') // заменить длительность на 600ms
  //   : undefined;

  const style = { transition, transform: CSS.Translate.toString(transform) };

  return (
    <div
      className={cn(styles.wrapper, { [styles.dragged]: isDragging })}
      ref={el => {
        if (el) {
          setNodeRef(el);
          if (typeof taskRefs === 'function') {
            taskRefs(el);
          }
        }
      }}
      style={style}
    >
      <div
        className={cn(styles.taskHeader, { [styles.overlay]: isOverlay })}
        {...attributes}
        {...listeners}
        {...hoverEventHandlers}
      >
        <TaskHeader text={task.title} />
        <div className={styles.headerBtns}>
          <HorizontalGroupWithVisibility
            itemList={[
              <EditButton
                onClick={e => {
                  e.stopPropagation();
                  onEdit();
                }}
                key={'editBtn'}
              />,
              <DeleteButton
                onClick={() => deleteTask(task.id)}
                key={'deleteBtn'}
              />,
            ]}
            isVisible={isHeaderHovered}
          />
        </div>
      </div>

      {task.description && <TaskDescription text={task.description} />}
      {subtasks}
      {task.deadline && (
        <Label
          appearance={getColorByDate(task.deadline)}
          text={`Due ${Intl.DateTimeFormat().format(task.deadline)}`}
          style={{ alignSelf: 'start' }}
        />
      )}
      {tags}
    </div>
  );
};
