import { Outlet } from 'react-router-dom';
import localStorageService from './services/localStorageService';
import type { Column, Id, PersistentTask, Task } from './types/types';
import { useCallback, useEffect, useState } from 'react';
import { arrayMove } from '@dnd-kit/sortable';

export const TaskManager = () => {
  const { loadState, saveState } = localStorageService;
  const [tasks, setTasks] = useState<Task[]>(getTasksFromStorage() ?? []);
  const [columns, setColumns] = useState<Column[]>(
    loadState<Column[]>('columns') ?? [],
  );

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

  const switchTasks = (taskId: Id, task2Id: Id) => {
    setTasks(tasks => {
      const activeTaskIdx = tasks.findIndex(task => task.id === taskId);
      const overTaskIdx = tasks.findIndex(task => task.id === task2Id);

      const newTasks = [...tasks];
      newTasks[activeTaskIdx] = {
        ...newTasks[activeTaskIdx],
        columnId: newTasks[overTaskIdx].columnId,
      };
      return arrayMove(newTasks, activeTaskIdx, overTaskIdx);
    });
  };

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

  const updateColumnTitle = (id: Id, title: string) => {
    setColumns(columns.map(col => (col.id === id ? { ...col, title } : col)));
  };

  const switchColumns = (col1Id: Id, col2Id: Id) => {
    setColumns(columns => {
      const activeColumnIdx = columns.findIndex(col => col.id === col1Id);
      const overColumnIdx = columns.findIndex(col => col.id === col2Id);
      return arrayMove(columns, activeColumnIdx, overColumnIdx);
    });
  };

  const context = {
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
  };

  return (
    <>
      {/* <ActionPanel /> */}
      <Outlet context={context} />
    </>
  );
};
