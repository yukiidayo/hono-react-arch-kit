import type { Todo } from '~/features/todos/model/todo.js';

export type { Todo };

// contracts: 交換可能な境界。hooksはここだけに依存する
export type TodoQueryApi = {
  list(): Promise<Todo[]>;
};
