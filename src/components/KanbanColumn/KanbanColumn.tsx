import { useEffect, useRef, useState, type FC } from 'react';
import type { KanbanColumnProps } from '.';
import styles from './KanbanColumn.module.scss';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import cn from 'classnames';
import { AddButton } from '../../ui/Buttons/AddButton';
import { DeleteButton } from '../../ui/Buttons/DeleteButton';
import type { BgAccentColors } from '../../types/colors';
import { useShowOnHover } from '../../hooks/useShowOnHover';
import { HorizontalGroupWithVisibility } from '../../ui/HorizontalGroup';
import { LabelWithColorpicker } from '../LabelWithColorpicker';

export const KanbanColumn: FC<KanbanColumnProps> = ({
  column,
  deleteColumn,
  updateColumn,
  addTask,
  renderTasks,
  isOverlay,
  taskListRef,
  isDisabledScroll,
}: KanbanColumnProps) => {
  const [editMode, setEditMode] = useState(false);
  const {
    hoverEventHandlers: hoverHandlers,
    isHovered,
    resetHover,
  } = useShowOnHover();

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

  useEffect(() => {
    if (!isDragging) resetHover();
  }, [isDragging, resetHover]);

  const style = { transition, transform: CSS.Translate.toString(transform) };

  if (isDragging) {
    return (
      <div
        className={cn(styles.columnWrapper, styles.dragged)}
        ref={setNodeRef}
        style={style}
      ></div>
    );
  }

  const hoverEventHandlers = editMode ? null : hoverHandlers;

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
          {...hoverEventHandlers}
        >
          <LabelWithColorpicker
            labelTitle={column.title}
            updateLabelTitle={(title: string) => updateColumn({ title })}
            externalEditMode={{
              isEditModeOn: editMode,
              changeEditMode: (val: boolean) => setEditMode(val),
            }}
            initialColor={column.color}
            updateColor={(color: BgAccentColors) => updateColumn({ color })}
          />

          <HorizontalGroupWithVisibility
            className={styles.actions}
            itemList={[<DeleteButton onClick={deleteColumn}></DeleteButton>]}
            isVisible={editMode || isHovered}
          ></HorizontalGroupWithVisibility>
        </div>

        <div
          className={cn(styles.taskList, {
            [styles.noScroll]: isDisabledScroll,
          })}
          ref={taskListRef}
        >
          <SortableContext
            strategy={verticalListSortingStrategy}
            items={column.tasks}
          >
            {renderTasks(editMode)}
          </SortableContext>
        </div>

        <AddButton
          onClick={addTask}
          text="Add task"
          appearance="small"
          disabled={editMode}
        />
      </div>
    </div>
  );
};
