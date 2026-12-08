import { z } from '@hono/zod-openapi';
import type { TodoCreateRequestDTO, TodoListResponseDTO } from '../../application/dto/TodoDTO';

export const todoCreateSchema = z.object({
  title: z.string().min(1).max(100),
}) satisfies z.ZodType<TodoCreateRequestDTO>;

export const todoListResponseSchema = z.object({
  todos: z.array(z.object({ id: z.number(), title: z.string(), done: z.boolean() })),
}) satisfies z.ZodType<TodoListResponseDTO>;
