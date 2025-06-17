import { Link } from 'react-router-dom';
import styles from './Error.module.scss';
import { ROUTES } from '../../router';

export const Error = () =>
  // { message }: { message: string }
  {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorLogo}>
          <svg
            width="100"
            height="100"
            viewBox="20 20 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="25" y="25" width="50" height="50" rx="6" fill="#fee2e2" />

            {/* Stripes */}
            <rect
              x="30"
              y="35"
              width="20"
              height="2"
              rx="1"
              fill="#ef4444"
              className={styles['error-bar-1']}
              opacity="0.9"
            />
            <rect
              x="30"
              y="42"
              width="15"
              height="2"
              rx="1"
              fill="#ef4444"
              className={styles['error-bar-2']}
              opacity="0.7"
            />
            <rect
              x="30"
              y="49"
              width="10"
              height="2"
              rx="1"
              fill="#ef4444"
              className={styles['error-bar-3']}
              opacity="0.5"
            />

            {/* Cross */}
            <path
              d="M60 60 L70 70"
              stroke="#ef4444"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-dasharray="30"
              stroke-dashoffset="30"
              style={{
                animation: `${styles['drawCross']} 1s ease-out forwards 0.4s`,
              }}
              opacity="0.8"
            />
            <path
              d="M70 60 L60 70"
              stroke="#ef4444"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-dasharray="30"
              stroke-dashoffset="30"
              style={{
                animation: `${styles['drawCross']} 1s ease-out forwards 0.6s`,
              }}
              opacity="0.8"
            />
          </svg>
        </div>

        <div className={styles.errorContent}>
          <p className={styles.errorMessage}>Page not found</p>

          <div className={styles.errorActions}>
            <Link to={ROUTES.HOME} className={styles.errorButton}>
              {/* {message} */}
              Go to Main Page
            </Link>
          </div>
        </div>
      </div>
    );
  };

export const Component = Error;
