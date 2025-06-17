import { useState, type FC } from 'react';
import type { KanbanColumnProps } from '.';
import styles from './KanbanColumn.module.scss';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import cn from 'classnames';
import { AddButton } from '../../ui/Buttons/AddButton';
import { DeleteButton } from '../../ui/Buttons/DeleteButton';
import { Label } from '../../ui/Label';

export const KanbanColumn: FC<KanbanColumnProps> = ({
  column,
  deleteColumn,
  updateColumnTitle,
  addTask,
  tasks,
  isOverlay,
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
              onChange={e => updateColumnTitle(e.target.value)}
            ></input>
          )}
          <DeleteButton onClick={deleteColumn}></DeleteButton>
        </div>

        <div
          className={cn(styles.taskList, {
            [styles.noScroll]: isDisabledScroll,
          })}
          ref={taskListRef}
        >
          <SortableContext items={column.tasks}>{tasks}</SortableContext>
        </div>

        <AddButton
          onClick={() => addTask({})}
          text="Add task"
          appearence="small"
        />
      </div>
    </div>
  );
};
