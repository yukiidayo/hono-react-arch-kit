import type { Context } from 'hono';

export type ApiErrorDefinition = {
  code: string;
  message: string;
  status: number;
};

export function errorResponse(c: Context, def: ApiErrorDefinition, details?: unknown) {
  return c.json({ error: { code: def.code, message: def.message, details } }, def.status as 400);
}
