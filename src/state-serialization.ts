import type {
  Task,
  PersistentTask,
  TaskManagerState,
  PersistentState,
  Id,
} from './types/state';

function convertTaskToPersistentTask(task: Task): PersistentTask {
  const { deadline, ...rest } = task;
  return {
    ...rest,
    deadline: deadline ? deadline.toISOString() : undefined,
  };
}

function convertTaskFromPersistentTask(task: PersistentTask): Task {
  const { deadline, ...rest } = task;
  return {
    ...rest,
    deadline: deadline ? new Date(deadline) : undefined,
  };
}

export const toPersistentState = (state: TaskManagerState): PersistentState => {
  const { tasks, ...rest } = state;

  const persistentTasks: { [id: Id]: PersistentTask } = {};
  for (const id in tasks) {
    persistentTasks[id] = convertTaskToPersistentTask(tasks[id]);
  }

  const persistentState: PersistentState = {
    tasks: persistentTasks,
    ...rest,
  };

  return persistentState;
};

export const fromPersistentState = (
  persistentState: PersistentState,
): TaskManagerState => {
  const { tasks, ...rest } = persistentState;

  const originalTasks: { [id: Id]: Task } = {};
  for (const id in tasks) {
    originalTasks[id] = convertTaskFromPersistentTask(tasks[id]);
  }

  const state: TaskManagerState = {
    tasks: originalTasks,
    ...rest,
  };

  return state;
};
