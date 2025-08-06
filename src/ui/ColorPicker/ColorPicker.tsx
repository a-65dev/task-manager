import { useState } from 'react';
import type { ColorPickerProps } from '.';
import styles from './ColorPicker.module.scss';
import { COLOR_PALETTE } from '../../consts/colorPalette';
import type { BgAccentColors, BgAccentColorValues } from '../../types/colors';
import cn from 'classnames';

export const ColorPicker: React.FC<ColorPickerProps> = ({
  initialColor = 'lightGray',
  availableColors = COLOR_PALETTE,
  onColorChange,
  position = 'right',
}) => {
  const [selectedColor, setSelectedColor] = useState(
    availableColors[initialColor],
  );
  const [isOpen, setIsOpen] = useState(false);

  const handleColorSelect = (
    colorName: BgAccentColors,
    color: BgAccentColorValues,
  ) => {
    setSelectedColor(color);
    onColorChange(colorName);
    setIsOpen(false);
  };

  return (
    <div className={styles.colorPickerContainer}>
      <div
        className={styles.colorPreview}
        style={{
          backgroundColor: selectedColor,
        }}
        onClick={() => setIsOpen(!isOpen)}
      />

      {isOpen && (
        <div
          className={cn(styles.colorPalette, {
            [styles.left]: position === 'left',
            [styles.right]: position === 'right',
            [styles.center]: position === 'center',
          })}
        >
          {Object.entries(availableColors).map(([colorName, color]) => (
            <div
              key={color}
              className={styles.colorSwatch}
              style={{ backgroundColor: color }}
              onClick={() =>
                handleColorSelect(colorName as BgAccentColors, color)
              }
              title={colorName}
            />
          ))}
        </div>
      )}
    </div>
  );
};
