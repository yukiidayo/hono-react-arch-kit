import type { OpenAPIHono } from '@hono/zod-openapi';
import { createRoute } from '@hono/zod-openapi';
import {
  todoCreateSchema,
  todoIdParamSchema,
  todoItemSchema,
  todoListResponseSchema,
} from '../openapi/todos';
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

  const getRoute = createRoute({
    method: 'get',
    path: '/todos/{id}',
    request: { params: todoIdParamSchema },
    responses: {
      200: {
        description: '詳細',
        content: { 'application/json': { schema: todoItemSchema } },
      },
      404: { description: '未存在' },
    },
  });

  const createRouteDef = createRoute({
    method: 'post',
    path: '/todos',
    request: { body: { content: { 'application/json': { schema: todoCreateSchema } } } },
    responses: {
      201: {
        description: '作成',
        content: { 'application/json': { schema: todoItemSchema } },
      },
    },
  });

  app.openapi(listRoute, c => container.todoController.list(c as never));
  app.openapi(getRoute, c => container.todoController.get(c as never));
  app.openapi(createRouteDef, c => container.todoController.create(c as never));
}
