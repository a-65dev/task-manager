import { Outlet } from 'react-router-dom';
import AppHeader from './components/AppHeader/AppHeader';
import { TaskManagerProvider } from './context/TaskManagerProvider';

function App() {
  return (
    <>
      <AppHeader />
      <TaskManagerProvider>
        <Outlet />
      </TaskManagerProvider>
    </>
  );
}

export default App;
