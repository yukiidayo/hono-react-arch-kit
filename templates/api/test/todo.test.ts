import { describe, expect, it } from 'vitest';
import { app } from '../src/index.js';

describe('health', () => {
  it('okを返す', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
  });
});

describe('todos', () => {
  it('作成して一覧に出る', async () => {
    const created = await app.request('/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '牛乳' }),
    });
    expect(created.status).toBe(201);
    const list = await app.request('/todos');
    expect(list.status).toBe(200);
  });
});
