import { useEffect, useState } from 'react';
import type { TodoQueryApi } from '../api/contracts/todo-query-api.js';
import type { Todo } from '../model/todo.js';

// hooks: 1hook=1操作。contractsのみに依存
export function useTodoList(api: TodoQueryApi) {
  const [todos, setTodos] = useState<Todo[]>([]);
  useEffect(() => {
    api.list().then(setTodos);
  }, [api]);
  return { todos };
}
