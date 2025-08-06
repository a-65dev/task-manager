import { useEffect, useRef, useState, type FC } from 'react';
import type { LabelComposerProps } from '.';
import styles from './LabelComposer.module.scss';
import { TextInput } from '../../ui/TextInput';
import { ColorPicker } from '../../ui/ColorPicker';
import { type BgAccentColors } from '../../types/colors';
import { ConfirmButton } from '../../ui/Buttons';
import { ErrorMessage } from '../../ui/ErrorMessage';
import { z } from 'zod';

const labelSchema = z.object({
  labelText: z.string().min(3, 'Minimum 3 simbols'),
});

export const LabelComposer: FC<LabelComposerProps> = props => {
  const {
    initialColor = 'lightGray',
    initialText = '',
    placeholder = '',
    onSubmit,
    onCancel,
    onChange,
  } = props;
  const [errors, setErrors] = useState<
    z.ZodFormattedError<
      {
        labelText: string;
      },
      string
    >
  >({ _errors: [] });
  const [color, setColor] = useState<BgAccentColors>(initialColor);
  const [text, setText] = useState<string>(initialText);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (onChange) onChange({ text, color });
  }, [text, color, onChange]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Enter':
        handleSubmit();
        break;
      case 'Escape':
        if (onCancel) onCancel();
        break;
    }
  };

  const handleSubmit = () => {
    const validationResult = labelSchema.safeParse({ labelText: text });
    if (!validationResult.success) {
      const validationErrors = validationResult.error.format();
      setErrors(validationErrors);
      inputRef.current?.focus();
    } else {
      setErrors({ _errors: [] });
      onSubmit({ text, color });
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.composer}>
        <TextInput
          placeholder={placeholder}
          autoFocus
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          ref={inputRef}
        />
        <ColorPicker
          onColorChange={color => {
            setColor(color);
          }}
          position="center"
        />
        <ConfirmButton onClick={handleSubmit} type="button" />
      </div>
      {!!errors.labelText && (
        <ErrorMessage messageText={errors.labelText._errors.join(', ')} />
      )}
    </div>
  );
};
