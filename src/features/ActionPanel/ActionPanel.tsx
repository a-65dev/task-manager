import { type FC } from 'react';
import type { ActionPanelProps } from '.';
import styles from './ActionPanel.module.scss';
import { TextInput } from '../../ui/TextInput';
import { AddButton } from '../../ui/Buttons';
import type { SortOptions } from '../../types/state';
import { useFiltersContext } from '../../context/filersContext';
import { useTaskModal } from '../../context/taskModalContext';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '../../router';
import { Selector } from '../../ui/Selector';
import { Checkbox } from '../../ui/Checkbox';

const options: SortOptions[] = [
  'unsorted',
  'title-asc',
  'title-desc',
  'deadline-asc',
  'deadline-desc',
];

export const ActionPanel: FC<ActionPanelProps> = props => {
  const {
    filter,
    setFilter,
    sortBy,
    setSortBy,
    isBacklogVisible,
    setIsBacklogVisible,
    resetFilters,
  } = useFiltersContext();
  const { openModal } = useTaskModal();
  const location = useLocation();
  const isSortDisabled = location.pathname === ROUTES.BOARD;

  return (
    <div className={styles.wrapper} {...props}>
      <div className={styles.actions}>
        <div className={styles.actionItem}>
          <Checkbox
            onToggle={setIsBacklogVisible}
            isChecked={isBacklogVisible}
            text="Show backlog"
            textAppearance="dimOnUncheck"
            textPosition="left"
          />
        </div>
        {!isSortDisabled && (
          <div className={styles.actionItem}>
            Sort by
            <Selector
              value={sortBy}
              onChange={e => {
                setSortBy(e.target.value as SortOptions);
              }}
              options={options.map(option => ({ id: option, title: option }))}
            />
          </div>
        )}
        <label className={styles.actionItem}>
          Filter
          <TextInput value={filter} onChange={e => setFilter(e.target.value)} />
        </label>
        <AddButton
          appearance="small"
          text="Add task"
          onClick={() => {
            openModal({});
          }}
        />
      </div>
    </div>
  );
};
