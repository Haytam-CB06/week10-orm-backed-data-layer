import Link from 'next/link';
import { redirect } from 'next/navigation';
import { listProjects } from '@/lib/repositories/projects';
import { listTasks } from '@/lib/repositories/tasks';
import { NewTaskForm } from '@/components/NewTaskForm';
import { Pagination } from '@/components/Pagination';

export const dynamic = 'force-dynamic';
const PAGE_SIZE = 5;

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const requestedPage = Number(pageParam);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const [{ items, pages, total }, projects] = await Promise.all([
    listTasks(page, PAGE_SIZE),
    listProjects(),
  ]);
  if (page > pages) redirect(`/tasks?page=${pages}`);

  return (
    <>
      <NewTaskForm projects={projects} />
      <ul>
        {items.map((t) => (
          <li key={t.id} className="card">
            <Link href={`/tasks/${t.id}`}>{t.title}</Link> <small>{t.project.name}</small>
            {t.done ? ' (done)' : ''}
          </li>
        ))}
      </ul>
      <p>{total} tasks</p>
      <Pagination page={page} pages={pages} />
    </>
  );
}
