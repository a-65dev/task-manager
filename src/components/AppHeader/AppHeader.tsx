import logo from '/logo.svg';
import styles from './AppHeader.module.scss';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../router';
import cn from 'classnames';

export default function AppHeader() {
  const loacation = useLocation();
  console.log(loacation);

  return (
    <header className={styles.appHeader}>
      <div className={styles.title}>
        <img src={logo} alt="Logo" className={styles.logo} />
        <h1>Task manager</h1>
      </div>
      <nav className={styles.navWrapper}>
        <ul className={styles.navList}>
          <Link to={ROUTES.BOARD}>
            <li className={styles.navItem}>
              <button
                className={cn(styles.navButton, {
                  [styles.active]: loacation.pathname === ROUTES.BOARD,
                })}
              >
                Board view
              </button>
            </li>
          </Link>
          <Link to={ROUTES.TABLE}>
            <li className={styles.navItem}>
              <button
                className={cn(styles.navButton, {
                  [styles.active]: loacation.pathname === ROUTES.TABLE,
                })}
              >
                Table view
              </button>
            </li>
          </Link>
        </ul>
      </nav>
    </header>
  );
}
