import React, { createContext, useContext } from 'react';
import type { TaskManagerState } from '../types/state';
import type { TaskManagerActions } from '../types/a.types';

export const TaskManagerStateContext = createContext<
  TaskManagerState | undefined
>(undefined);

export const TaskManagerDispatchContext = createContext<
  React.Dispatch<TaskManagerActions> | undefined
>(undefined);

export const useTaskManagerState = () => {
  const context = useContext(TaskManagerStateContext);
  if (context === undefined) {
    throw new Error(
      'useTaskManagerState must be used within a TaskManagerProvider',
    );
  }
  return context;
};

export const useTaskManagerDispatch = () => {
  const context = useContext(TaskManagerDispatchContext);
  if (context === undefined) {
    throw new Error(
      'useTaskManagerDispatch must be used within a TaskManagerProvider',
    );
  }
  return context;
};
