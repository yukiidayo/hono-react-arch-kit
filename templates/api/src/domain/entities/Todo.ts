// Domain: 純粋。FW非依存
export type TodoId = number;

export type Todo = {
  id: TodoId;
  title: string;
  done: boolean;
};

export class TodoNotFoundError extends Error {
  readonly code = 'TODO_NOT_FOUND' as const;
  constructor(id: TodoId) {
    super(`Todo not found: ${id}`);
  }
}
