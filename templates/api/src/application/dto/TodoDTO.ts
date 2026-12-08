export type TodoListResponseDTO = {
  todos: { id: number; title: string; done: boolean }[];
};

export type TodoCreateRequestDTO = {
  title: string;
};
