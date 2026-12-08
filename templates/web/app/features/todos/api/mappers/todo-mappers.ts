import type { TodoDto } from '~/features/todos/api/dto/todo-dto.js';
import type { Todo } from '~/features/todos/model/todo.js';

// mappers: DTO⇔model変換をここに閉じ込める
export function toTodo(dto: TodoDto): Todo {
  return { id: dto.id, title: dto.title, done: dto.done };
}
