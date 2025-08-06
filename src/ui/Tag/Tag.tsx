import { memo, type FC } from 'react';
import type { TagProps } from '.';
import { Label } from '../Label';

export const Tag: FC<TagProps> = memo(props => {
  return <Label isTag {...props}></Label>;
});
