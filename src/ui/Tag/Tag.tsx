import { memo, type FC } from 'react';
import type { TagProps } from '.';
import styles from './Tag.module.scss';
import { Label } from '../Label';

export const Tag: FC<TagProps> = memo(props => {
  return <Label className={styles.tag} {...props}></Label>;
});
