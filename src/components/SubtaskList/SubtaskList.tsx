import { memo, type FC } from 'react';
import type { SubtaskListProps } from '.';
import styles from './SubtaskList.module.scss';
import { CheckboxList } from '../../ui/CheckboxList';
import { AddButton } from '../../ui/Buttons';

export const SubtaskList: FC<SubtaskListProps> = memo(props => {
  const { onAdd, onDelete, onUpdate, subtasks, editMode = false } = props;
  const addSubtask = () => {
    if (onAdd) onAdd('New subtask', false);
  };

  return (
    <div className={styles.wrapper}>
      <CheckboxList
        editMode={editMode}
        items={subtasks.map(item => ({
          ...item,
          onEdit: title => onUpdate(item.id, title, item.isDone),
          onToggle: (isDone: boolean) => onUpdate(item.id, item.title, isDone),
          onDelete: () => (onDelete ? onDelete(item.id) : undefined),
        }))}
      />
      {editMode && (
        <AddButton
          appearance="xs"
          onClick={addSubtask}
          type="button"
        ></AddButton>
      )}
    </div>
  );
});
