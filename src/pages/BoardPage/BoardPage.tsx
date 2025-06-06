import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import type { Column, Id, PersistentTask, Task } from '../../types/types';
import { AddButton } from '../../ui/Buttons/AddButton';
import { BoardTask } from '../../components/BoardTask';
import throttle from 'lodash.throttle';
import localStorageService from '../../services/localStorageService';
import { StatusSelector } from '../../ui/StatusSelector';

interface ColumnRefs {
  [columnId: Id]: HTMLDivElement;
}

export default function BoardPage() {
  const { loadState, saveState } = localStorageService;
  const [tasks, setTasks] = useState<Task[]>(getTasksFromStorage() ?? []);
  const [columns, setColumns] = useState<Column[]>(
    loadState<Column[]>('columns') ?? [],
  );
  const columnsIds = useMemo(() => columns.map(col => col.id), [columns]);
  const [activeColumn, setAciveColumn] = useState<Column | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [disabledScrollColumns, setDisabledScrollColumns] = useState<Id[]>([]);
  const taskListRefs = useRef<ColumnRefs>({});
  const lastOverId = useRef<Id | null>(null);

  useEffect(() => {
    saveState<PersistentTask[]>(
      tasks.map(task => ({ ...task, deadline: task.deadline?.toISOString() })),
      'tasks',
    );
  }, [tasks]);

  useEffect(() => {
    saveState<Column[]>(columns, 'columns');
  }, [columns]);

  function getTasksFromStorage() {
    const persistentTasks = loadState<PersistentTask[]>('tasks');
    if (persistentTasks) {
      return persistentTasks.map(task => ({
        ...task,
        deadline: task?.deadline ? new Date(task.deadline) : undefined,
      }));
    }
    return undefined;
  }

  console.log('render');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
  );

  const createNewColumn = useCallback(() => {
    const newColumn: Column = {
      id: crypto.randomUUID(),
      title: `Column ${columns.length + 1}`,
    };
    setColumns([...columns, newColumn]);
  }, [columns]);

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
    setDisabledScrollColumns([]);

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
      const overTaskIdx = tasks.findIndex(task => task.id === task2Id);

      // if (Math.abs(activeTaskIdx - overTaskIdx) <= 1) return tasks;

      const newTasks = [...tasks];
      newTasks[activeTaskIdx] = {
        ...newTasks[activeTaskIdx],
        columnId: newTasks[overTaskIdx].columnId,
      };
      return arrayMove(newTasks, activeTaskIdx, overTaskIdx);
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

  const timers = useRef<Record<string, number>>({});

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

  const updateColumnTitle = (id: Id, title: string) => {
    setColumns(columns.map(col => (col.id === id ? { ...col, title } : col)));
  };

  const createTask = (columnId: Id) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      columnId,
      title: `Task ${tasks.length + 1}`,
      deadline: new Date(),
      description:
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, autem reprehenderit',
      tags: [
        { title: 'now', id: crypto.randomUUID(), color: 'green' },
        { title: 'do some', id: crypto.randomUUID(), color: 'lavender' },
      ],
      subTasks: [
        { id: crypto.randomUUID(), isDone: true, title: 'Do first' },
        { id: crypto.randomUUID(), isDone: false, title: 'Do second' },
        { id: crypto.randomUUID(), isDone: false, title: 'Do last' },
      ],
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
              isDisabledScroll={disabledScrollColumns.includes(col.id)}
            ></BoardColumn>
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

      <AddButton text="Add Column" appearence="big" onClick={createNewColumn} />
    </div>
  );
}

export const Component = BoardPage;
