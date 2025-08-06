import { memo, useEffect, useRef, useState, type FC } from 'react';
import type { SubtaskListProps } from '.';
import styles from './SubtaskList.module.scss';
import { CheckboxList } from '../../ui/CheckboxList';
import { AddButton } from '../../ui/Buttons';

export const SubtaskList: FC<SubtaskListProps> = memo(props => {
  const { onAdd, onDelete, onUpdate, subtasks, editMode = false } = props;
  const addSubtask = () => {
    if (onAdd) onAdd('', false);
  };
  const prevCountRef = useRef<number | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (
      prevCountRef.current !== null &&
      prevCountRef.current < subtasks.length
    ) {
      const lastId = subtasks[subtasks.length - 1].id;
      setEditingId(lastId);
    } else {
      if (editingId) {
        setEditingId(null);
      }
    }
    prevCountRef.current = subtasks.length;
  }, [subtasks.length]);

  return (
    <div className={styles.wrapper}>
      <CheckboxList
        editMode={editMode}
        items={subtasks.map(item => ({
          ...item,
          onEdit: title => onUpdate(item.id, title, item.isDone),
          onToggle: (isDone: boolean) => onUpdate(item.id, item.title, isDone),
          onDelete: () => (onDelete ? onDelete(item.id) : undefined),
          isEditing: item.id === editingId,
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
