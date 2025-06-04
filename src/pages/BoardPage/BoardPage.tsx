import { useMemo, useRef, useState } from 'react';
import styles from './BoardPage.module.scss';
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
import { arrayMove, SortableContext } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { BoardColumn } from '../../components/BoardColumn';
import type { Column, Id, Task } from '../../types/types';
import { AddButton } from '../../ui/Buttons/AddButton';
import { BoardTask } from '../../components/BoardTask';

interface ColumnRefs {
  [columnId: Id]: HTMLDivElement;
}

const SCROLL_TOGGLE_DELAY = 400;

export default function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [columns, setColumns] = useState<Column[]>([]);
  const columnsIds = useMemo(() => columns.map(col => col.id), [columns]);
  const [activeColumn, setAciveColumn] = useState<Column | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [disabledScrollColumn, setDisabledScrollColumn] = useState<Id | null>(
    null,
  );
  const taskListRefs = useRef<ColumnRefs>({});
  const timerRef = useRef<number | null>(null);

  console.log('render');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
  );

  const createNewColumn = () => {
    const newColumn: Column = {
      id: crypto.randomUUID(),
      title: `Column ${columns.length + 1}`,
    };
    setColumns([...columns, newColumn]);
  };

  const removeColumn = (id: Id) => {
    setColumns(columns.filter(col => col.id !== id));
  };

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
    setDisabledScrollColumn(null);

    if (!over) return;

    setColumns(columns => {
      const activeColumnIdx = columns.findIndex(col => col.id === active.id);
      const overColumnIdx = columns.findIndex(col => col.id === over.id);
      return arrayMove(columns, activeColumnIdx, overColumnIdx);
    });
  };

  const switchTasks = (taskId: Id, task2Id: Id) => {
    setTasks(tasks => {
      const activeTaskIdx = tasks.findIndex(task => task.id === taskId);
      const overTaskIdx = tasks.findIndex(col => col.id === task2Id);
      tasks[activeTaskIdx].columnId = tasks[overTaskIdx].columnId;

      return arrayMove(tasks, activeTaskIdx, overTaskIdx);
    });
  };

  const switchTaskColumn = (taskId: Id, toColumn: Id) => {
    setTasks(tasks => {
      return tasks.map(task => {
        if (task.id === taskId) {
          return { ...task, columnId: toColumn };
        }
        return task;
      });
    });
  };

  const isElemHasScroll = (el: HTMLDivElement): boolean => {
    if (el) {
      const { scrollHeight, clientHeight } = el;
      return scrollHeight > clientHeight;
    }
    return false;
  };

  const disableColumnScroll = (colId: Id) => {
    if (colId === disabledScrollColumn) return;
    setDisabledScrollColumn(colId);

    enableColumnScroll(SCROLL_TOGGLE_DELAY);
  };

  console.log(disabledScrollColumn);

  const enableColumnScroll = (time: number) => {
    //debounce
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      setDisabledScrollColumn(null);
    }, time);
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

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
  };

  const updateColumnTitle = (id: Id, title: string) => {
    setColumns(columns.map(col => (col.id === id ? { ...col, title } : col)));
  };

  const createTask = (columnId: Id) => {
    const newTask = {
      id: crypto.randomUUID(),
      columnId,
      title: `Task ${tasks.length + 1}`,
    };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (id: Id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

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
            <BoardColumn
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
              isDisabledScroll={disabledScrollColumn === col.id}
            ></BoardColumn>
          ))}
        </SortableContext>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <BoardColumn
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
              <BoardTask isOverlay removeTask={removeTask} task={activeTask} />
            )}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>

      <AddButton appearence="big" onClick={createNewColumn}>
        Add Column
      </AddButton>
    </div>
  );
}

export const Component = BoardPage;
