import { useRef, type FC } from 'react';
import type { DialogProps } from '.';
import styles from './Dialog.module.scss';
import { useClickOutside } from '../../hooks/useClickOutside';
import cn from 'classnames';

export const Dialog: FC<DialogProps> = props => {
  const { onClose, children, className, ...rest } = props;
  const dialogRef = useRef<HTMLDivElement>(null);
  useClickOutside<HTMLDivElement>(dialogRef, onClose);

  return (
    <div className={cn(styles.wrapper, className)} {...rest} ref={dialogRef}>
      {children}
    </div>
  );
};
