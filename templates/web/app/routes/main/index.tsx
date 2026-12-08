import { TodoListPage } from '~/features/todos';

// 初期表示はclientLoaderに寄せるのが原則。最小例ではPage呼び出しのみ
export default function Index() {
  return <TodoListPage />;
}
