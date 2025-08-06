import { useEffect, useRef, useState, type FC } from 'react';
import type { KanbanAddColumnProps } from '.';
import styles from './KanbanAddColumn.module.scss';
import { ColumnComposer } from '../ColumnComposer';
import { AddButton } from '../../ui/Buttons';

export const KanbanAddColumn: FC<KanbanAddColumnProps> = props => {
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const columnComposerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAddingColumn && columnComposerRef.current) {
      columnComposerRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [isAddingColumn]);

  return (
    <>
      {isAddingColumn ? (
        <ColumnComposer
          ref={columnComposerRef}
          onClose={() => {
            setIsAddingColumn(false);
          }}
          hasCloseButton
          style={{ margin: '12px' }}
        />
      ) : (
        <AddButton
          text="Add Column"
          appearance="big"
          onClick={() => {
            setIsAddingColumn(true);
          }}
        />
      )}
    </>
  );
};
