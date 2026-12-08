# web-no-lib-bloat

`app/lib/` に置けるのは許可された名前の技術共通処理だけ。template は `api-client` / `api-client-error` / `client-error` / `cn`。テストファイル（`*.test.ts`）は同じ名前に同居してよい。

```text
// OK: app/lib/api-client.ts, app/lib/api-client.test.ts
// NG: app/lib/extra-helper.ts
```

## 案件固有の追加

許可名は rule の option で差し替えられる。template の4件に足したいときは eslint の設定側で `allow` を渡す（ファイルを増やすだけで通る、にはしない）。

```js
rules: { 'arch/web-no-lib-bloat': ['error', { allow: ['api-client', 'api-client-error', 'client-error', 'cn', 'feature-flags'] }] }
```

## 直し方

- 整形・日付・文字列処理は各 feature の `model/` か、`app/features/shared/` へ
- 環境値は `app/config/env.ts` へ
- それでも全 feature 共通の技術処理なら、意図を `allow` に足してレビューに出す
