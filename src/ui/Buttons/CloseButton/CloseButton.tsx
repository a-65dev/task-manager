import { memo, type FC } from 'react';
import type { CloseButtonProps } from '.';
import styles from './CloseButton.module.scss';
import cn from 'classnames';
import offIcon from '/off-small.svg';
import { Button } from '../Button';

export const CloseButton: FC<CloseButtonProps> = memo(
  ({ text, className, ...rest }) => {
    return (
      <Button className={cn(styles.Btn, className)} {...rest}>
        <img src={offIcon} alt="close icon" />
        {text}
      </Button>
    );
  },
);
