import { type ReactNode } from 'react';
import {
  TaskManagerDispatchContext,
  TaskManagerStateContext,
} from './taskManagerContext';
import { usePersistedReducer } from '../hooks/usePersistedReducer';

interface TaskManagerProviderProps {
  children: ReactNode;
}

export const TaskManagerProvider: React.FC<TaskManagerProviderProps> = ({
  children,
}) => {
  const { taskManagerState, dispatch } = usePersistedReducer();

  return (
    <TaskManagerDispatchContext.Provider value={dispatch}>
      <TaskManagerStateContext.Provider value={taskManagerState}>
        {children}
      </TaskManagerStateContext.Provider>
    </TaskManagerDispatchContext.Provider>
  );
};
