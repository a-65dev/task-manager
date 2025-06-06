import { memo, type FC } from 'react';
import type { LabelProps } from '.';
import styles from './Label.module.scss';
import cn from 'classnames';

export const Label: FC<LabelProps> = memo(props => {
  const { text, appearence = 'lightGray', className, ...rest } = props;
  console.log(appearence, styles[appearence]);
  return (
    <div
      className={cn(styles.wrapper, className, styles[appearence])}
      {...rest}
    >
      {text}
    </div>
  );
});
