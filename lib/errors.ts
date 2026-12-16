import type { ErrorCode, Result } from './result';

const messages: Record<ErrorCode, string> = {
  INVALID: 'Please check the highlighted fields.',
  DUPLICATE: 'That value already exists.',
  NOT_FOUND: 'We could not find that item.',
  BAD_REFERENCE: 'A related item is missing.',
  SERVER_ERROR: 'Something went wrong. Please try again.',
};

export function fail(code: ErrorCode, fields?: Record<string, string[] | undefined>): Result<never> {
  return { ok: false, error: { code, message: messages[code], fields } };
}

export function toError(e: unknown): Result<never> {
  console.error(e);
  const code =
    typeof e === 'object' && e !== null && 'code' in e && typeof e.code === 'string'
      ? e.code
      : undefined;

  if (code === 'P2002') return fail('DUPLICATE');
  if (code === 'P2025') return fail('NOT_FOUND');
  if (code === 'P2003') return fail('BAD_REFERENCE');
  return fail('SERVER_ERROR');
}
