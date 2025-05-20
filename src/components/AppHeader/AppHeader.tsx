import logo from '/logo.svg';
import styles from './AppHeader.module.scss';

export default function AppHeader() {
  return (
    <header className={styles.head}>
      <div className={styles.title}>
        <img src={logo} alt="Logo" />
        <h1>Task manager</h1>
      </div>
      <nav>
        <ul className={styles.navigation}>
          <li className={styles.navItem}>
            <button className={styles.navButton}>Board view</button>
          </li>
          <li className={styles.navItem}>
            <button className={styles.navButton}>Table view</button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
