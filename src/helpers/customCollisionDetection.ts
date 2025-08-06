import {
  closestCenter,
  closestCorners,
  type CollisionDetection,
} from '@dnd-kit/core';

const taskCollisionDetection: CollisionDetection = args => {
  const { active, collisionRect } = args;

  const collisions = closestCenter(args);
  const overEl = collisions[0];

  if (active.id === overEl.id) return [];

  if (
    overEl.data?.droppableContainer.data.current.type === 'Column' &&
    active.data.current?.task.columnId !== overEl.id
  ) {
    return closestCorners(args);
  }

  if (
    overEl.data?.droppableContainer.data.current.type === 'Task' &&
    active.data.current?.task?.columnId !==
      overEl.data?.droppableContainer.data.current?.task?.columnId
  ) {
    return collisions;
  }

  const activeTop = collisionRect.top;

  return collisions.filter(collision => {
    if (
      collision.data?.droppableContainer.data.current.type === 'Column' ||
      collision.id === active.id ||
      active.data.current?.task?.columnId !==
        collision.data?.droppableContainer.data.current?.task?.columnId
    )
      return false;
    const overRect = collision.data?.droppableContainer.rect?.current;
    if (overRect) {
      const overTop = overRect.top;
      const overHeight = overRect.height;

      const overIdx =
        collision.data?.droppableContainer.data.current.sortable.index;
      const activeIdx = active.data.current?.sortable.index;

      const isMovingUp = overIdx - activeIdx < 0;

      if (
        (!isMovingUp && activeTop > overTop + (overHeight * 3) / 5) ||
        (isMovingUp && activeTop < overTop + (overHeight * 2) / 5)
      ) {
        return true;
      }

      return false;
    }
  });
};

export const customCollisionDetection: CollisionDetection = args => {
  if (args.active.data.current?.type === 'Column') {
    return closestCorners(args);
  }

  if (args.active.data.current?.type === 'Task') {
    return taskCollisionDetection(args);
  }

  return closestCenter(args);
};
