import type { HorizontalGroupProps } from '.';
import withVisibility from '../../hocs/withVisibility';
import styles from './HorizontalGroup.module.scss';

export const HorizontalGroup = (props: HorizontalGroupProps) => {
  const { itemList, ...rest } = props;
  return (
    <div className={styles.wrapper} {...rest}>
      {itemList}
    </div>
  );
};

export const HorizontalGroupWithVisibility = withVisibility(HorizontalGroup);
