import type { Todo, TodoId } from '../entities/Todo';

export type ITodoRepository = {
  list(): Promise<Todo[]>;
  get(id: TodoId): Promise<Todo | null>;
  create(title: string): Promise<Todo>;
};
