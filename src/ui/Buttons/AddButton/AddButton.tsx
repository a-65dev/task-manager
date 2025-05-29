import { type FC } from 'react';
import type { AddButtonProps } from '.';
import styles from './AddButton.module.scss';
import { Button } from '../Button/Button';
import plus from '/plus.svg';
import cn from 'classnames';

export const AddButton: FC<AddButtonProps> = ({
  children,
  className,
  appearence = 'small',
  ...props
}) => {
  return (
    <Button
      className={cn(styles.addButton, className, {
        [styles.big]: appearence === 'big',
        [styles.small]: appearence === 'small',
      })}
      {...props}
    >
      <img src={plus} alt="plus icon" />
      {children}
    </Button>
  );
};
