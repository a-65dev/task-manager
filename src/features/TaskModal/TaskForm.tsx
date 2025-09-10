import styles from './TaskForm.module.scss';
import type { Column, Id, Task } from '../../types/state';
import { DateInput } from '../../ui/DateInput';
import { StatusSelector } from '../../ui/StatusSelector';
import {
  useTaskManagerDispatch,
  useTaskManagerState,
} from '../../context/taskManagerContext';
import { SubtaskList } from '../../components/SubtaskList';
import {
  addSubtask,
  addTag,
  addTagToDraft,
  addTask,
  changeTaskColumn,
  deleteSubtask,
  deleteTag,
  DeleteTagFromDraft,
  updateSubtask,
  updateTask,
} from '../../types/actions';
import { TagsList } from '../../components/TagsList';
import { CloseButton } from '../../ui/Buttons/CloseButton';
import { ConfirmButton } from '../../ui/Buttons';
import cn from 'classnames';
import { useForm, Controller } from 'react-hook-form';
import { ErrorMessage } from '../../ui/ErrorMessage';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef } from 'react';
import { formSchema, type TaskSchema } from './validation';
import { ARCHIVE_COLUMN_ID } from '../../consts/archive';

export interface TaskFormProps {
  onClose: () => void;
  task?: Partial<Task>;
}

const getColumnsWithoutArchive = (
  columns: { [id: string]: Column },
  archiveId: Id,
) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { [archiveId]: _, ...rest } = columns;
  return rest;
};

export const TaskForm = ({ onClose, task: inititalTask }: TaskFormProps) => {
  const {
    columns: columnsWithArchive,
    subtasks,
    draftState,
    tags,
    tasks,
  } = useTaskManagerState();
  const dispatch = useTaskManagerDispatch();
  const task = inititalTask?.id ? tasks[inititalTask.id] : inititalTask;
  const columns = task?.id
    ? columnsWithArchive
    : getColumnsWithoutArchive(columnsWithArchive, ARCHIVE_COLUMN_ID);
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
    resetField,
    reset,
    control,
  } = useForm<TaskSchema>({
    resolver: zodResolver(formSchema),
    mode: task?.id ? 'onChange' : 'onSubmit',
    defaultValues: {
      title: task?.title ?? '',
      description: task?.description ?? '',
      deadline: task?.deadline?.toISOString().split('T')[0] ?? '',
      status: task?.columnId
        ? task.columnId
        : Object.values(columns)[0]?.id ?? '',
    },
  });

  const formValues = watch();
  const prevRef = useRef(formValues);

  const closeModal = () => {
    reset();
    onClose();
  };

  useEffect(() => {
    if (!task?.id) return;
    const fieldsChanged =
      prevRef.current.title !== formValues.title ||
      prevRef.current.description !== formValues.description ||
      prevRef.current.status !== formValues.status ||
      prevRef.current.deadline !== formValues.deadline;

    if (fieldsChanged) {
      const parsed = formSchema.safeParse(formValues);
      if (parsed.success) {
        if (prevRef.current.status !== formValues.status) {
          dispatch(changeTaskColumn(task.id, formValues.status));
        } else {
          submitData(formValues);
        }
      }
      prevRef.current = formValues;
    }
  }, [formValues]);

  const addTagToTask = (id: Id) => {
    if (task?.id) {
      dispatch(updateTask({ id: task.id, tags: [...(task.tags ?? []), id] }));
    } else {
      dispatch(addTagToDraft(id));
    }
  };

  const removeTagFromTask = (id: Id) => {
    if (task?.id) {
      dispatch(
        updateTask({
          id: task.id,
          tags: task?.tags?.filter(tagId => tagId !== id),
        }),
      );
    } else {
      dispatch(DeleteTagFromDraft(id));
    }
  };

  function submitData(data: TaskSchema) {
    const submitTask = {
      id: task?.id,
      description: data.description,
      columnId: data.status,
      title: data.title,
      deadline: data.deadline ? new Date(data.deadline) : undefined,
    };
    if (submitTask?.id) {
      dispatch(updateTask(submitTask as Task));
    } else {
      dispatch(addTask(submitTask.columnId as Id, submitTask));
    }
  }

  function onSubmit(data: TaskSchema) {
    submitData(data);
    closeModal();
  }

  const taskTags = task?.tags ? task?.tags : draftState.draftTags;

  return (
    <form className={styles.taskForm} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.line}>
        <label className={cn(styles.label)}>
          Title
          <input
            className={cn(styles.input, styles.title)}
            type="text"
            {...register('title')}
            placeholder="Card title"
            // autoFocus
          />
        </label>
      </div>
      {errors.title && (
        <ErrorMessage
          messageText={errors.title.message}
          className={styles.error}
        />
      )}

      <div className={styles.line}>
        <label className={cn(styles.label)}>
          Description
          <textarea
            className={cn(styles.description, styles.input)}
            {...register('description')}
            placeholder="Description"
            rows={3}
          />
        </label>
      </div>
      {errors.description && (
        <ErrorMessage
          messageText={errors.description.message}
          className={styles.error}
        />
      )}

      <div className={styles.subtaskList}>
        Task List
        <SubtaskList
          editMode
          onAdd={(title: string, isDone: boolean) =>
            dispatch(addSubtask(title, isDone, task?.id))
          }
          onDelete={(id: Id) => dispatch(deleteSubtask(id))}
          onUpdate={(id: Id, title: string, isDone: boolean) =>
            dispatch(updateSubtask(id, title, isDone))
          }
          subtasks={
            task?.subtasks
              ? task.subtasks.map(id => subtasks[id])
              : Object.values(draftState.draftSubtasks)
          }
        ></SubtaskList>
      </div>

      <div className={cn(styles.line, styles.spaceBetween)}>
        <TagsList
          tags={Object.values(tags)}
          taskTags={taskTags.map(id => tags[id])}
          isEdit
          onAdd={(title, color, id) => dispatch(addTag(title, color, id))}
          onDelete={id => dispatch(deleteTag(id))}
          addTagToTask={addTagToTask}
          removeTagFromTask={removeTagFromTask}
          className={styles.tagsList}
        />

        <div className={styles.status}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => {
              return (
                <>
                  <StatusSelector
                    options={Object.values(columns)}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                    withAddButton
                  ></StatusSelector>
                  {errors.status && (
                    <ErrorMessage
                      messageText={errors.status.message}
                      className={styles.error}
                    />
                  )}
                </>
              );
            }}
          ></Controller>
        </div>
      </div>

      <div className={styles.line}>
        <div className={styles.deadline}>
          <label htmlFor="deadline">Deadlline</label>
          <DateInput id="deadline" {...register('deadline')}></DateInput>
          <CloseButton
            type="button"
            onClick={() => resetField('deadline', { defaultValue: '' })}
          />
        </div>
      </div>
      {errors.deadline && (
        <ErrorMessage
          messageText={errors.deadline.message}
          className={styles.error}
        />
      )}

      <div className={styles.actions}>
        <ConfirmButton type="submit" />
      </div>
    </form>
  );
};
