import { memo, type FC } from 'react';
import type { ConfirmButtonProps } from '.';
import styles from './ConfirmButton.module.scss';
import cn from 'classnames';
import checkIcon from '/check.svg';
import { Button } from '../Button';

export const ConfirmButton: FC<ConfirmButtonProps> = memo(
  ({ text, className, ...props }) => {
    return (
      <Button className={cn(styles.confirmBtn, className)} {...props}>
        <img src={checkIcon} alt="confirm icon" />
        {text}
      </Button>
    );
  },
);
