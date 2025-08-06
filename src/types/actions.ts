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
  AddSubtaskAction,
  DeleteSubtaskAction,
  UpdateSubtaskAction,
  ClearDraftstateAction,
  AddTagAction,
  DeleteTagAction,
  UpdateTagAction,
  AddTagToDraftAction,
  DeletTagFromDraftAction,
} from './a.types';
import type { BgAccentColors } from './colors';
import type { Task, Id, Column } from './state';

export const addTask = (columnId: Id, task: Partial<Task>): AddTaskAction => ({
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
  position?: { overId: Id; insertPosition: 'after' | 'before' },
): ChangeTasksColumnAction => ({
  type: 'CHANGE_TASK_COLUMN',
  payload: { taskId, columnId, position },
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

export const addColumn = (
  title?: string,
  color?: BgAccentColors,
  id?: Id,
): AddColumnAction => ({
  type: 'ADD_COLUMN',
  payload: { title, color, id },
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
  id?: Id,
): AddSubtaskAction => ({
  type: 'ADD_SUBTASK',
  payload: {
    title,
    taskId,
    isDone,
    id,
  },
});

export const deleteSubtask = (id: Id): DeleteSubtaskAction => ({
  type: 'DELETE_SUBTASK',
  payload: { id },
});

export const updateSubtask = (
  id: Id,
  title: string,
  isDone: boolean,
): UpdateSubtaskAction => ({
  type: 'UPDATE_SUBTASK',
  payload: { id, title, isDone },
});

export const addTag = (
  title: string,
  color: BgAccentColors,
  id?: Id,
): AddTagAction => ({
  type: 'ADD_TAG',
  payload: {
    title,
    color,
    id,
  },
});

export const deleteTag = (id: Id): DeleteTagAction => ({
  type: 'DELETE_TAG',
  payload: { id },
});

export const addTagToDraft = (id: Id): AddTagToDraftAction => ({
  type: 'ADD_TAG_TO_DRAFT',
  payload: { id },
});

export const DeleteTagFromDraft = (id: Id): DeletTagFromDraftAction => ({
  type: 'DELETE_TAG_FROM_DRAFT',
  payload: { id },
});

export const updateTag = (
  id: Id,
  title?: string,
  color?: BgAccentColors,
): UpdateTagAction => ({
  type: 'UPDATE_TAG',
  payload: { id, title, color },
});

export const clearDraftstate = (): ClearDraftstateAction => ({
  type: 'CLEAR_DRAFTSTATE',
});
