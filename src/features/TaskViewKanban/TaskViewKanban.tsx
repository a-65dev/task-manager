import styles from './TaskViewKanban.module.scss';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import { SortableContext } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { KanbanColumn } from '../../components/KanbanColumn';
import { TaskCard } from '../../components/TaskCard';
import type { Id } from '../../types/state';
import {
  deleteColumn,
  deleteTask,
  updateColumn,
  updateSubtask,
} from '../../types/actions';
import { useKanbanDnd } from '../../hooks/useKanbanDnd';
import {
  useTaskManagerDispatch,
  useTaskManagerState,
} from '../../context/taskManagerContext';
import { SubtaskList } from '../../components/SubtaskList';
import { useTaskModal } from '../../context/taskModalContext';
import { KanbanAddColumn } from '../../components/KanbanAddColumn';
import { TagsView } from '../../ui/TagsView';
import { useProcessedTasks } from '../../hooks/useProcessedTasks';

export default function TaskViewKanban() {
  const { tags, subtasks } = useTaskManagerState();
  const dispatch = useTaskManagerDispatch();
  const { openModal } = useTaskModal();
  const {
    DndContextProps,
    activeColumn,
    activeTask,
    scrollDisabledComlumnIds,
    scrollableContainerRefs,
    // taskRefs,
  } = useKanbanDnd();
  const {
    processedTasks: tasks,
    processedColumns: columns,
    processedColumnOrder: columnOrder,
  } = useProcessedTasks({
    enableFilter: true,
    includeArchive: true,
  });

  const renderTags = (taskId: Id) => {
    return <TagsView tags={tasks[taskId]?.tags?.map(id => tags[id])} />;
  };

  const renderSubtasks = (taskId: Id) => {
    return (
      tasks[taskId]?.subtasks?.length > 0 && (
        <SubtaskList
          subtasks={tasks[taskId].subtasks.map(itemId => subtasks[itemId])}
          onUpdate={(id: Id, title: string, isDone: boolean) =>
            dispatch(updateSubtask(id, title, isDone))
          }
        />
      )
    );
  };

  const renderTasks = (colId: Id) => (editMode: boolean) => {
    {
      return columns[colId].tasks?.map(id => (
        <TaskCard
          task={tasks[id]}
          deleteTask={id => dispatch(deleteTask(id))}
          key={id}
          tags={renderTags(id)}
          subtasks={renderSubtasks(id)}
          onEdit={() => openModal({ task: tasks[id] })}
          // taskRefs={el => (taskRefs.current[id] = el)}
          taskRefs={() => {}}
          isDragDisabled={editMode}
        ></TaskCard>
      ));
    }
  };

  return (
    <div className={styles.boardWrapper}>
      <DndContext {...DndContextProps}>
        <SortableContext items={columnOrder}>
          {columnOrder.map(colId => {
            if (columns[colId])
              return (
                <KanbanColumn
                  addTask={() => openModal({ task: { columnId: colId } })}
                  key={colId}
                  column={columns[colId]}
                  deleteColumn={() => dispatch(deleteColumn(colId))}
                  updateColumn={({ title, color }) =>
                    dispatch(updateColumn({ id: colId, title, color }))
                  }
                  taskListRef={(el: HTMLDivElement) => {
                    scrollableContainerRefs.current[colId] = el;
                  }}
                  isDisabledScroll={scrollDisabledComlumnIds.includes(colId)}
                  renderTasks={renderTasks(colId)}
                ></KanbanColumn>
              );
          })}
        </SortableContext>

        <KanbanAddColumn />

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <KanbanColumn
                isOverlay
                column={columns[activeColumn]}
                deleteColumn={() => {}}
                updateColumn={() => {}}
                addTask={() => {}}
                renderTasks={renderTasks(activeColumn)}
              />
            )}
            {activeTask && (
              <TaskCard
                isOverlay
                deleteTask={() => {}}
                task={activeTask}
                tags={renderTags(activeTask.id)}
                subtasks={renderSubtasks(activeTask.id)}
                onEdit={() => openModal({ task: activeTask })}
                taskRefs={() => {}}
              />
            )}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>
    </div>
  );
}

export const Component = TaskViewKanban;
