import styles from './TaskModal.module.scss';
import { useTaskManagerDispatch } from '../../context/taskManagerContext';
import { clearDraftstate } from '../../types/actions';
import { CloseButton } from '../../ui/Buttons/CloseButton';
import { useTaskModal } from '../../context/taskModalContext';
import { TaskForm } from './TaskForm';
import { createPortal } from 'react-dom';
import { FocusTrap } from 'focus-trap-react';

export default function TaskModal() {
  const dispatch = useTaskManagerDispatch();
  const {
    modal: { isOpen, task },
    closeModal,
  } = useTaskModal();

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      dispatch(clearDraftstate());
      closeModal();
    }
  };

  if (!isOpen) return undefined;

  return createPortal(
    <FocusTrap>
      <div className={styles.overlay} onClick={handleOverlayClick}>
        <div className={styles.modal}>
          <TaskForm onClose={closeModal} task={task} />
          <CloseButton
            onClick={closeModal}
            className={styles.closeButton}
            type="submit"
          ></CloseButton>
        </div>
      </div>
    </FocusTrap>,
    document.body,
  );
}

export const Component = TaskModal;
