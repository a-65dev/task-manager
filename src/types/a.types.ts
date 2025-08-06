import type { BgAccentColors } from './colors';
import type { Task, Id, Column } from './state';

export type AddTaskAction = {
  type: 'ADD_TASK';
  payload: {
    // task: Partial<Omit<Task, 'id'>>;
    task: Partial<Task>;
    columnId: Id;
  };
};

export type DeleteTaskAction = {
  type: 'DELETE_TASK';
  payload: {
    taskId: Id;
  };
};

export type AddColumnAction = {
  type: 'ADD_COLUMN';
  payload: {
    title?: string;
    id?: Id;
    color?: BgAccentColors;
  };
};

export type DeleteColumnAction = {
  type: 'DELETE_COLUMN';
  payload: {
    columnId: Id;
  };
};

export type ChangeTasksColumnAction = {
  type: 'CHANGE_TASK_COLUMN';
  payload: {
    taskId: Id;
    columnId: Id;
    position?: { overId: Id; insertPosition: 'after' | 'before' };
  };
};

export type SwitchTasksAction = {
  type: 'SWITCH_TASKS_IN_COLUMNS';
  payload: {
    activeTaskId: Id;
    overTaskId: Id;
  };
};

export type SwitchColumnsAction = {
  type: 'SWITCH_COLUMNS';
  payload: {
    firstColumnId: Id;
    secondColumnId: Id;
  };
};

export type UpdateColumnAction = {
  type: 'UPDATE_COLUMN';
  payload: {
    column: Partial<Column> & Required<Pick<Column, 'id'>>;
  };
};

export type UpdateTaskAction = {
  type: 'UPDATE_TASK';
  payload: {
    task: Partial<Task> & Required<Pick<Task, 'id'>>;
  };
};

// export type UpdateColumnTitleAction = {
//   type: 'UPDATE_COLUMN_TITLE';
//   payload: {
//     title: string;
//     columnId: Id;
//   };
// };

export type AddTagAction = {
  type: 'ADD_TAG';
  payload: { title: string; color: BgAccentColors; id?: Id };
};

export type DeleteTagAction = {
  type: 'DELETE_TAG';
  payload: { id: Id };
};

export type UpdateTagAction = {
  type: 'UPDATE_TAG';
  payload: { id: Id; title?: string; color?: BgAccentColors };
};

export type AddTagToDraftAction = {
  type: 'ADD_TAG_TO_DRAFT';
  payload: { id: Id };
};

export type DeletTagFromDraftAction = {
  type: 'DELETE_TAG_FROM_DRAFT';
  payload: { id: Id };
};

export type AddSubtaskAction = {
  type: 'ADD_SUBTASK';
  payload: { title: string; taskId?: Id; isDone: boolean; id?: Id };
};

export type DeleteSubtaskAction = {
  type: 'DELETE_SUBTASK';
  payload: { id: Id };
};

export type UpdateSubtaskAction = {
  type: 'UPDATE_SUBTASK';
  payload: { id: Id; title?: string; isDone?: boolean };
};

export type ClearDraftstateAction = {
  type: 'CLEAR_DRAFTSTATE';
};

export type TaskManagerActions =
  | AddTaskAction
  | DeleteTaskAction
  | AddColumnAction
  | DeleteColumnAction
  | ChangeTasksColumnAction
  | SwitchTasksAction
  | SwitchColumnsAction
  | UpdateTaskAction
  | UpdateColumnAction
  | AddSubtaskAction
  | UpdateSubtaskAction
  | DeleteSubtaskAction
  | AddTagAction
  | AddTagToDraftAction
  | DeletTagFromDraftAction
  | UpdateTagAction
  | DeleteTagAction
  | ClearDraftstateAction;
