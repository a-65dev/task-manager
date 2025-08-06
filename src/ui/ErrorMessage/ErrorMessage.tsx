import { type FC } from 'react';
import type { ErrorMessageProps } from '.';
import styles from './ErrorMessage.module.scss';
import cn from 'classnames';

export const ErrorMessage: FC<ErrorMessageProps> = props => {
  const { messageText, className, ...rest } = props;
  return (
    <div className={cn(styles.wrapper, className)} {...rest}>
      {messageText}
    </div>
  );
};
