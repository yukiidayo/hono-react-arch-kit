// contracts: 交換可能な境界。hooksはここだけに依存する
export type Todo = { id: number; title: string; done: boolean };

export type TodoQueryApi = {
  list(): Promise<Todo[]>;
};
