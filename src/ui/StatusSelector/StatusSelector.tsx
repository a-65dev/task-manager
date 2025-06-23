import { useState, type FC } from 'react';
import type { StatusSelectorProps } from '.';
import styles from './StatusSelector.module.scss';
import { COLOR_PALETTE } from '../../consts/colorPalette';
import type { BgAccentColors } from '../../types/colors';

const DEFAULT_COLOR = 'var(--bg-secondary-color)';

export const StatusSelector: FC<StatusSelectorProps> = props => {
  const { options, initialColumnId = options[0].id } = props;
  const [backgroundColor, setBackgroundColor] = useState<string>(
    getInitialColor(),
  );

  function getInitialColor() {
    if (!initialColumnId) return DEFAULT_COLOR;
    const columnIndex = options.findIndex(item => item.id === initialColumnId);
    const colorName = options[columnIndex].color;
    return colorName ? COLOR_PALETTE[colorName] : DEFAULT_COLOR;
  }

  const onChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const colorName = selectedOption.getAttribute('data-color');
    const color = colorName
      ? COLOR_PALETTE[colorName as BgAccentColors]
      : DEFAULT_COLOR;
    setBackgroundColor(color);
  };
  return (
    <select
      className={styles.selector}
      {...props}
      onChange={onChange}
      style={{ backgroundColor }}
    >
      {options.map(item => (
        <option
          key={item.id}
          value={item.title}
          className={styles.selectOption}
          data-color={item.color}
        >
          {item.title}
        </option>
      ))}
    </select>
  );
};
