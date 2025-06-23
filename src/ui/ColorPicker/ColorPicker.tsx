import { useState } from 'react';
import type { ColorPickerProps } from '.';
import styles from './ColorPicker.module.scss';
import { COLOR_PALETTE } from '../../consts/colorPalette';
import type { BgAccentColors, BgAccentColorValues } from '../../types/colors';

export const ColorPicker: React.FC<ColorPickerProps> = ({
  initialColor = 'lightGray',
  availableColors = COLOR_PALETTE,
  onColorChange,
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
        <div className={styles.colorPalette}>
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
