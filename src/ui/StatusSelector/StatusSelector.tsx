import { useEffect, useState, type FC } from 'react';
import type { StatusSelectorProps } from '.';
import styles from './StatusSelector.module.scss';
import { COLOR_PALETTE } from '../../consts/colorPalette';
import type { BgAccentColors } from '../../types/colors';
import { AddButton } from '../Buttons';
import { Selector } from '../Selector';
import type { Id } from '../../types/state';
import { ColumnComposerDialog } from '../../components/ColumnComposerDialog';

const DEFAULT_COLOR = 'var(--bg-secondary-color)';

export const StatusSelector: FC<StatusSelectorProps> = props => {
  const { options, value = options[0]?.id, onChange, ...rest } = props;
  const [currentValue, setCurrentValue] = useState<Id | undefined>(value);
  const [backgroundColor, setBackgroundColor] = useState<string>(
    getBgColor(value),
  );
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  // console.log('status', options, value, currentValue, backgroundColor);

  function getBgColor(id: Id | undefined) {
    if (!id) return DEFAULT_COLOR;
    const columnIndex = options.findIndex(item => item.id === id);
    const colorName = options[columnIndex].color;
    return colorName ? COLOR_PALETTE[colorName] : DEFAULT_COLOR;
  }
  useEffect(() => {
    if (!currentValue) {
      setCurrentValue(options[0]?.id);
    }
  }, [options]);

  useEffect(() => {
    setBackgroundColor(getBgColor(currentValue));
    if (currentValue) {
      onChange(currentValue);
    }
  }, [currentValue]);

  const handelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const colorName = selectedOption.getAttribute('data-color');
    const color = colorName
      ? COLOR_PALETTE[colorName as BgAccentColors]
      : DEFAULT_COLOR;
    setBackgroundColor(color);
    setCurrentValue(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className={styles.wrapper}>
      {options.length > 0 ? (
        <Selector
          onChange={handelChange}
          options={options}
          value={currentValue ?? options[0].id}
          style={{ backgroundColor }}
          {...rest}
        />
      ) : (
        'Add new column'
      )}

      <AddButton
        appearance="xs"
        type="button"
        onClick={() => setIsEditorOpen(true)}
        disabled={isEditorOpen}
      ></AddButton>
      {isEditorOpen && (
        <ColumnComposerDialog onClose={() => setIsEditorOpen(false)} />
      )}
    </div>
  );
};
