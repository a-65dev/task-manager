import type { Task, Id, Column } from './state';

export type AddTaskAction = {
  type: 'ADD_TASK';
  payload: {
    task: Partial<Omit<Task, 'id'>>;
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
    title: Column['title'];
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

export type AddSubtask = {
  type: 'ADD_SUBTASK';
  payload: { title: string; taskId?: Id; isDone: boolean };
};

export type DeleteSubtask = {
  type: 'DELETE_SUBTASK';
  payload: { id: Id };
};

export type UpdateSubtask =
  | {
      type: 'UPDATE_SUBTASK';
      payload: { id: Id; title?: string; isDone: boolean };
    }
  | {
      type: 'UPDATE_SUBTASK';
      payload: { id: Id; title: string; isDone?: boolean };
    };

export type ClearDraftstate = {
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
  // | UpdateColumnTitleAction
  | AddSubtask
  | UpdateSubtask
  | ClearDraftstate
  | DeleteSubtask;
