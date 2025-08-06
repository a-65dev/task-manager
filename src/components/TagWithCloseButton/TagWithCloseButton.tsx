import { type FC } from 'react';
import type { TagWithCloseButtonProps } from '.';
import { TagWithButton } from '../../ui/TagWithButton';
import { CloseButton } from '../../ui/Buttons/CloseButton';

export const TagWithCloseButton: FC<TagWithCloseButtonProps> = props => {
  const { text, onDelete, appearance } = props;
  return (
    <TagWithButton
      text={text}
      appearance={appearance}
      renderButton={props => <CloseButton {...props} />}
      buttonProps={{ onClick: onDelete }}
    />
  );
};
