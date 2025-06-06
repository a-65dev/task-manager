import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import type { SubtaskWithCallbacks } from '../../types/types';

export interface SubtaskListProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  subTasks: SubtaskWithCallbacks[];
}
