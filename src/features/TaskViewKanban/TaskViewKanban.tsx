import { useMemo, useRef, useState } from 'react';
import styles from './TaskViewKanban.module.scss';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { KanbanColumn } from '../../components/KanbanColumn';
import type { Column, Id, Task } from '../../types/types';
import { AddButton } from '../../ui/Buttons/AddButton';
import { TaskCard } from '../../components/TaskCard';
import throttle from 'lodash.throttle';
import { isElemHasScroll } from '../../helpers/domHelpers';
import { useOutletContext } from 'react-router-dom';
import { type TaskManagerContext } from '../../types/context';

interface ColumnRefs {
  [columnId: Id]: HTMLDivElement;
}

export default function TaskViewKanban() {
  const {
    tasks,
    columns,
    switchColumns,
    updateColumnTitle,
    removeColumn,
    createNewColumn,
    switchTasks,
    switchTaskColumn,
    removeTask,
    createTask,
  } = useOutletContext<TaskManagerContext>();

  const [activeColumn, setAciveColumn] = useState<Column | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [disabledScrollColumns, setDisabledScrollColumns] = useState<Id[]>([]);
  const taskListRefs = useRef<ColumnRefs>({});
  const lastOverId = useRef<Id | null>(null);
  const timers = useRef<Record<string, number>>({});

  const columnsIds = useMemo(() => columns.map(col => col.id), [columns]);

  console.log('render');

  const enableColumnScroll = (colId: Id) => {
    if (timers.current[colId]) {
      clearTimeout(timers.current[colId]);
    }

    timers.current[colId] = setTimeout(() => {
      setDisabledScrollColumns(prev => prev.filter(id => id !== colId));
      delete timers.current[colId];
    }, 300);
  };

  const disableColumnScroll = (colId: Id) => {
    if (disabledScrollColumns.includes(colId)) return;
    setDisabledScrollColumns(arr => [...arr, colId]);

    enableColumnScroll(colId);
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
  );

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Column') {
      setAciveColumn(event.active.data.current.column);
      return;
    }

    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
      return;
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setAciveColumn(null);
    setActiveTask(null);
    setDisabledScrollColumns([]);

    if (!over) return;

    if (
      active.data.current?.type === 'Column' &&
      over.data.current?.type === 'Column'
    ) {
      switchColumns(active.id as Id, over.id as Id);
    }
  };

  const onDragOver = useMemo(
    () =>
      throttle((event: DragOverEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        if (lastOverId.current === over.id) return;
        lastOverId.current = over.id as Id;

        const activeElem = active.data.current;
        const overElem = over.data.current;

        if (activeElem?.type === 'Task') {
          const overColumnId = overElem?.task?.columnId ?? over.id;
          const activeTaskColumnId = activeElem?.task.columnId as Id;

          if (activeTaskColumnId !== overColumnId) {
            if (!isElemHasScroll(taskListRefs.current[activeTaskColumnId])) {
              disableColumnScroll(activeTaskColumnId);
            }
          }

          if (overElem?.type === 'Task') {
            switchTasks(activeElem.task.id, overElem.task.id);
          } else {
            switchTaskColumn(activeElem.task.id, overColumnId);
          }
        }
      }, 50),
    [],
  );

  return (
    <div className={styles.boardWrapper}>
      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragOver={onDragOver}
      >
        <SortableContext items={columnsIds}>
          {columns.map(col => (
            <KanbanColumn
              key={col.id}
              column={col}
              removeColumn={() => removeColumn(col.id)}
              updateColumnTitle={updateColumnTitle}
              removeTask={removeTask}
              createTask={createTask}
              tasks={tasks.filter(task => task.columnId === col.id)}
              taskListRef={(el: HTMLDivElement) => {
                taskListRefs.current[col.id] = el;
              }}
              isDisabledScroll={disabledScrollColumns.includes(col.id)}
            ></KanbanColumn>
          ))}
        </SortableContext>

        {/* <StatusSelector options={columns}></StatusSelector>
        <input
          type="date"
          style={{
            fontSize: '14px',
            backgroundColor: 'var(--bg-color)',
            color: 'var(--text-color)',
            borderRadius: '4px',
            border: 'none',
            padding: '8px',
          }}
        /> */}

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <KanbanColumn
                isOverlay
                removeTask={removeTask}
                column={activeColumn}
                removeColumn={() => removeColumn(activeColumn.id)}
                updateColumnTitle={updateColumnTitle}
                createTask={() => {}}
                tasks={tasks.filter(task => task.columnId === activeColumn.id)}
              />
            )}
            {activeTask && (
              <TaskCard isOverlay removeTask={removeTask} task={activeTask} />
            )}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>

      <AddButton text="Add Column" appearence="big" onClick={createNewColumn} />
    </div>
  );
}

export const Component = TaskViewKanban;
