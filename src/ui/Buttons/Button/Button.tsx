// import { FC } from 'react';
import { type ButtonProps } from './Button.props';
import styles from './Button.module.scss';
import cn from 'classnames';
import type { FC } from 'react';

export const Button: FC<ButtonProps> = ({ className, children, ...props }) => {
  return (
    <button className={cn(styles['button'], className)} {...props}>
      {children}
    </button>
  );
};
