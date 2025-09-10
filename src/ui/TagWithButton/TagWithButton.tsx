import type { TagWithButtonProps } from '.';
import styles from './TagWithButton.module.scss';
import { Tag } from '../Tag';
// import cn from 'classnames';
import { COLOR_PALETTE } from '../../consts/colorPalette';

export const TagWithButton = (props: TagWithButtonProps) => {
  const { text, appearance, renderButton, buttonProps, ...rest } = props;

  return (
    <div className={styles.wrapper}>
      <div className={styles.tagContainer}>
        <Tag text={text} appearance={appearance} {...rest} />
      </div>
      <div className={styles.buttonContainer}>
        {renderButton({
          ...buttonProps,
          type: 'button',
        })}
      </div>
      <div
        className={styles.background}
        style={{
          backgroundColor: COLOR_PALETTE[appearance],
        }}
      ></div>
    </div>
  );
};
