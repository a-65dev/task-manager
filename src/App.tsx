import { Outlet } from 'react-router-dom';
import './App.scss';
import AppHeader from './components/AppHeader/AppHeader';

function App() {
  return (
    <>
      <AppHeader />
      <Outlet />
    </>
  );
}

export default App;
