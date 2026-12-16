import { prisma } from '@/lib/prisma';

const includeProject = { project: { select: { id: true, name: true } } } as const;

export function getTask(id: number) {
  return prisma.task.findUnique({ where: { id }, include: includeProject });
}

export async function listTasks(page = 1, size = 10) {
  const safePage = Number.isSafeInteger(page) && page > 0 ? page : 1;
  const safeSize = Number.isSafeInteger(size) && size > 0 ? size : 10;
  const [items, total] = await Promise.all([
    prisma.task.findMany({
      orderBy: { id: 'asc' },
      skip: (safePage - 1) * safeSize,
      take: safeSize,
      include: includeProject,
    }),
    prisma.task.count(),
  ]);

  return {
    items,
    page: safePage,
    size: safeSize,
    total,
    pages: Math.max(1, Math.ceil(total / safeSize)),
  };
}

export function createTask(data: { projectId: number; title: string; note?: string }) {
  return prisma.task.create({
    data: { ...data, note: data.note || null },
    include: includeProject,
  });
}

export function setDone(id: number, done: boolean) {
  return prisma.task.update({ where: { id }, data: { done }, include: includeProject });
}
