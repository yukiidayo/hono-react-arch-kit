import type { Context } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';

export type ApiErrorDefinition = {
  code: string;
  message: string;
  status: ContentfulStatusCode;
};

export function errorResponse(c: Context, def: ApiErrorDefinition, details?: unknown) {
  return c.json({ error: { code: def.code, message: def.message, details } }, def.status);
}
