import styles from './TaskViewKanban.module.scss';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { KanbanColumn } from '../../components/KanbanColumn';
import { AddButton } from '../../ui/Buttons/AddButton';
import { TaskCard } from '../../components/TaskCard';
import type { Task } from '../../types/state';
import {
  addColumn,
  addTask,
  deleteColumn,
  deleteTask,
  updateColumnTitle,
} from '../../types/actions';
import { useKanbanDnd } from '../../hooks/useKanbanDnd';
import {
  useTaskManagerDispatch,
  useTaskManagerState,
} from '../../context/TaskManagerContext';

export default function TaskViewKanban() {
  const { tasks, columns, columnOrder } = useTaskManagerState();
  const dispatch = useTaskManagerDispatch();
  const {
    DndContextProps,
    activeColumn,
    activeTask,
    scrollDisabledComlumnIds,
    scrollableContainerRefs,
  } = useKanbanDnd();

  return (
    <div className={styles.boardWrapper}>
      <DndContext {...DndContextProps}>
        <SortableContext items={columnOrder}>
          {columnOrder.map(colId => (
            <KanbanColumn
              key={colId}
              column={columns[colId]}
              deleteColumn={() => dispatch(deleteColumn(colId))}
              updateColumnTitle={title =>
                dispatch(updateColumnTitle(title, colId))
              }
              addTask={(task: Partial<Omit<Task, 'id'>>) =>
                dispatch(addTask(colId, task))
              }
              tasks={columns[colId].tasks?.map(id => (
                <TaskCard
                  task={tasks[id]}
                  deleteTask={id => dispatch(deleteTask(id))}
                  key={id}
                ></TaskCard>
              ))}
              taskListRef={(el: HTMLDivElement) => {
                scrollableContainerRefs.current[colId] = el;
              }}
              isDisabledScroll={scrollDisabledComlumnIds.includes(colId)}
            ></KanbanColumn>
          ))}
        </SortableContext>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <KanbanColumn
                isOverlay
                column={columns[activeColumn]}
                deleteColumn={() => {}}
                updateColumnTitle={() => {}}
                addTask={() => {}}
                tasks={columns[activeColumn].tasks?.map(id => (
                  <TaskCard
                    task={tasks[id]}
                    deleteTask={id => dispatch(deleteTask(id))}
                    key={id}
                  ></TaskCard>
                ))}
              />
            )}
            {activeTask && (
              <TaskCard isOverlay deleteTask={() => {}} task={activeTask} />
            )}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>

      <AddButton
        text="Add Column"
        appearence="big"
        onClick={() => dispatch(addColumn(''))}
      />
    </div>
  );
}

export const Component = TaskViewKanban;
