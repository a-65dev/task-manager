import { useState, type FC } from 'react';
import type { TagSelectorProps } from '.';
import styles from './TagSelector.module.scss';
import { LabelComposer } from '../LabelComposer';
import cn from 'classnames';
import { Tag } from '../../ui/Tag';
import { DeleteButton } from '../../ui/Buttons';
import { Dialog } from '../../ui/Dialog';

export const TagSelector: FC<TagSelectorProps> = props => {
  const [filter, setFilter] = useState('');
  const { tags, onClose, onDelete, onChoose, onAdd, ...rest } = props;

  let filteredTags = tags;
  const serchPhrase = filter.trim();
  if (serchPhrase.length > 0) {
    const regex = new RegExp(serchPhrase, 'i');
    filteredTags = tags.filter(tag => regex.test(tag.title));
  }

  return (
    <Dialog className={cn(styles.wrapper)} onClose={onClose} {...rest}>
      <LabelComposer
        placeholder="tag name"
        onSubmit={({ text, color }) => {
          onAdd(text, color);
        }}
        onChange={({ text }) => {
          if (text !== filter) setFilter(text);
        }}
      />
      <div className={styles.tagsContainer}>
        {filteredTags.map(tag => (
          <div className={styles.tagWrapper} key={tag.id}>
            <Tag
              onClick={() => onChoose(tag.id)}
              appearance={tag.color}
              text={tag.title}
              className={styles.tag}
              tabIndex={0}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onChoose(tag.id);
                }
              }}
            />
            <DeleteButton
              type="button"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation();
                onDelete(tag.id);
              }}
            />
          </div>
        ))}
      </div>
    </Dialog>
  );
};
