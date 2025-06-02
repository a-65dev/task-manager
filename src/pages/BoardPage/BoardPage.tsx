import { useMemo, useRef, useState } from 'react';
import styles from './BoardPage.module.scss';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { arrayMove, SortableContext } from '@dnd-kit/sortable';
import { createPortal } from 'react-dom';
import { BoardColumn } from '../../components/BoardColumn';
import type { Column, Id, Task } from '../../types/types';
import { AddButton } from '../../ui/Buttons/AddButton';

export default function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [columns, setColumns] = useState<Column[]>([]);
  const columnsIds = useMemo(() => columns.map(col => col.id), [columns]);
  const [activeColumn, setAciveColumn] = useState<Column | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3,
      },
    }),
  );

  const createNewColumn = () => {
    const newColumn: Column = {
      id: crypto.randomUUID(),
      title: `Column ${columns.length + 1}`,
    };
    setColumns([...columns, newColumn]);
  };

  const removeColumn = (id: Id) => {
    setColumns(columns.filter(col => col.id !== id));
  };

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Column') {
      setAciveColumn(event.active.data.current.column);
      return;
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeColumnId = active.id;
    const overColumnId = over.id;

    if (activeColumnId === overColumnId) return;

    setColumns(columns => {
      const activeColumnIdx = columns.findIndex(
        col => col.id === activeColumnId,
      );
      const overColumnIdx = columns.findIndex(col => col.id === overColumnId);
      return arrayMove(columns, activeColumnIdx, overColumnIdx);
    });
  };

  const updateColumnTitle = (id: Id, title: string) => {
    setColumns(columns.map(col => (col.id === id ? { ...col, title } : col)));
  };

  const createTask = (columnId: Id) => {
    const newTask = {
      id: crypto.randomUUID(),
      columnId,
      title: `Task ${tasks.length + 1}`,
    };
    setTasks([...tasks, newTask]);
  };

  const removeTask = (id: Id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className={styles.boardWrapper} ref={containerRef}>
      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        <SortableContext items={columnsIds}>
          {columns.map(col => (
            <BoardColumn
              key={col.id}
              column={col}
              removeColumn={() => removeColumn(col.id)}
              updateColumnTitle={updateColumnTitle}
              removeTask={removeTask}
              createTask={createTask}
              tasks={tasks.filter(task => task.columnId === col.id)}
            ></BoardColumn>
          ))}
        </SortableContext>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <BoardColumn
                isOverlay
                removeTask={removeTask}
                column={activeColumn}
                removeColumn={() => removeColumn(activeColumn.id)}
                updateColumnTitle={updateColumnTitle}
                createTask={() => {}}
                tasks={tasks.filter(task => task.columnId === activeColumn.id)}
              />
            )}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>

      <AddButton appearence="big" onClick={createNewColumn}>
        Add Column
      </AddButton>
    </div>
  );
}

export const Component = BoardPage;
