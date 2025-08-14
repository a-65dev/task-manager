import { useEffect, useRef, useState, type FC } from 'react';
import type { StatusSelectorProps } from '.';
import styles from './StatusSelector.module.scss';
import { COLOR_PALETTE } from '../../consts/colorPalette';
import { AddButton } from '../Buttons';
import { Selector } from '../Selector';
import type { Id } from '../../types/state';
import { ColumnComposerDialog } from '../../components/ColumnComposerDialog';

const DEFAULT_COLOR = 'var(--bg-secondary-color)';

export const StatusSelector: FC<StatusSelectorProps> = props => {
  const {
    options,
    value = options[0]?.id,
    onChange,
    withAddButton = false,
    ...rest
  } = props;
  const [currentValue, setCurrentValue] = useState<Id | undefined>(value);
  const [backgroundColor, setBackgroundColor] = useState<string>(
    getBgColor(value),
  );
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  function getBgColor(id: Id | undefined) {
    if (!id) return DEFAULT_COLOR;
    const columnIndex = options.findIndex(item => item.id === id);
    const colorName = options[columnIndex].color;
    return colorName ? COLOR_PALETTE[colorName] : DEFAULT_COLOR;
  }

  const prevValue = useRef<string | undefined>(value);
  const updateStatus = () => {
    if (currentValue && prevValue.current !== currentValue) {
      prevValue.current = currentValue;
      setBackgroundColor(getBgColor(currentValue));
      onChange(currentValue);
    }
  };

  useEffect(() => updateStatus(), [currentValue]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentValue(e.target.value);
  };

  return (
    <div className={styles.wrapper}>
      {options.length > 0 ? (
        <Selector
          onChange={handleChange}
          options={options}
          value={currentValue ?? options[0].id}
          style={{ backgroundColor }}
          {...rest}
        />
      ) : (
        'Add new column'
      )}

      {withAddButton && (
        <>
          <AddButton
            appearance="xs"
            type="button"
            onClick={() => setIsEditorOpen(true)}
            disabled={isEditorOpen}
          ></AddButton>
          {isEditorOpen && (
            <ColumnComposerDialog
              onClose={() => setIsEditorOpen(false)}
              onSubmitColumn={(id: Id) => setCurrentValue(id)}
            />
          )}
        </>
      )}
    </div>
  );
};
