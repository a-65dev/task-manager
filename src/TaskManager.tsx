import { Outlet } from 'react-router-dom';

import { TaskManagerProvider } from './context/TaskManagerProvider';

export const TaskManager = () => {
  return (
    <TaskManagerProvider>
      {/* <ActionPanel /> */}
      <Outlet />
    </TaskManagerProvider>
  );
};
