import type { TodoDto } from '../dto/todo-dto.js';
import type { Todo } from '../../model/todo.js';

// mappers: DTO⇔model変換をここに閉じ込める
export function toTodo(dto: TodoDto): Todo {
  return { id: dto.id, title: dto.title, done: dto.done };
}
