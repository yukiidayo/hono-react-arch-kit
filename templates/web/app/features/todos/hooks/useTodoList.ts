import { useEffect, useState } from 'react';
import type { TodoQueryApi } from '../api/contracts/todo-query-api.js';
import type { Todo } from '../model/todo.js';

// hooks: 1hook=1操作。contractsのみに依存
export function useTodoList(api: TodoQueryApi) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<Error | null>(null);
  useEffect(() => {
    let cancelled = false;
    api
      .list()
      .then(items => {
        if (!cancelled) {
          setTodos(items);
          setError(null);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [api]);
  return { todos, error };
}
