import { type FC } from 'react';
import type { ColumnComposerDialogProps } from '.';
import styles from './ColumnComposerDialog.module.scss';
import { Dialog } from '../../ui/Dialog';
import { ColumnComposer } from '../ColumnComposer/ColumnComposer';

export const ColumnComposerDialog: FC<ColumnComposerDialogProps> = ({
  onClose,
  onSubmitColumn,
}) => {
  return (
    <Dialog className={styles.wrapper} onClose={onClose}>
      <ColumnComposer onClose={onClose} onSubmitColumn={onSubmitColumn} />
    </Dialog>
  );
};
