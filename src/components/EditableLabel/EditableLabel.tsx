import { useEffect, useRef, useState, type RefObject } from 'react';
import type { EditableLabelProps } from '.';
import styles from './EditableLabel.module.scss';
import cn from 'classnames';
import { COLOR_PALETTE } from '../../consts/colorPalette';

const defaultAppearance = { height: 'medium', isOutline: true };

export const EditableLabel = <T extends object>(
  props: EditableLabelProps<T>,
) => {
  const {
    renderView,
    viewProps = {} as T,
    initialValue,
    initialEditMode = false,
    placeholder = '',
    onChange,
    onSave,
    className,
    externalEditMode,
    appearance: rawAppearance,
    disableBlurComplete = false,
  } = props;
  const [value, setValue] = useState(initialValue ?? '');
  const [innerEditMode, setInnerEditMode] = useState(initialEditMode);
  const viewRef = useRef<HTMLDivElement>(null);

  const editMode = externalEditMode?.isEditModeOn ?? innerEditMode;
  const setEditMode = externalEditMode?.changeEditMode ?? setInnerEditMode;

  useEffect(() => {
    if (initialEditMode) setInnerEditMode(initialEditMode);
  }, [initialEditMode]);

  const appearance = { ...defaultAppearance, ...rawAppearance };
  const bgColor = appearance.color
    ? COLOR_PALETTE[appearance.color]
    : 'var(--bg-secondary-color)';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onChange?.(e.target.value);
  };

  useEffect(() => {
    if (!editMode && viewRef.current) {
      viewRef.current.focus();
    }
  }, [editMode]);

  const onEditComplete = () => {
    setEditMode(false);
    if (initialValue !== value) {
      onSave(value);
    }
  };

  const onClick = () => {
    setEditMode(true);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      setEditMode(true);
    }
  };

  return (
    <>
      {!editMode &&
        renderView({
          ...viewProps,
          ref: viewRef as RefObject<HTMLDivElement>,
          onClick,
          onKeyDown,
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
          placeholder={placeholder}
          autoFocus
          value={value}
          onBlur={!disableBlurComplete ? onEditComplete : undefined}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              e.stopPropagation();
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
