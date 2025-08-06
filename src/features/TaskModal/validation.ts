import z from 'zod/v4';

export const formSchema = z.object({
  title: z.string().min(3, 'Min 3 symbols'),
  description: z.string(),
  status: z.uuid('Choose or add Status'),
  deadline: z
    .union([z.literal(''), z.iso.date('Wrong date')])
    .transform(val => (val === '' ? undefined : val))
    .optional(),
});

export type TaskSchema = z.infer<typeof formSchema>;
