import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  route('/', 'routes/main/frame.tsx', [index('routes/main/index.tsx')]),
] satisfies RouteConfig;
