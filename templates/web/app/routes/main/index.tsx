import { useMemo } from 'react';
import { TodoListPage } from '~/features/todos/pages/TodoListPage';
import { createMockTodoQueryApi } from '~/features/todos/mock/mock-todo-query-api';

// 初期表示はclientLoaderに寄せるのが原則。最小例では注入点をrouteに集約
export default function Index() {
  const api = useMemo(() => createMockTodoQueryApi([{ id: 1, title: '牛乳', done: false }]), []);
  return <TodoListPage api={api} />;
}
