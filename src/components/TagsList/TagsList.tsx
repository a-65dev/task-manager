import { useState, type FC } from 'react';
import type { TagsListProps } from '.';
import styles from './TagsList.module.scss';
import { HorizontalGroup } from '../../ui/HorizontalGroup';
import { AddButton } from '../../ui/Buttons';
import { Tag } from '../../ui/Tag';
import type { BgAccentColors } from '../../types/colors';
import { TagSelector } from '../TagSelector';
import { TagWithCloseButton } from '../TagWithCloseButton';

export const TagsList: FC<TagsListProps> = props => {
  const {
    tags = [],
    taskTags = [],
    isEdit = false,
    onAdd,
    onDelete,
    addTagToTask,
    removeTagFromTask,
    ...rest
  } = props;

  const [isTaskSelectorOpen, setIsTaskSelectorOpen] = useState(false);

  const addNewTag = (title: string, color: BgAccentColors) => {
    const id = crypto.randomUUID();
    onAdd(title, color, id);
    addTagToTask(id);
    setIsTaskSelectorOpen(false);
  };

  const renderTag = (tag: (typeof tags)[0]) => {
    if (isEdit) {
      return (
        <TagWithCloseButton
          appearance={tag.color}
          onDelete={() => removeTagFromTask(tag.id)}
          text={tag.title}
          key={tag.id}
        />
      );
    } else {
      return <Tag text={tag.title} appearance={tag.color} key={tag.id} />;
    }
  };

  return (
    <div className={styles.wrapper} {...rest}>
      <HorizontalGroup
        itemList={
          <>
            {taskTags.map(renderTag)}
            <div className={styles.addTagWrapper}>
              {isEdit && (
                <AddButton
                  appearance="small"
                  text="Tag"
                  type="button"
                  onClick={() => {
                    setIsTaskSelectorOpen(true);
                  }}
                />
              )}
              {isTaskSelectorOpen && (
                <TagSelector
                  tags={tags.filter(tagId => !taskTags.includes(tagId))}
                  onAdd={addNewTag}
                  onChoose={id => {
                    addTagToTask(id);
                    setIsTaskSelectorOpen(false);
                  }}
                  onDelete={onDelete}
                  onClose={() => setIsTaskSelectorOpen(false)}
                />
              )}
            </div>
          </>
        }
      />
    </div>
  );
};
