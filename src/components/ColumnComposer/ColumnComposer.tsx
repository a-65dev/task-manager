import { type FC } from 'react';
import type { ColumnComposerProps } from '.';
import styles from './ColumnComposer.module.scss';
import { LabelComposer } from '../LabelComposer';
import { useTaskManagerDispatch } from '../../context/taskManagerContext';
import type { BgAccentColors } from '../../types/colors';
import { addColumn } from '../../types/actions';
import { CloseButton } from '../../ui/Buttons';
import cn from 'classnames';

export const ColumnComposer: FC<ColumnComposerProps> = props => {
  const { onClose, hasCloseButton = false, style, onSubmitColumn, ref } = props;
  const dispatch = useTaskManagerDispatch();

  const createColumn = (data: { text: string; color: BgAccentColors }) => {
    const id = crypto.randomUUID();
    dispatch(addColumn(data.text, data.color, id));
    onSubmitColumn?.(id);
    onClose();
  };
  return (
    <div
      ref={ref}
      className={cn(styles.wrapper, { [styles.withBorder]: hasCloseButton })}
      style={style}
    >
      <LabelComposer onSubmit={createColumn} />
      {hasCloseButton && <CloseButton onClick={onClose} />}
    </div>
  );
};
