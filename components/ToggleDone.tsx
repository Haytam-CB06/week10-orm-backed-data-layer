'use client';

import { useActionState } from 'react';
import { toggleDoneAction } from '@/app/tasks/actions';

export function ToggleDone({ id, done }: { id: number; done: boolean }) {
  const [state, action] = useActionState(toggleDoneAction, null);
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="done" value={String(!done)} />
      <button>{done ? 'Mark as not done' : 'Mark as done'}</button>
      <p role="status" className="error">{state && !state.ok ? state.error.message : ''}</p>
    </form>
  );
}
