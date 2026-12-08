import type { OpenAPIHono } from '@hono/zod-openapi';
import { createRoute } from '@hono/zod-openapi';
import { todoCreateSchema, todoListResponseSchema } from '../openapi/todos';
import type { DIContainer } from '../../di/container';

export function registerTodoRoutes(app: OpenAPIHono, container: DIContainer) {
  const listRoute = createRoute({
    method: 'get',
    path: '/todos',
    responses: {
      200: {
        description: '一覧',
        content: { 'application/json': { schema: todoListResponseSchema } },
      },
    },
  });

  const createRouteDef = createRoute({
    method: 'post',
    path: '/todos',
    request: { body: { content: { 'application/json': { schema: todoCreateSchema } } } },
    responses: { 201: { description: '作成' } },
  });

  app.openapi(listRoute, c => container.todoController.list(c as never));
  app.openapi(createRouteDef, c => container.todoController.create(c as never));
}
