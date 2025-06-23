import { INITIAL_DRAFTSTATE } from './hooks/usePersistedReducer';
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
      const { columnId, task } = action.payload;
      const newTask: Task = {
        id: crypto.randomUUID(),
        columnId,
        title: task.title ?? `Task ${Object.keys(state.tasks).length + 1}`,
        deadline: task.deadline,
        description: task.description,
        tags: [
          ...(task.tags ?? []),
          ...Object.keys(state.draftState.draftTags),
        ],
        subtasks: [
          ...(task.subtasks ?? []),
          ...Object.keys(state.draftState.draftSubtasks),
        ],
      };

      const draftSubtasksWithTaskId = Object.fromEntries(
        Object.entries(state.draftState.draftSubtasks).map(([id, item]) => [
          id,
          { ...item, taskId: newTask.id },
        ]),
      );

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
        tags: { ...state.tags, ...state.draftState.draftTags },
        subtasks: { ...state.subtasks, ...draftSubtasksWithTaskId },
        draftState: INITIAL_DRAFTSTATE,
      };
    }
    case 'ADD_COLUMN': {
      const newColumn: Column = {
        id: crypto.randomUUID(),
        title: `Column ${Object.keys(state.columns).length + 1}`,
        tasks: [],
        color: 'lightGray',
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
      const deletingSubtasks = deletingTask.subtasks;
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
    // case 'UPDATE_COLUMN_TITLE': {
    //   const { title, columnId } = action.payload;
    //   return {
    //     ...state,
    //     columns: {
    //       ...state.columns,
    //       [columnId]: {
    //         ...state.columns[columnId],
    //         title,
    //       },
    //     },
    //   };
    // }
    case 'ADD_SUBTASK': {
      const { isDone = false, taskId, title } = action.payload;
      const newDraftSubtask = {
        id: crypto.randomUUID(),
        title,
        isDone,
      };

      if (!taskId) {
        return {
          ...state,
          draftState: {
            ...state.draftState,
            draftSubtasks: {
              ...state.draftState.draftSubtasks,
              [newDraftSubtask.id]: newDraftSubtask,
            },
          },
        };
      }

      const newSubtask = { ...newDraftSubtask, taskId };
      return {
        ...state,
        subtasks: { ...state.subtasks, [newSubtask.id]: newSubtask },
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...state.tasks[taskId],
            subtasks: [...state.tasks[taskId].subtasks, newSubtask.id],
          },
        },
      };
    }
    case 'DELETE_SUBTASK': {
      const { id } = action.payload;

      if (id in state.draftState.draftSubtasks) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { [id]: _, ...rest } = state.draftState.draftSubtasks;
        return {
          ...state,
          draftState: {
            ...state.draftState,
            draftSubtasks: rest,
          },
        };
      }

      const { [id]: subtask, ...rest } = state.subtasks;
      const taskId = subtask.taskId;
      return {
        ...state,
        subtasks: { ...rest },
        tasks: {
          ...state.tasks,
          [taskId]: {
            ...state.tasks[taskId],
            subtasks: state.tasks[taskId].subtasks.filter(
              itemId => itemId !== id,
            ),
          },
        },
      };
    }
    case 'UPDATE_SUBTASK': {
      const { isDone, id, title } = action.payload;

      if (id in state.draftState.draftSubtasks) {
        return {
          ...state,
          draftState: {
            ...state.draftState,
            draftSubtasks: {
              ...state.draftState.draftSubtasks,
              [id]: {
                id: id,
                title: title ?? state.draftState.draftSubtasks[id].title,
                isDone: isDone ?? state.draftState.draftSubtasks[id].isDone,
              },
            },
          },
        };
      }

      return {
        ...state,
        subtasks: {
          ...state.subtasks,
          [id]: {
            ...state.subtasks[id],
            title: title ?? state.subtasks[id].title,
            isDone: isDone ?? state.subtasks[id].isDone,
          },
        },
      };
    }
    case 'CLEAR_DRAFTSTATE':
      return { ...state, draftState: INITIAL_DRAFTSTATE };
    case 'UPDATE_COLUMN': {
      const { id, title, color } = action.payload.column;
      return {
        ...state,
        columns: {
          ...state.columns,
          [id]: {
            ...state.columns[id],
            title: title ?? state.columns[id].title,
            color: color ?? state.columns[id].color,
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
