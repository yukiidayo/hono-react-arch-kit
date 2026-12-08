import { createInMemoryTodoRepository } from '../infrastructure/repositories/InMemoryTodoRepository';
import { createTodoService } from '../application/services/TodoService';
import { createTodoController } from '../presentation/controllers/TodoController';

export function createRepositories() {
  return { todoRepository: createInMemoryTodoRepository() };
}

export function createServices(repos: ReturnType<typeof createRepositories>) {
  return { todoService: createTodoService(repos.todoRepository) };
}

export function createControllers(services: ReturnType<typeof createServices>) {
  return { todoController: createTodoController(services.todoService) };
}

export function createDIContainer() {
  const repos = createRepositories();
  const services = createServices(repos);
  const controllers = createControllers(services);
  return { ...repos, ...services, ...controllers };
}

export type DIContainer = ReturnType<typeof createDIContainer>;
