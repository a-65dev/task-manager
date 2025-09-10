import { useEffect, useReducer } from 'react';
import localStorageService from '../services/localStorageService';
import type { Column, PersistentState, TaskManagerState } from '../types/state';
import { fromPersistentState, toPersistentState } from '../state-serialization';
import { taskManagerReducer } from '../TaskManager.state';
import {
  ARCHIVE_COLUMN_COLOR,
  ARCHIVE_COLUMN_ID,
  ARCHIVE_COLUMN_TITLE,
} from '../consts/archive';

export const INITIAL_DRAFTSTATE = {
  draftSubtasks: {},
  draftTags: [],
};

const archiveColumn: Column = {
  id: ARCHIVE_COLUMN_ID,
  title: ARCHIVE_COLUMN_TITLE,
  color: ARCHIVE_COLUMN_COLOR,
  tasks: [],
};

export const INITIAL_STATE: TaskManagerState = {
  tasks: {},
  // backlogTasks: {},
  columns: { [archiveColumn.id]: archiveColumn },
  subtasks: {},
  tags: {},
  columnOrder: [archiveColumn.id],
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
