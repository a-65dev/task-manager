import { type ReactNode, useState } from 'react';
import { TaskModalContext, type TaskModalProps } from './taskModalContext';

export const TaskModalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [modal, setModal] = useState<TaskModalProps>({ isOpen: false });

  const openModal = (config: Partial<TaskModalProps> | undefined) => {
    setModal(() => ({ ...config, isOpen: true }));
  };
  const closeModal = () => setModal(() => ({ isOpen: false }));

  return (
    <TaskModalContext.Provider value={{ modal, openModal, closeModal }}>
      {children}
    </TaskModalContext.Provider>
  );
};
