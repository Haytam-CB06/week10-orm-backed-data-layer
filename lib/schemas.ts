import { z } from 'zod';

export const newTaskSchema = z.object({
  projectId: z.coerce.number().int().positive(),
  title: z.string().trim().min(1, 'Title is required').max(80, 'Title is too long'),
  note: z.string().trim().max(200, 'Note is too long').optional(),
});
