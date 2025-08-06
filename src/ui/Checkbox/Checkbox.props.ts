export interface CheckboxProps {
  isChecked?: boolean;
  onToggle?: (val: boolean) => void;
  text?: string;
  textAppearance?: 'strikeOnCheck' | 'dimOnUncheck' | 'default';
  textPosition?: 'right' | 'left';
}
