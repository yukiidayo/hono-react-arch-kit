import type { TodoQueryApi } from '../contracts/todo-query-api.js';
import type { TodoDto } from '../dto/todo-dto.js';
import { toTodo } from '../mappers/todo-mappers.js';

// http: 本番adapter。factoryでfetch注入しテスト可能に
export function createHttpTodoQueryApi(get: <T>(path: string) => Promise<T>): TodoQueryApi {
  return {
    async list() {
      const dtos = await get<TodoDto[]>('/todos');
      return dtos.map(toTodo);
    },
  };
}
