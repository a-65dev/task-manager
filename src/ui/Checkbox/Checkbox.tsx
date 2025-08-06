import { type FC } from 'react';
import type { CheckboxProps } from '.';
import styles from './Checkbox.module.scss';
import cn from 'classnames';

export const Checkbox: FC<CheckboxProps> = props => {
  const {
    isChecked = false,
    onToggle,
    text,
    textAppearance = 'default',
    textPosition = 'right',
  } = props;

  const labelText = text ? <span>{text}</span> : undefined;
  return (
    <label
      className={cn(styles.label, {
        [styles.strikeThrough]: isChecked && textAppearance === 'strikeOnCheck',
        [styles.dim]:
          (isChecked && textAppearance === 'strikeOnCheck') ||
          (!isChecked && textAppearance === 'dimOnUncheck'),
      })}
    >
      {textPosition === 'left' && labelText}
      <input
        type="checkbox"
        checked={isChecked}
        onChange={e => onToggle?.(e.target.checked)}
      />
      <span
        className={cn(styles.checkmark, {
          [styles.chekmarkRight]: textPosition === 'left',
        })}
      />
      {textPosition === 'right' && labelText}
    </label>
  );
};
