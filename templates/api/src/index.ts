import { OpenAPIHono } from '@hono/zod-openapi';
import { createDIContainer } from './di/container';
import { registerTodoRoutes } from './presentation/routes/todos';

const app = new OpenAPIHono();
const container = createDIContainer();

app.get('/health', c => c.json({ status: 'ok' }, 200));
registerTodoRoutes(app, container);

app.doc('/openapi.json', { openapi: '3.0.3', info: { title: 'Template API', version: '0.1.0' } });

export { app };
export default { fetch: app.fetch };
