# web-no-feature-root-code

`app/features/<feature>/` の直下に置けるのは `index.ts` だけ。どの層に入るかを決めずにコードを置かない。

```text
// NG: app/features/todos/useTodoList.ts
// OK: app/features/todos/hooks/useTodoList.ts
```

## 直し方

hook は `hooks/`、表示は `pages/` `components/`、型は `model/`、外部境界は `api/` `mock/` へ分ける。複数 feature で使うものは `app/features/shared/` へ移し、feature 外へ出すものは `index.ts` で re-export する。
