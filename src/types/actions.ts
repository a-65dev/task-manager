import type {
  AddTaskAction,
  DeleteTaskAction,
  ChangeTasksColumnAction,
  SwitchTasksAction,
  UpdateTaskAction,
  AddColumnAction,
  DeleteColumnAction,
  SwitchColumnsAction,
  UpdateColumnAction,
  // UpdateColumnTitleAction,
  AddSubtask,
  DeleteSubtask,
  UpdateSubtask,
  ClearDraftstate,
} from './a.types';
import type { Task, Id, Column } from './state';

export const addTask = (
  columnId: Id,
  task: Partial<Omit<Task, 'id'>>,
): AddTaskAction => ({
  type: 'ADD_TASK',
  payload: { columnId, task },
});

export const deleteTask = (taskId: Id): DeleteTaskAction => ({
  type: 'DELETE_TASK',
  payload: { taskId },
});

export const changeTaskColumn = (
  taskId: Id,
  columnId: Id,
): ChangeTasksColumnAction => ({
  type: 'CHANGE_TASK_COLUMN',
  payload: { taskId, columnId },
});

export const switchTasksInColumns = (
  activeTaskId: Id,
  overTaskId: Id,
): SwitchTasksAction => ({
  type: 'SWITCH_TASKS_IN_COLUMNS',
  payload: { activeTaskId, overTaskId },
});

export const updateTask = (
  task: Partial<Task> & Required<Pick<Task, 'id'>>,
): UpdateTaskAction => ({
  type: 'UPDATE_TASK',
  payload: { task },
});

export const addColumn = (title: Column['title']): AddColumnAction => ({
  type: 'ADD_COLUMN',
  payload: { title },
});

export const deleteColumn = (columnId: Id): DeleteColumnAction => ({
  type: 'DELETE_COLUMN',
  payload: { columnId },
});

export const switchColumns = (
  firstColumnId: Id,
  secondColumnId: Id,
): SwitchColumnsAction => ({
  type: 'SWITCH_COLUMNS',
  payload: { firstColumnId, secondColumnId },
});

export const updateColumn = (
  column: Partial<Column> & Required<Pick<Column, 'id'>>,
): UpdateColumnAction => ({
  type: 'UPDATE_COLUMN',
  payload: { column },
});

// export const updateColumnTitle = (
//   title: string,
//   columnId: Id,
// ): UpdateColumnTitleAction => ({
//   type: 'UPDATE_COLUMN_TITLE',
//   payload: { title, columnId },
// });

export const addSubtask = (
  title: string,
  isDone: boolean,
  taskId?: Id,
): AddSubtask => ({
  type: 'ADD_SUBTASK',
  payload: {
    title,
    taskId,
    isDone,
  },
});

export const deleteSubtask = (id: Id): DeleteSubtask => ({
  type: 'DELETE_SUBTASK',
  payload: { id },
});

export const updateSubtask = (
  id: Id,
  title: string,
  isDone: boolean,
): UpdateSubtask => ({
  type: 'UPDATE_SUBTASK',
  payload: { id, title, isDone },
});

export const clearDraftstate = (): ClearDraftstate => ({
  type: 'CLEAR_DRAFTSTATE',
});
