import { useTaskManagerState } from '../context/taskManagerContext';
import { useFiltersContext } from '../context/filersContext';
import type { SortOptions, Task } from '../types/state';
import { ARCHIVE_COLUMN_ID } from '../consts/archive';

const DATE_MIN_VALUE = -8640000000000000;

function assertNever(value: never): never {
  throw new Error(`Unexpected sortBy value: ${value}`);
}

function filterTasks(tasks: Task[], filter: string) {
  if (!filter) return tasks;

  const searchText = filter.toLowerCase();
  return tasks.filter(
    task =>
      task.title.toLowerCase().includes(searchText) ||
      task.description?.toLowerCase().includes(searchText),
  );
}

function sortTasks(tasks: Task[], sortBy: SortOptions) {
  const sortedTasks = [...tasks];
  switch (sortBy) {
    case 'title-asc':
      return sortedTasks.sort((a, b) => a.title.localeCompare(b.title));
    case 'title-desc':
      return sortedTasks.sort((a, b) => b.title.localeCompare(a.title));
    case 'deadline-asc':
      return sortedTasks.sort((a, b) => {
        const dateA = a.deadline ?? new Date(DATE_MIN_VALUE);
        const dateB = b.deadline ?? new Date(DATE_MIN_VALUE);
        return dateA.getTime() - dateB.getTime();
      });
    case 'deadline-desc':
      return sortedTasks.sort((a, b) => {
        const dateA = a.deadline ?? new Date(DATE_MIN_VALUE);
        const dateB = b.deadline ?? new Date(DATE_MIN_VALUE);
        return dateB.getTime() - dateA.getTime();
      });
    case 'unsorted':
      return tasks;

    default: {
      return assertNever(sortBy);
    }
  }
}

interface TaskOptions {
  enableFilter?: boolean;
  enableSort?: boolean;
  includeArchive?: boolean;
}

export const useProcessedTasks = ({
  enableFilter = false,
  enableSort = false,
  includeArchive = false,
}: TaskOptions = {}) => {
  const { tasks, columns, columnOrder } = useTaskManagerState();
  const { filter, sortBy, isArchiveVisible } = useFiltersContext();

  const tasksArray = Object.values(tasks);

  const processedTasksArray =
    includeArchive && isArchiveVisible
      ? tasksArray
      : tasksArray.filter(task => task.columnId !== ARCHIVE_COLUMN_ID);

  const filteredTasks =
    enableFilter && filter
      ? filterTasks(processedTasksArray, filter)
      : processedTasksArray;

  const sortedAndFilteredTasks = enableSort
    ? sortTasks(filteredTasks, sortBy)
    : filteredTasks;

  const processedTasks = Object.fromEntries(
    sortedAndFilteredTasks.map(task => [task.id, task]),
  );

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { [ARCHIVE_COLUMN_ID]: _, ...columnsWithoutArchive } = columns;
  const processedColumns =
    includeArchive && isArchiveVisible ? { ...columns } : columnsWithoutArchive;

  const processedColumnOrder =
    includeArchive && isArchiveVisible
      ? columnOrder
      : columnOrder.filter(id => id !== ARCHIVE_COLUMN_ID);

  return { processedTasks, processedColumns, processedColumnOrder };
};
