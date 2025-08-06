import { memo, type FC } from 'react';
import type { EditButtonProps } from '.';
import styles from './EditButton.module.scss';
import { Button } from '../Button';
import cn from 'classnames';
import editIcon from '/edit.svg';

export const EditButton: FC<EditButtonProps> = memo(
  ({ text, className, ...props }) => {
    return (
      <Button className={cn(styles.editBtn, className)} {...props}>
        <img src={editIcon} alt="edit icon" className={styles.icon} />
        {text}
      </Button>
    );
  },
);
