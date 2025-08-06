import { Outlet } from 'react-router-dom';
import { TaskModalProvider } from './context/TaskModalProvider';
import TaskModal from './features/TaskModal/TaskModal';
import { ActionPanel } from './features/ActionPanel';
import { FiltersProvider } from './context/FiltersProvider';

export const TaskManager = () => {
  return (
    <FiltersProvider>
      <TaskModalProvider>
        <ActionPanel />
        <Outlet />
        <TaskModal />
      </TaskModalProvider>
    </FiltersProvider>
  );
};
