# web template

最小RR7。境界の見本。

- `pages/components`は`api/http,dto`直参照禁止
- `hooks`は`contracts`のみ
- `model`はReact/Router禁止
- Feature間は公開`index.ts`経由のみ
- `routes/`はloader/action/meta/ErrorBoundary+Page呼び出しのみ
