import type { Todo, TodoId } from '../../domain/entities/Todo';
import type { ITodoRepository } from '../../domain/interfaces/ITodoRepository';

// In-memory実装。Drizzle/D1差し替え時はこのfactoryだけ変える
export function createInMemoryTodoRepository() {
  const store = new Map<TodoId, Todo>();
  let seq = 1;
  const repo: ITodoRepository = {
    async list() {
      return [...store.values()];
    },
    async get(id) {
      return store.get(id) ?? null;
    },
    async create(title) {
      const todo: Todo = { id: seq++, title, done: false };
      store.set(todo.id, todo);
      return todo;
    },
  };
  return repo;
}
