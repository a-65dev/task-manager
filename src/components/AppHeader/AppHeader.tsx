import logo from '/logo.svg';
import styles from './AppHeader.module.scss';

export default function AppHeader() {
	return (
		<header className={styles.appHeader}>
			<div className={styles.title}>
				<img src={logo} alt="Logo" className={styles.logo} />
				<h1>Task manager</h1>
			</div>
			<nav className={styles.navWrapper}>
				<ul className={styles.navList}>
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
