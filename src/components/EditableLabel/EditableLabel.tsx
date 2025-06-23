import { useState } from 'react';
import type { EditableLabelProps } from '.';
import styles from './EditableLabel.module.scss';
import cn from 'classnames';
import { COLOR_PALETTE } from '../../consts/colorPalette';
// import z from 'zod/v4-mini';

const defaultAppearance = { height: 'medium', isOutline: true };

export const EditableLabel = <T extends object>(
  props: EditableLabelProps<T>,
) => {
  const {
    renderView,
    viewProps = {} as T,
    initialValue,
    onChange,
    className,
    externalEditMode,
    appearance: rawAppearance,
    disableBlurComplete = false,
  } = props;
  const [value, setValue] = useState(initialValue ?? '');
  const [innerEditMode, setInnerEditMode] = useState(false);

  const editMode = externalEditMode?.isEditModeOn ?? innerEditMode;
  const setEditMode = externalEditMode?.changeEditMode ?? setInnerEditMode;

  const appearance = { ...defaultAppearance, ...rawAppearance };
  const bgColor = appearance.color
    ? COLOR_PALETTE[appearance.color]
    : 'var(--bg-color)';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onChange(value);
  };

  const onEditComplete = () => {
    setEditMode(false);
    onChange(value);
  };

  const onClick = () => {
    setEditMode(true);
  };

  return (
    <>
      {!editMode &&
        renderView({
          ...viewProps,
          onClick,
        })}

      {editMode && (
        <input
          className={cn(styles.labelInput, className, {
            [styles.small]: appearance.height === 'small',
            [styles.medium]: appearance.height === 'medium',
            [styles.large]: appearance.height === 'large',
            [styles.withoutOutline]: !appearance.isOutline,
          })}
          style={{ backgroundColor: bgColor }}
          autoFocus
          value={value}
          onBlur={!disableBlurComplete ? onEditComplete : undefined}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              onEditComplete();
            }
            if (e.key === 'Escape') {
              setValue(initialValue);
              setEditMode(false);
            }
          }}
          onChange={handleChange}
        ></input>
      )}
    </>
  );
};
