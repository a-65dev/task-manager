import { useMemo, useRef, useState, type WheelEvent } from 'react';
import styles from './BoardPage.module.scss';
import plusIcon from '/plus.svg';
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

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (containerRef.current) {
      containerRef.current.scrollLeft += e.deltaY * 2;
    }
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

  return (
    <div
      className={styles.boardWrapper}
      onWheel={handleWheel}
      ref={containerRef}
    >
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
              createTask={createTask}
              tasks={tasks.filter(task => task.columnId === col.id)}
            ></BoardColumn>
          ))}
        </SortableContext>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <BoardColumn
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

      <button onClick={createNewColumn} className={styles.addColumnButton}>
        <img src={plusIcon} alt="plus icon" />
        Add Column
      </button>
    </div>
  );
}

export const Component = BoardPage;
