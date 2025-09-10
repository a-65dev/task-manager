import React from 'react';
import {
  useTaskManagerDispatch,
  useTaskManagerState,
} from '../../context/taskManagerContext';
import { useTaskModal } from '../../context/taskModalContext';
import { changeTaskColumn, updateTask } from '../../types/actions';
import { DeleteButton, EditButton } from '../../ui/Buttons';
import { DateInput } from '../../ui/DateInput';
import { StatusSelector } from '../../ui/StatusSelector';
import { TagsView } from '../../ui/TagsView';
import styles from './TaskViewList.module.scss';
import cn from 'classnames';
import { useProcessedTasks } from '../../hooks/useProcessedTasks';

export default function TaskViewList() {
  const { tags } = useTaskManagerState();
  const dispatch = useTaskManagerDispatch();

  const { openModal } = useTaskModal();
  const { processedTasks, processedColumns: columns } = useProcessedTasks({
    enableFilter: true,
    enableSort: true,
    includeArchive: true,
  });
  const taskList = Object.values(processedTasks);

  return (
    <div className={styles.wrapper}>
      <div className={styles.taskRow}>
        <div className={cn(styles.header, styles.rowCell, styles.title)}>
          Card title
        </div>
        <div className={cn(styles.header, styles.rowCell, styles.descriprtion)}>
          Description
        </div>
        <div className={cn(styles.header, styles.rowCell, styles.tags)}>
          Tags
        </div>
        <div className={cn(styles.header, styles.rowCell, styles.status)}>
          Status
        </div>
        <div className={cn(styles.header, styles.rowCell, styles.deadline)}>
          Deadline
        </div>
        <div className={cn(styles.header, styles.rowCell, styles.actions)}>
          Actions
        </div>
      </div>
      {taskList.map(task => (
        <div className={styles.taskRow} key={task.id}>
          <div className={cn(styles.rowCell, styles.title)}>{task.title}</div>
          <div className={cn(styles.rowCell, styles.descriprtion)}>
            {task.description || 'no descriprtion'}
          </div>
          <div className={cn(styles.rowCell, styles.tags)}>
            <TagsView tags={task.tags.map(id => tags[id])} />
          </div>
          <div className={cn(styles.rowCell, styles.status)}>
            <StatusSelector
              options={Object.values(columns)}
              value={task.columnId}
              onChange={value => dispatch(changeTaskColumn(task.id, value))}
            />
          </div>
          <div className={cn(styles.rowCell, styles.deadline)}>
            <DateInput
              value={task?.deadline?.toISOString().split('T')[0] ?? ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                dispatch(
                  updateTask({
                    id: task.id,
                    deadline: new Date(e.target.value),
                  }),
                )
              }
            />
          </div>
          <div className={cn(styles.rowCell, styles.actions)}>
            <EditButton onClick={() => openModal({ task: task })} />
            <DeleteButton />
          </div>
        </div>
      ))}
    </div>
  );
}

export const Component = TaskViewList;
