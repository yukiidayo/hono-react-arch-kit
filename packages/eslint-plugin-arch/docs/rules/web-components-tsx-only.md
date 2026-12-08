# web-components-tsx-only

`components/` 配下の `.ts` ファイルに JSX を置かない。

```ts
// NG: components/renderTodo.ts
export const renderTodo = () => <div />;

// OK: components/TodoItem.tsx
export function TodoItem() { return <div />; }
```

## 直し方

JSX を返す関数は `.tsx` にし、純粋関数・整形ロジックは `model/` か `lib/` へ移す。
