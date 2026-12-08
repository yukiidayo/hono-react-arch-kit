import { useMemo } from 'react';
import { TodoList } from '../components/TodoList.js';
import { useTodoList } from '../hooks/useTodoList.js';
import { createMockTodoQueryApi } from '../mock/mock-todo-query-api.js';

export function TodoListPage() {
  const api = useMemo(() => createMockTodoQueryApi([{ id: 1, title: '牛乳', done: false }]), []);
  const { todos } = useTodoList(api);
  return (
    <section>
      <h1>Todos</h1>
      <TodoList todos={todos} />
    </section>
  );
}
