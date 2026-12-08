import type { Todo, TodoQueryApi } from '../api/contracts/todo-query-api.js';

// mock: contracts実装。開発・テスト用
export function createMockTodoQueryApi(seed: Todo[] = []): TodoQueryApi {
  return {
    async list() {
      return seed;
    },
  };
}
