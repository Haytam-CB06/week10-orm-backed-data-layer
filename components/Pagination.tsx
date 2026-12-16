import Link from 'next/link';

export function Pagination({ page, pages }: { page: number; pages: number }) {
  return (
    <nav aria-label="Pages">
      {page > 1 ? <Link href={`/tasks?page=${page - 1}`}>Previous</Link> : <span>Previous</span>}
      <span>Page {page} of {pages}</span>
      {page < pages ? <Link href={`/tasks?page=${page + 1}`}>Next</Link> : <span>Next</span>}
    </nav>
  );
}
