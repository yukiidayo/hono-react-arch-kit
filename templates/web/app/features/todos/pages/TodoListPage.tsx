import type { TodoQueryApi } from '../api/contracts/todo-query-api.js';
import { useTodoList } from '../hooks/useTodoList.js';
import { Button } from '~/components/ui/Button';
import { TodoList } from '../components/TodoList.js';

// Pageはapiを受け取るだけ。mock/httpの生成はrouteに集約する
export function TodoListPage({ api }: { api: TodoQueryApi }) {
  const { todos } = useTodoList(api);
  return (
    <section>
      <h1>Todos</h1>
      <TodoList todos={todos} />
      <Button type="button">更新</Button>
    </section>
  );
}
