import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTask } from '@/lib/repositories/tasks';
import { ToggleDone } from '@/components/ToggleDone';

export const dynamic = 'force-dynamic';

export default async function TaskPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  const task = Number.isSafeInteger(id) && id > 0 ? await getTask(id) : undefined;
  if (!task) notFound();
  return (
    <section>
      <h2>{task.title}</h2>
      <p>Project: {task.project.name}</p>
      {task.note && <p>{task.note}</p>}
      <p>{task.done ? 'Done' : 'Not done yet'}</p>
      <ToggleDone id={task.id} done={task.done} />
      <Link href="/tasks">Back to tasks</Link>
    </section>
  );
}
