import type { TaskManagerActions } from './types/a.types';
import type {
  Column,
  Id,
  Subtask,
  Task,
  TaskManagerState,
} from './types/state';

export function taskManagerReducer(
  state: TaskManagerState,
  action: TaskManagerActions,
) {
  switch (action.type) {
    case 'ADD_TASK': {
      const { columnId } = action.payload;
      const newTask: Task = {
        id: crypto.randomUUID(),
        columnId,
        title: `Task ${Object.keys(state.tasks).length + 1}`,
        deadline: new Date(),
        description:
          'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, autem reprehenderit',
        tags: [],
        subTasks: [],
      };
      return {
        ...state,
        tasks: { ...state.tasks, [newTask.id]: newTask },
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            tasks: [...state.columns[columnId].tasks, newTask.id],
          },
        },
      };
    }
    case 'ADD_COLUMN': {
      const newColumn: Column = {
        id: crypto.randomUUID(),
        title: `Column ${Object.keys(state.columns).length + 1}`,
        tasks: [],
      };
      return {
        ...state,
        columns: { ...state.columns, [newColumn.id]: newColumn },
        columnOrder: [...state.columnOrder, newColumn.id],
      };
    }
    case 'DELETE_COLUMN': {
      const { columnId } = action.payload;
      const { [columnId]: deletingColumn, ...remainingColumns } = state.columns;
      const backlogTaskIds = deletingColumn.tasks;
      let newBacklogTasks: { [id: Id]: Task } = {};
      let remainingTasks: { [id: Id]: Task } | undefined;

      if (backlogTaskIds && backlogTaskIds?.length > 0) {
        remainingTasks = Object.fromEntries(
          Object.entries(state.tasks).filter(
            ([key]) => !backlogTaskIds.includes(key),
          ),
        );
        newBacklogTasks = Object.fromEntries(
          Object.entries(state.tasks).filter(([key]) =>
            backlogTaskIds.includes(key),
          ),
        );
      }
      return {
        ...state,
        tasks: remainingTasks ?? state.tasks,
        backlogTasks: { ...state.backlogTasks, ...newBacklogTasks },
        columns: remainingColumns,
        columnOrder: state.columnOrder.filter(id => id !== columnId),
      };
    }
    case 'DELETE_TASK': {
      const { taskId } = action.payload;
      const { [taskId]: deletingTask, ...remainingTasks } = state.tasks;
      const columnId = deletingTask.columnId;
      const deletingSubtasks = deletingTask.subTasks;
      let remainingSubtasks: { [id: Id]: Subtask } | undefined;

      if (deletingSubtasks && deletingSubtasks?.length > 0) {
        remainingSubtasks = Object.fromEntries(
          Object.entries(state.subtasks).filter(
            ([key]) => !deletingSubtasks.includes(key),
          ),
        );
      }

      const columnsWithoutTask = {
        ...state.columns,
        [columnId]: {
          ...state.columns[columnId],
          tasks: state.columns[columnId].tasks.filter(id => id !== taskId),
        },
      };

      return {
        ...state,
        tasks: remainingTasks,
        subTasks: remainingSubtasks ?? { ...state.subtasks },
        columns: columnsWithoutTask,
      };
    }
    case 'CHANGE_TASK_COLUMN': {
      const { taskId, columnId } = action.payload;
      const prevColumnId = state.tasks[taskId].columnId;

      return {
        ...state,
        tasks: {
          ...state.tasks,
          [taskId]: { ...state.tasks[taskId], columnId },
        },
        columns: {
          ...state.columns,
          [prevColumnId]: {
            ...state.columns[prevColumnId],
            tasks: state.columns[prevColumnId].tasks.filter(
              id => id !== taskId,
            ),
          },
          [columnId]: {
            ...state.columns[columnId],
            tasks: [...state.columns[columnId].tasks, taskId],
          },
        },
      };
    }
    case 'SWITCH_TASKS_IN_COLUMNS': {
      const { activeTaskId, overTaskId } = action.payload;
      const activeColumnId = state.tasks[activeTaskId].columnId;
      const overColumnId = state.tasks[overTaskId].columnId;

      if (activeColumnId === overColumnId) {
        const columnTasks = [...state.columns[activeColumnId].tasks];
        const activeTaskIdx = columnTasks.indexOf(activeTaskId);
        const overTaskIdx = columnTasks.indexOf(overTaskId);

        [columnTasks[activeTaskIdx], columnTasks[overTaskIdx]] = [
          columnTasks[overTaskIdx],
          columnTasks[activeTaskIdx],
        ];

        const tasksWithChangedOrder = columnTasks;
        return {
          ...state,
          columns: {
            ...state.columns,
            [activeColumnId]: {
              ...state.columns[activeColumnId],
              tasks: tasksWithChangedOrder,
            },
          },
        };
      }

      const overColumnTasks = state.columns[overColumnId].tasks;
      const activeColumnTasks = state.columns[activeColumnId].tasks;
      const overTaskIdx = overColumnTasks.indexOf(overTaskId);

      return {
        ...state,
        tasks: {
          ...state.tasks,
          [activeTaskId]: {
            ...state.tasks[activeTaskId],
            columnId: overColumnId,
          },
        },
        columns: {
          ...state.columns,
          [activeColumnId]: {
            ...state.columns[activeColumnId],
            tasks: activeColumnTasks.filter(id => id !== activeTaskId),
          },
          [overColumnId]: {
            ...state.columns[overColumnId],
            tasks: [
              ...overColumnTasks.slice(0, overTaskIdx),
              activeTaskId,
              ...overColumnTasks.slice(overTaskIdx),
            ],
          },
        },
      };
    }
    case 'SWITCH_COLUMNS': {
      const { firstColumnId, secondColumnId } = action.payload;
      const newColumnOrder = [...state.columnOrder];
      const firstColumnIdx = newColumnOrder.indexOf(firstColumnId);
      const secondColumnIdx = newColumnOrder.indexOf(secondColumnId);

      [newColumnOrder[firstColumnIdx], newColumnOrder[secondColumnIdx]] = [
        newColumnOrder[secondColumnIdx],
        newColumnOrder[firstColumnIdx],
      ];

      return { ...state, columnOrder: newColumnOrder };
    }
    case 'UPDATE_COLUMN_TITLE': {
      const { title, columnId } = action.payload;
      return {
        ...state,
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            title,
          },
        },
      };
    }
    default:
      return state;
  }
}

// const createTask = (columnId: Id) => {
//   const newTask: Task = {
//     id: crypto.randomUUID(),
//     columnId,
//     title: `Task ${tasks.length + 1}`,
//     deadline: new Date(),
//     description:
//       'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, autem reprehenderit',
//     tags: [
//       { title: 'now', id: crypto.randomUUID(), color: 'green' },
//       { title: 'do some', id: crypto.randomUUID(), color: 'lavender' },
//     ],
//     subTasks: [
//       { id: crypto.randomUUID(), isDone: true, title: 'Do first' },
//       { id: crypto.randomUUID(), isDone: false, title: 'Do second' },
//       { id: crypto.randomUUID(), isDone: false, title: 'Do last' },
//     ],
//   };
//   setTasks([...tasks, newTask]);
// };
