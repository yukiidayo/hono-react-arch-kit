export type TodoItemDTO = {
  id: number;
  title: string;
  done: boolean;
};

export type TodoListResponseDTO = {
  todos: TodoItemDTO[];
};

export type TodoCreateRequestDTO = {
  title: string;
};
