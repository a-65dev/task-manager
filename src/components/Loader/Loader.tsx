import styles from './Loader.module.scss';

export const Loader = () => {
  return (
    <div className={styles['loader-container']}>
      <svg
        className={styles['logo-loader']}
        viewBox="20 20 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="1"
              flood-color="black"
              flood-opacity="0.3"
            />
          </filter>
        </defs>

        <rect
          className={styles['logo-rect']}
          x="25"
          y="25"
          width="50"
          height="50"
          rx="5"
          fill="var(--accent-color)"
        />

        <rect
          className={styles['bar-1']}
          x="30"
          y="35"
          width="20"
          height="3"
          rx="1.5"
          fill="white"
        />
        <rect
          className={styles['bar-2']}
          x="30"
          y="42"
          width="15"
          height="3"
          rx="1.5"
          fill="white"
          opacity="0.8"
        />
        <rect
          className={styles['bar-3']}
          x="30"
          y="49"
          width="10"
          height="3"
          rx="1.5"
          fill="white"
          opacity="0.6"
        />

        <path
          className={styles.checkmark}
          d="M55 60 L65 70 L75 55"
          stroke="white"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
          filter="url(#glow)"
        />
      </svg>
    </div>
  );
};
