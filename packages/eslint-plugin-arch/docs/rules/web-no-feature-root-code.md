# web-no-feature-root-code

`app/features/<feature>/` の直下に置けるのは `index.ts`（公開境界）だけ。層のどれにも属さないコードを feature 直下に溜めさせない。

```text
// NG: app/features/todos/useTodoList.ts
// OK: app/features/todos/hooks/useTodoList.ts
```

## なぜ落とすか

`hooks/` `pages/` `components/` `model/` `api/` `mock/` `test/` のどれに入るかを決めずに済ませると、hook が `hooks/` の外に増えて `web-no-hooks-direct-http` や `web-no-direct-mock-in-page` の対象から外れる。配置を決めさせて、層のルールを効かせる。

## 直し方

- hook は `hooks/`、表示は `pages/` `components/`、型・検証は `model/`、外部境界は `api/` と `mock/`、テストは `test/`
- 複数 feature で使うものは `app/features/shared/` へ移し、`index.ts` から公開する
- feature 外へ出すものは、その feature の `index.ts` に re-export を足す
