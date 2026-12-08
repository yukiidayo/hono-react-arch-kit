import { z } from '@hono/zod-openapi';
import type {
  TodoCreateRequestDTO,
  TodoItemDTO,
  TodoListResponseDTO,
} from '../../application/dto/TodoDTO';

export const todoItemSchema = z.object({
  id: z.number(),
  title: z.string(),
  done: z.boolean(),
}) satisfies z.ZodType<TodoItemDTO>;

export const todoCreateSchema = z.object({
  title: z.string().min(1).max(100),
}) satisfies z.ZodType<TodoCreateRequestDTO>;

export const todoIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/),
});

export const todoListResponseSchema = z.object({
  todos: z.array(todoItemSchema),
}) satisfies z.ZodType<TodoListResponseDTO>;
