import { type FC } from 'react';
import type { TagWithDeleteButtonProps } from '.';
import { TagWithButton } from '../../ui/TagWithButton';
import { DeleteButton } from '../../ui/Buttons';

export const TagWithDeleteButton: FC<TagWithDeleteButtonProps> = props => {
  const { text, onDelete, appearance } = props;
  return (
    <TagWithButton
      text={text}
      appearance={appearance}
      renderButton={props => <DeleteButton {...props} />}
      buttonProps={{ onClick: onDelete }}
    />
  );
};
