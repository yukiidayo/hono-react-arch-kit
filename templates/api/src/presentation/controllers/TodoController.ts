import type { Context } from 'hono';
import { TodoNotFoundError } from '../../domain/entities/Todo';
import type { TodoService } from '../../application/services/TodoService';
import { errorResponse } from '../errors/errorResponse';
import { CommonErrors } from '../errors/commonErrors';

export function createTodoController(service: TodoService) {
  return {
    async list(c: Context) {
      const todos = await service.list();
      return c.json({ todos }, 200);
    },
    async create(c: Context) {
      // バリデーション済み body は c.req.valid('json') で受ける (route定義側)
      const body = c.req.valid('json' as never) as { title: string };
      const created = await service.create(body.title);
      return c.json(created, 201);
    },
    async get(c: Context) {
      const params = c.req.valid('param' as never) as { id: string };
      const id = Number(params.id);
      try {
        const found = await service.get(id);
        return c.json(found, 200);
      } catch (e) {
        if (e instanceof TodoNotFoundError) {
          return errorResponse(c, CommonErrors.NOT_FOUND);
        }
        throw e;
      }
    },
  };
}
