import type { Id } from '../../types/state';

export interface ColumnComposerDialogProps {
  onClose: () => void;
  onSubmitColumn?: (id: Id) => void;
}
