'use server';

import { revalidatePath } from 'next/cache';
import { newTaskSchema } from '@/lib/schemas';
import { createTask, setDone } from '@/lib/repositories/tasks';
import { fail, toError } from '@/lib/errors';
import type { Result } from '@/lib/result';

export type FormState = Result<{ id: number }> | null;

export async function createTaskAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = newTaskSchema.safeParse({
    projectId: formData.get('projectId'),
    title: formData.get('title'),
    note: formData.get('note') || undefined,
  });
  if (!parsed.success) return fail('INVALID', parsed.error.flatten().fieldErrors);

  try {
    const task = await createTask(parsed.data);
    revalidatePath('/tasks');
    return { ok: true, data: { id: task.id } };
  } catch (error) {
    return toError(error);
  }
}

export async function toggleDoneAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const rawId = formData.get('id');
  const rawDone = formData.get('done');
  const id = typeof rawId === 'string' ? Number(rawId) : Number.NaN;
  if (!Number.isSafeInteger(id) || id < 1) return fail('NOT_FOUND');
  if (rawDone !== 'true' && rawDone !== 'false') return fail('INVALID');

  try {
    await setDone(id, rawDone === 'true');
    revalidatePath('/tasks');
    revalidatePath(`/tasks/${id}`);
    return { ok: true, data: { id } };
  } catch (error) {
    return toError(error);
  }
}
