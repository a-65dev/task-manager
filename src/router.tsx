import 'react-router-dom';
import { createBrowserRouter, redirect } from 'react-router-dom';
import App from './App';
import { TaskManager } from './TaskManager';
import { Loader } from './components/Loader/Loader';

export const ROUTES = {
  HOME: '/',
  BOARD: '/kanban',
  LIST: '/taskList',
  TASK: '/tasks/:taskId',
};

export type PathParams = {
  [ROUTES.TASK]: {
    taskId: string;
  };
};

declare module 'react-router-dom' {
  interface Register {
    parama: PathParams;
  }
}

export const router = createBrowserRouter([
  {
    element: <App />,
    hydrateFallbackElement: <Loader />,

    children: [
      {
        element: <TaskManager />,
        hydrateFallbackElement: <Loader />,

        children: [
          {
            path: ROUTES.LIST,
            lazy: () => import('./features/TaskViewList/TaskViewList'),
          },
          {
            path: ROUTES.BOARD,
            lazy: () => import('./features/TaskViewKanban/TaskViewKanban'),
          },
          {
            path: ROUTES.HOME,
            loader: () => redirect(ROUTES.BOARD),
          },
        ],
      },
      { path: '*', lazy: () => import('./components/Error/Error') },
    ],
  },
]);
