import {
  useSensors,
  useSensor,
  PointerSensor,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from '@dnd-kit/core';
import throttle from 'lodash.throttle';
import { useState, useMemo } from 'react';
import { isElemHasScroll } from '../helpers/domHelpers';
import {
  switchColumns,
  changeTaskColumn,
  switchTasksInColumns,
} from '../types/actions';
import type { Id, Task } from '../types/state';
import { useColumnScrollManagement } from './useColumnScrollManagement';
import { useTaskManagerDispatch } from '../context/taskManagerContext';
import { customCollisionDetection } from '../helpers/customCollisionDetection';
// import { useScrollToActiveTask } from './useScrollToActiveTask';

export function useKanbanDnd() {
  const dispatch = useTaskManagerDispatch();
  const [activeColumn, setAciveColumn] = useState<Id | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  // const { taskRefs } = useScrollToActiveTask(activeTask);
  const {
    temporarilyDisableColumnScroll,
    scrollDisabledComlumnIds,
    scrollableContainerRefs,
    resetColumnScroll,
  } = useColumnScrollManagement();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
  );

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Column') {
      setAciveColumn(event.active.data.current.column.id);
      return;
    }

    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
      return;
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setAciveColumn(null);
    setActiveTask(null);
    resetColumnScroll();

    if (over?.id && active.data.current?.type === 'Column') {
      dispatch(switchColumns(active.id as Id, over.id as Id));
    }
  };

  const onDragOver = useMemo(
    () =>
      throttle((event: DragOverEvent) => {
        const { active, over } = event;

        if (
          !over ||
          active.id === over.id ||
          active.data.current?.type === 'Column'
        )
          return;

        const activeElem = active.data.current;
        const overElem = over.data.current;

        if (activeElem) {
          const overColumnId = overElem?.task?.columnId ?? over.id;
          const activeTaskColumnId = activeElem?.task.columnId as Id;

          const overTop = over.rect.top;
          const overHeight = over.rect.height;
          const activeTop = active.rect.current.translated?.top;

          if (activeTaskColumnId !== overColumnId) {
            if (
              !isElemHasScroll(
                scrollableContainerRefs.current[activeTaskColumnId],
              )
            ) {
              temporarilyDisableColumnScroll(activeTaskColumnId);
            }

            if (overElem?.type === 'Column') {
              dispatch(changeTaskColumn(activeElem.task.id, overColumnId));
            }

            if (overElem?.type === 'Task') {
              let insertPosition: 'before' | 'after' | null = null;

              if (activeTop && activeTop > overTop + (overHeight / 5) * 2) {
                insertPosition = 'after';
              } else {
                insertPosition = 'before';
              }
              dispatch(
                changeTaskColumn(activeElem.task.id, overColumnId, {
                  overId: over.id as Id,
                  insertPosition,
                }),
              );
            }
          } else if (overElem?.type === 'Task') {
            dispatch(
              switchTasksInColumns(activeElem.task.id, overElem.task.id),
            );
          }
        }
      }, 60),
    [],
  );

  const collisionDetection = customCollisionDetection;

  return {
    DndContextProps: {
      sensors,
      onDragEnd,
      onDragStart,
      onDragOver,
      collisionDetection,
      // autoScroll,
    },
    activeColumn,
    activeTask,
    scrollDisabledComlumnIds,
    scrollableContainerRefs,
    // taskRefs,
  };
}
