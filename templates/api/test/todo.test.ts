import { describe, expect, it } from 'vitest';
import { app } from '../src/index.js';

describe('health', () => {
  it('okを返す', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
  });
});

describe('todos', () => {
  it('作成して一覧・詳細取得できる', async () => {
    const created = await app.request('/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '牛乳' }),
    });
    expect(created.status).toBe(201);
    const body = (await created.json()) as { id: number };

    const list = await app.request('/todos');
    expect(list.status).toBe(200);

    const detail = await app.request(`/todos/${body.id}`);
    expect(detail.status).toBe(200);
  });

  it('存在しないIDは404を返す', async () => {
    const res = await app.request('/todos/9999');
    expect(res.status).toBe(404);
  });
});
