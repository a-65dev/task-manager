import { useEffect, useReducer } from 'react';
import { taskManagerReducer } from '../TaskManager.state';
import localStorageService from '../services/localStorageService';
import type { PersistentState, TaskManagerState } from '../types/state';
import { fromPersistentState, toPersistentState } from '../state-serialization';

export const INITIAL_DRAFTSTATE = {
  draftSubtasks: {},
  draftTags: {},
};

export const INITIAL_STATE: TaskManagerState = {
  tasks: {},
  backlogTasks: {},
  columns: {},
  subtasks: {},
  tags: {},
  columnOrder: [],
  draftState: INITIAL_DRAFTSTATE,
};

const STORAGE_KEY = 'taskManager';

export function usePersistedReducer() {
  const { loadState, saveState } = localStorageService;

  const [taskManagerState, dispatch] = useReducer(
    taskManagerReducer,
    getStateFromStorage() ?? INITIAL_STATE,
  );

  useEffect(() => {
    saveState<PersistentState>(
      toPersistentState(taskManagerState),
      STORAGE_KEY,
    );
  }, [taskManagerState]);

  function getStateFromStorage() {
    const persistentState = loadState<PersistentState>(STORAGE_KEY);
    if (persistentState) {
      return fromPersistentState(persistentState);
    }
    return undefined;
  }

  return { taskManagerState, dispatch };
}
