import { createContext, useContext } from 'react';
import type { Task } from '../types/state';

export interface TaskModalProps {
  isOpen: boolean;
  onSubmit?: (task: Partial<Task>) => void;
  onClose?: () => void;
  task?: Partial<Task>;
}

interface ModalContextType {
  modal: TaskModalProps;
  openModal: (config: Partial<TaskModalProps> | undefined) => void;
  closeModal: () => void;
}

export const TaskModalContext = createContext<ModalContextType | undefined>(
  undefined,
);

export const useTaskModal = () => {
  const context = useContext(TaskModalContext);
  if (context === undefined) {
    throw new Error('useTaskModal must be used within a TaskModalProvider');
  }
  return context;
};
