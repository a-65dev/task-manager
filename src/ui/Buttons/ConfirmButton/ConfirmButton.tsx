import { memo, type FC } from 'react';
import type { ConfirmButtonProps } from '.';
import styles from './ConfirmButton.module.scss';
import cn from 'classnames';
import { Button } from '../Button';

export const ConfirmButton: FC<ConfirmButtonProps> = memo(
  ({ text, className, ...props }) => {
    return (
      <Button className={cn(styles.confirmBtn, className)} {...props}>
        <svg
          width="14.000000"
          height="14.000000"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.check}
        >
          <defs>
            <clipPath id="clip9_3179">
              <rect
                id="Mark 12px"
                width="14.000000"
                height="14.000000"
                fill="white"
                fillOpacity="0"
              />
            </clipPath>
          </defs>
          <rect
            id="Mark 12px"
            width="14.000000"
            height="14.000000"
            fill="#FFFFFF"
            fillOpacity="0"
          />
          <g clipPath="url(#clip9_3179)">
            <path
              id="Vector"
              d="M11.5 4L5.5 10L2.5 7"
              stroke="currentColor"
              strokeOpacity="1.000000"
              strokeWidth="1.500000"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
        {text}
      </Button>
    );
  },
);
