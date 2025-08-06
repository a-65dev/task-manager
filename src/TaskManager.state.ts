import { INITIAL_DRAFTSTATE } from './hooks/usePersistedReducer';
import type { TaskManagerActions } from './types/a.types';
import type {
  Column,
  Id,
  Subtask,
  Task,
  TaskManagerState,
} from './types/state';
import { arrayMove } from '@dnd-kit/sortable';

export function taskManagerReducer(
  state: TaskManagerState,
  action: TaskManagerActions,
) {
  switch (action.type) {
    case 'ADD_TASK': {
      const { columnId, task } = action.payload;
      const newTask: Task = {
        id: task?.id ?? crypto.randomUUID(),
        columnId,
        title: task.title ?? `Task ${Object.keys(state.tasks).length + 1}`,
        deadline: task.deadline,
        description: task.description,
        tags: [...(task.tags ?? []), ...state.draftState.draftTags],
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
        subtasks: { ...state.subtasks, ...draftSubtasksWithTaskId },
        draftState: INITIAL_DRAFTSTATE,
      };
    }
    case 'UPDATE_TASK': {
      const { task } = action.payload;
      const prevTask = state.tasks[task.id];
      return {
        ...state,
        tasks: { ...state.tasks, [task.id]: { ...prevTask, ...task } },
      };
    }
    case 'ADD_COLUMN': {
      const { id, color, title } = action.payload;
      const newColumn: Column = {
        id: id ?? crypto.randomUUID(),
        title: title ?? `Column ${Object.keys(state.columns).length + 1}`,
        tasks: [],
        color: color ?? 'lightGray',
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
      const { taskId, columnId, position } = action.payload;

      const prevColumnId = state.tasks[taskId].columnId;
      const overTasks = state.columns[columnId].tasks;

      let newOverTasks = [...overTasks, taskId];

      if (position) {
        const { overId, insertPosition } = position;
        const overIdx = overTasks.indexOf(overId);
        if (overIdx >= 0) {
          const insertIdx = insertPosition === 'after' ? overIdx + 1 : overIdx;
          newOverTasks = [
            ...overTasks.slice(0, insertIdx),
            taskId,
            ...overTasks.slice(insertIdx),
          ];
        }
      }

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
            tasks: newOverTasks,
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

        console.log(activeTaskIdx, overTaskIdx);

        const tasksWithChangedOrder = arrayMove(
          columnTasks,
          activeTaskIdx,
          overTaskIdx,
        );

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
      const firstColumnIdx = state.columnOrder.indexOf(firstColumnId);
      const secondColumnIdx = state.columnOrder.indexOf(secondColumnId);

      const newColumnOrder = arrayMove(
        state.columnOrder,
        firstColumnIdx,
        secondColumnIdx,
      );

      return { ...state, columnOrder: newColumnOrder };
    }
    case 'ADD_SUBTASK': {
      const { isDone = false, taskId, title, id } = action.payload;
      const newDraftSubtask = {
        id: id ?? crypto.randomUUID(),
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
    case 'ADD_TAG': {
      const { color, title, id } = action.payload;
      const newTag = {
        id: id ?? crypto.randomUUID(),
        color,
        title,
      };
      return {
        ...state,
        tags: {
          ...state.tags,
          [newTag.id]: newTag,
        },
      };
    }
    case 'DELETE_TAG': {
      const { id } = action.payload;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [id]: _, ...restTags } = state.tags;
      const tasksWithoutTag = Object.fromEntries(
        Object.entries(state.tasks).map(([_, task]) => [
          _,
          { ...task, tags: task.tags.filter(tagId => tagId !== id) },
        ]),
      );
      return {
        ...state,
        tags: restTags,
        tasks: tasksWithoutTag,
        draftState: {
          ...state.draftState,
          draftTags: state.draftState.draftTags.filter(tagId => tagId !== id),
        },
      };
    }
    case 'UPDATE_TAG': {
      const { title, color, id } = action.payload;
      if (!id) return { ...state };
      return {
        ...state,
        tags: {
          ...state.tags,
          [id]: {
            ...state.tags[id],
            title: title ?? state.tags[id].title,
            color: color ?? state.tags[id].color,
          },
        },
      };
    }
    case 'ADD_TAG_TO_DRAFT': {
      const { id } = action.payload;
      const draftTags = state.draftState.draftTags;
      if (draftTags.includes(id))
        return {
          ...state,
        };
      return {
        ...state,
        draftState: {
          ...state.draftState,
          draftTags: [...state.draftState.draftTags, id],
        },
      };
    }
    case 'DELETE_TAG_FROM_DRAFT': {
      const { id } = action.payload;
      return {
        ...state,
        draftState: {
          ...state.draftState,
          draftTags: state.draftState.draftTags.filter(tagId => tagId !== id),
        },
      };
    }
    default:
      return state;
  }
}
