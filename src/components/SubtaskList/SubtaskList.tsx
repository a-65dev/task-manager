import { type FC } from 'react';
import type { SubtaskListProps } from '.';
import styles from './SubtaskList.module.scss';
import { CheckboxList } from '../../ui/CheckboxList';
import { AddButton } from '../../ui/Buttons';

export const SubtaskList: FC<SubtaskListProps> = props => {
  const { onAdd, onDelete, onUpdate, subtasks } = props;
  const addSubtask = () => {
    onAdd('New subtask', false);
  };

  return (
    <div className={styles.wrapper}>
      <CheckboxList
        items={subtasks.map(item => ({
          ...item,
          onEdit: title => onUpdate(item.id, title, item.isDone),
          onToggle: (isDone: boolean) => onUpdate(item.id, item.title, isDone),
          onDelete: () => onDelete(item.id),
        }))}
      />
      <AddButton appearance="small" onClick={addSubtask}></AddButton>
    </div>
  );
};
