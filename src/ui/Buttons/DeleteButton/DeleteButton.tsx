import { memo, type FC } from 'react';
import type { DeleteButtonProps } from '.';
import styles from './DeleteButton.module.scss';
import { Button } from '../Button/Button';
import trashIcon from '/delete.svg';
import cn from 'classnames';
import withVisibility from '../../../hocs/withVisibility';

export const DeleteButton: FC<DeleteButtonProps> = memo(
  ({ text, className, ...props }) => {
    return (
      <Button
        className={cn(styles.deleteBtn, className)}
        {...props}
        type="button"
      >
        <img src={trashIcon} alt="delete icon" />
        {text}
      </Button>
    );
  },
);

export const DeleteButtonWithVisibilitiy = withVisibility(DeleteButton);
