import z from 'zod/v4';
import { ARCHIVE_COLUMN_ID } from '../../consts/archive';

export const formSchema = z.object({
  title: z.string().min(3, 'Min 3 symbols'),
  description: z.string(),
  status: z.union([z.uuid(), z.literal(ARCHIVE_COLUMN_ID)], {
    error: 'Choose or add Status',
  }),
  deadline: z
    .union([z.literal(''), z.iso.date('Wrong date')])
    .transform(val => (val === '' ? undefined : val))
    .optional(),
});

export type TaskSchema = z.infer<typeof formSchema>;
