import { useState, type FC } from 'react';
import type { BoardColumnProps } from '.';
import styles from './BoardColumn.module.scss';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import plusIcon from '/plus.svg';
import trashIcon from '/delete.svg';
import cn from 'classnames';
import { BoardTask } from '../BoardTask';

export const BoardColumn: FC<BoardColumnProps> = ({
  column,
  removeColumn,
  updateColumnTitle,
  createTask,
  tasks,
}: BoardColumnProps) => {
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

  const style = { transition, transform: CSS.Transform.toString(transform) };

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
        <div className={styles.columnHeader} {...attributes} {...listeners}>
          {!editMode && (
            <span
              className={styles.columnTitle}
              onClick={() => setEditMode(true)}
            >
              {column.title}
            </span>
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

          <button className={styles.deleteBtn} onClick={removeColumn}>
            <img src={trashIcon} alt="Delete column" />
          </button>
        </div>
        <div className={styles.taskList}>
          {tasks?.map(task => (
            <BoardTask title={task.title} key={task.id}></BoardTask>
          ))}
        </div>

        <button
          className={styles.addTaskButton}
          onClick={() => createTask(column.id)}
        >
          <img src={plusIcon} alt="plus icon" />
          Add task
        </button>
      </div>
    </div>
  );
};
