import { type FC } from 'react';
import type { CheckboxListProps } from '.';
import styles from './CheckboxList.module.scss';
import cn from 'classnames';
import { EditableLabel } from '../../components/EditableLabel';
import { DeleteButton } from '../Buttons';
import { Checkbox } from '../Checkbox/Checkbox';

export const CheckboxList: FC<CheckboxListProps> = props => {
  const { items, editMode = false } = props;
  return (
    <ul className={styles.list}>
      {items.map(item => (
        <li key={item.id} className={styles.itemWrapper}>
          <Checkbox
            onToggle={item?.onToggle}
            isChecked={item.isDone}
            text={!editMode ? item.title : undefined}
            textAppearance="strikeOnCheck"
          />
          {editMode && (
            <div className={styles.editableItem}>
              <EditableLabel
                initialValue={item.title}
                initialEditMode={item.isEditing}
                renderView={props => <span {...props}>{item.title}</span>}
                onSave={value => item.onEdit?.(value)}
                viewProps={{
                  className: cn(styles.item, { [styles.checked]: item.isDone }),
                  tabIndex: 0,
                }}
                appearance={{ height: 'small', isOutline: true }}
                placeholder="New subtask"
              />
              <div className={styles.itemActions}>
                <DeleteButton onClick={item.onDelete} />
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};
