import logo from '/logo.svg';
import styles from './AppHeader.module.scss';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../router';
import cn from 'classnames';
import { Button } from '../../ui/Buttons/Button';

export default function AppHeader() {
  const location = useLocation();

  return (
    <header className={styles.appHeader}>
      <Link to={ROUTES.HOME} className={styles.logoLink}>
        <div className={styles.title}>
          <img src={logo} alt="Logo" className={styles.logo} />
          <h1>Task manager</h1>
        </div>
      </Link>
      <nav className={styles.navWrapper}>
        <ul className={styles.navList}>
          <Link to={ROUTES.BOARD}>
            <li className={styles.navItem}>
              <Button
                className={cn(styles.navButton, {
                  [styles.active]: location.pathname === ROUTES.BOARD,
                })}
              >
                Board view
              </Button>
            </li>
          </Link>
          <Link to={ROUTES.LIST}>
            <li className={styles.navItem}>
              <Button
                className={cn(styles.navButton, {
                  [styles.active]: location.pathname === ROUTES.LIST,
                })}
              >
                List view
              </Button>
            </li>
          </Link>
        </ul>
      </nav>
    </header>
  );
}
