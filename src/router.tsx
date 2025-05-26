import 'react-router-dom';
import { createBrowserRouter, redirect } from 'react-router-dom';
import App from './App';

export const ROUTES = {
  HOME: '/',
  BOARD: '/board',
  TABLE: '/table',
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
    children: [
      {
        path: ROUTES.TABLE,
        lazy: () => import('./pages/TablePage/TablePage'),
      },
      {
        path: ROUTES.BOARD,
        lazy: () => import('./pages/BoardPage/BoardPage'),
      },
      {
        path: ROUTES.TASK,
        lazy: () => import('./pages/TaskPage/TaskPage'),
      },
      {
        path: ROUTES.HOME,
        loader: () => redirect(ROUTES.BOARD),
      },
    ],
  },
]);
