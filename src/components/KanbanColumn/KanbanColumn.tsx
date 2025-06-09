import { useMemo, useState, type FC } from 'react';
import type { KanbanColumnProps } from '.';
import styles from './KanbanColumn.module.scss';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import cn from 'classnames';
import { TaskCard } from '../TaskCard';
import { AddButton } from '../../ui/Buttons/AddButton';
import { DeleteButton } from '../../ui/Buttons/DeleteButton';
import { Label } from '../../ui/Label';

export const KanbanColumn: FC<KanbanColumnProps> = ({
  column,
  removeColumn,
  updateColumnTitle,
  createTask,
  tasks = [],
  isOverlay,
  removeTask,
  taskListRef,
  isDisabledScroll,
}: KanbanColumnProps) => {
  const [editMode, setEditMode] = useState(false);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
    disabled: editMode,
  });

  const style = { transition, transform: CSS.Translate.toString(transform) };

  const tasksIds = useMemo(() => {
    return tasks?.map(task => task.id);
  }, [tasks]);

  if (isDragging)
    return (
      <div
        className={cn(styles.columnWrapper, styles.dragged)}
        ref={setNodeRef}
        style={style}
      ></div>
    );

  return (
    <div className={styles.columnWrapper} ref={setNodeRef} style={style}>
      <div className={styles.column}>
        <div
          className={cn(styles.columnHeader, {
            [styles.overlay]: isOverlay,
            [styles.disableDrag]: editMode,
          })}
          {...attributes}
          {...listeners}
        >
          {!editMode && (
            <Label
              className={styles.columnTitle}
              onClick={() => setEditMode(true)}
              text={column.title}
              appearence={'lightGray'}
            ></Label>
          )}
          {editMode && (
            <input
              className={styles.columnTitleInput}
              autoFocus
              value={column.title}
              onBlur={() => setEditMode(false)}
              onKeyDown={e => {
                if (e.key !== 'Enter') return;
                setEditMode(false);
              }}
              onChange={e => updateColumnTitle(column.id, e.target.value)}
            ></input>
          )}
          <DeleteButton onClick={removeColumn}></DeleteButton>
        </div>

        <div
          className={cn(styles.taskList, {
            [styles.noScroll]: isDisabledScroll,
          })}
          ref={taskListRef}
        >
          <SortableContext items={tasksIds}>
            {tasks?.map(task => (
              <TaskCard
                task={task}
                removeTask={removeTask}
                key={task.id}
              ></TaskCard>
            ))}
          </SortableContext>
        </div>

        <AddButton
          onClick={() => createTask(column.id)}
          text="Add task"
          appearence={'small'}
        />
      </div>
    </div>
  );
};
