import { memo, type FC } from 'react';
import type { DeleteButtonProps } from '.';
import styles from './DeleteButton.module.scss';
import { Button } from '../Button/Button';
import trashIcon from '/delete.svg';
import cn from 'classnames';

export const DeleteButton: FC<DeleteButtonProps> = memo(
  ({ text, className, isVisible = true, ...props }) => {
    return (
      <Button
        className={cn(styles.deleteBtn, className, {
          [styles.hidden]: !isVisible,
        })}
        {...props}
      >
        <img src={trashIcon} alt="delete icon" />
        {text}
      </Button>
    );
  },
);
