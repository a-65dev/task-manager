import { memo, type FC } from 'react';
import type { LabelProps } from '.';
import styles from './Label.module.scss';
import cn from 'classnames';
import { COLOR_PALETTE } from '../../consts/colorPalette';

export const Label: FC<LabelProps> = memo(props => {
  const {
    text,
    appearance = 'lightGray',
    className,
    isTag,
    style,
    ...rest
  } = props;
  return (
    <div
      className={cn(styles.wrapper, className, {
        [styles.tag]: isTag,
      })}
      style={{ ...style, backgroundColor: COLOR_PALETTE[appearance] }}
      {...rest}
    >
      <div className={styles.text} title={text}>
        {text}
      </div>
    </div>
  );
});
