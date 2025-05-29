import { type FC } from 'react';
import type { DeleteButtonProps } from '.';
import styles from './DeleteButton.module.scss';
import { Button } from '../Button/Button';
import trashIcon from '/delete.svg';
import cn from 'classnames';

export const DeleteButton: FC<DeleteButtonProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <Button className={cn(styles.deleteBtn, className)} {...props}>
      <img src={trashIcon} alt="delete icon" />
      {children}
    </Button>
  );
};
