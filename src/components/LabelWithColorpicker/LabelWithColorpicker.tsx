import { useState, type FC } from 'react';
import type { LabelWithColorpickerProps } from '.';
import styles from './LabelWithColorpicker.module.scss';
import { EditableLabel } from '../EditableLabel';
import { Label } from '../../ui/Label';
import { ColorPicker } from '../../ui/ColorPicker';
import { ConfirmButton } from '../../ui/Buttons';
import cn from 'classnames';

export const LabelWithColorpicker: FC<LabelWithColorpickerProps> = props => {
  const {
    externalEditMode,
    updateLabelTitle,
    labelTitle,
    initialColor,
    updateColor,
    ...rest
  } = props;
  const [innerEditMode, setInnerEditMode] = useState(false);

  const editMode = externalEditMode?.isEditModeOn ?? innerEditMode;
  const setEditMode = externalEditMode?.changeEditMode ?? setInnerEditMode;

  const onConfirm = () => {
    setEditMode(false);
  };

  return (
    <div
      className={cn(styles.wrapper, {
        [styles.defaultCursor]: editMode,
      })}
      {...rest}
    >
      <EditableLabel
        onChange={updateLabelTitle}
        onSave={updateLabelTitle}
        initialValue={labelTitle}
        appearance={{ color: initialColor, isOutline: false }}
        renderView={props => <Label {...props}></Label>}
        viewProps={{
          text: labelTitle,
          appearance: initialColor,
        }}
        externalEditMode={{
          isEditModeOn: editMode,
          changeEditMode: (val: boolean) => setEditMode(val),
        }}
        disableBlurComplete
      />
      {editMode && (
        <>
          <ColorPicker
            initialColor={initialColor}
            onColorChange={updateColor}
          ></ColorPicker>
          <ConfirmButton onClick={onConfirm} style={{ marginLeft: '8px' }} />
        </>
      )}
    </div>
  );
};
