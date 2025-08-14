import { type FC } from 'react';
import type { TagsViewProps } from '.';
import { HorizontalGroup } from '../HorizontalGroup';
import { Tag } from '../Tag';

export const TagsView: FC<TagsViewProps> = ({ tags }) => {
  return (
    tags.length > 0 && (
      <HorizontalGroup
        itemList={tags.map(tag => (
          <Tag text={tag.title} appearance={tag.color} key={tag.id} />
        ))}
      />
    )
  );
};
