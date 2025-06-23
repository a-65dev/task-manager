import { type FC } from 'react';
import type { CheckboxListProps } from '.';
import styles from './CheckboxList.module.scss';
import cn from 'classnames';
import { EditableLabel } from '../../components/EditableLabel';
import { DeleteButton } from '../Buttons';

export const CheckboxList: FC<CheckboxListProps> = props => {
  const { items } = props;
  return (
    <ul className={styles.list}>
      {items.map(item => (
        <li key={item.id} className={styles.itemWrapper}>
          <label className={cn(styles.item, { [styles.checked]: item.isDone })}>
            <input
              type="checkbox"
              checked={item.isDone}
              onChange={e => item?.onToggle?.(e.target.checked)}
            />
            <span className={styles.checkmark} />
            {!item.onEdit && <span>{item.title}</span>}
          </label>
          {item.onEdit && (
            <>
              <EditableLabel
                initialValue={item.title}
                renderView={props => <span {...props}>{item.title}</span>}
                onChange={value => item.onEdit?.(value)}
                viewProps={{
                  className: cn(styles.item, { [styles.checked]: item.isDone }),
                }}
                appearance={{ height: 'small', isOutline: false }}
              />
              <div className={styles.itemActions}>
                <DeleteButton onClick={item.onDelete} />
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};
