import type { ITodoRepository } from '../../domain/interfaces/ITodoRepository';
import type { Todo, TodoId } from '../../domain/entities/Todo';
import { TodoNotFoundError } from '../../domain/entities/Todo';

export function createTodoService(repo: ITodoRepository) {
  return {
    async list(): Promise<Todo[]> {
      return repo.list();
    },
    async get(id: TodoId): Promise<Todo> {
      const found = await repo.get(id);
      if (!found) throw new TodoNotFoundError(id);
      return found;
    },
    async create(title: string): Promise<Todo> {
      return repo.create(title);
    },
  };
}

export type TodoService = ReturnType<typeof createTodoService>;
