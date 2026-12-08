import { describe, expect, it } from 'vitest';
import { toTodo } from '~/features/todos/api/mappers/todo-mappers';
import { isValidTitle } from '~/features/todos/model/todo';

describe('todo-mappers', () => {
  it('DTOをmodelへ変換する', () => {
    expect(toTodo({ id: 1, title: 'a', done: false })).toEqual({ id: 1, title: 'a', done: false });
  });
});

describe('todo model', () => {
  it('空タイトルは不正', () => {
    expect(isValidTitle('')).toBe(false);
  });
});
