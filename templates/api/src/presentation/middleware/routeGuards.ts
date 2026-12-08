import type { MiddlewareHandler } from 'hono';

// 最小ガード例。実案件ではJWT検証に置き換える
export const authed = (route: Record<string, unknown>) => ({ ...route });
export const staffOnly = (route: Record<string, unknown>) => ({ ...route });

export const diContainerMiddleware: MiddlewareHandler = async (_c, next) => {
  await next();
};
