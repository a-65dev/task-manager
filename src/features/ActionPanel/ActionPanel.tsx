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
import cn from 'classnames';
import { useIsSmallScreen } from '../../hooks/useIsSmallScreen';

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
    isArchiveVisible,
    setIsArchiveVisible,
  } = useFiltersContext();
  const { openModal } = useTaskModal();
  const location = useLocation();
  const isSortDisabled = location.pathname === ROUTES.BOARD;
  const { isSmallScreen } = useIsSmallScreen();

  return (
    <div className={styles.wrapper} {...props}>
      <div className={styles.actions}>
        <div className={styles.actionItem}>
          <Checkbox
            onToggle={setIsArchiveVisible}
            isChecked={isArchiveVisible}
            text={isSmallScreen ? 'Archive' : 'Show archive'}
            textAppearance="dimOnUncheck"
            textPosition="left"
          />
        </div>
        {!isSortDisabled && (
          <div className={styles.actionItem}>
            <span className={styles.labelText}>Sort by:</span>
            <Selector
              value={sortBy}
              onChange={e => {
                setSortBy(e.target.value as SortOptions);
              }}
              options={options.map(option => ({ id: option, title: option }))}
            />
          </div>
        )}
        <label className={cn(styles.actionItem, styles.searchInput)}>
          <span className={styles.labelText}>Filter:</span>

          <TextInput
            value={filter}
            onChange={e => setFilter(e.target.value)}
            placeholder={'Search...'}
          />
        </label>
        <AddButton
          appearance={isSmallScreen ? 'xs' : 'small'}
          text={isSmallScreen ? undefined : 'Add task'}
          onClick={() => {
            openModal({});
          }}
        />
      </div>
    </div>
  );
};
