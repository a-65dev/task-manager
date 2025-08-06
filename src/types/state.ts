import type { Tag } from '../ui/Tag';
import type { BgAccentColors } from './colors';

export type Id = string;

export type Column = {
  id: Id;
  title: string;
  tasks: Id[];
  color: BgAccentColors;
};

export type Subtask = {
  id: Id;
  taskId: Id;
  title: string;
  isDone: boolean;
};

export type DraftSubtask = Partial<Pick<Subtask, 'taskId'>> &
  Omit<Subtask, 'taskId'>;

export type Tag = {
  id: Id;
  title: string;
  color: BgAccentColors;
};

export type Task = {
  id: Id;
  columnId: Id;
  title: string;
  description?: string;
  subtasks: Id[];
  tags: Id[];
  deadline?: Date;
};

export type SortOptions =
  | 'unsorted'
  | 'title-asc'
  | 'title-desc'
  | 'deadline-asc'
  | 'deadline-desc';

export interface PersistentTask extends Omit<Task, 'deadline'> {
  deadline?: string;
}

export interface PersistentState
  extends Omit<TaskManagerState, 'tasks' | 'backlogTasks'> {
  tasks: { [id: Id]: PersistentTask };
  backlogTasks: { [id: Id]: PersistentTask };
}

export type TaskManagerState = {
  columns: {
    [id: Id]: Column;
  };
  tasks: {
    [id: Id]: Task;
  };
  backlogTasks: {
    [id: Id]: Task;
  };
  subtasks: {
    [id: Id]: Subtask;
  };
  tags: {
    [id: Id]: Tag;
  };
  draftState: {
    draftSubtasks: {
      [id: Id]: DraftSubtask;
    };
    draftTags: Id[];
  };

  columnOrder: Id[];
};
