'use client';

import { useActionState } from 'react';
import { createTaskAction } from '@/app/tasks/actions';
import type { ProjectOption } from '@/lib/types';

export function NewTaskForm({ projects }: { projects: ProjectOption[] }) {
  const [state, formAction] = useActionState(createTaskAction, null);
  const error = state && !state.ok ? state.error : null;
  return (
    <form action={formAction}>
      <label htmlFor="projectId">Project</label>
      <select id="projectId" name="projectId" aria-describedby="project-error">
        {projects.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <p id="project-error" role="alert" className="error">{error?.fields?.projectId?.[0]}</p>
      <label htmlFor="title">Task title</label>
      <input
        id="title"
        name="title"
        aria-describedby="title-error"
        aria-invalid={Boolean(error?.fields?.title?.length)}
      />
      <p id="title-error" role="alert" className="error">{error?.fields?.title?.[0]}</p>
      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" aria-describedby="note-error" />
      <p id="note-error" role="alert" className="error">{error?.fields?.note?.[0]}</p>
      <p role="alert" className="error">{error && !error.fields ? error.message : ''}</p>
      <button>Add task</button>
    </form>
  );
}
