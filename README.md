# hono-react-arch-kit

Hono + React Router のコピーして作れる理想形テンプレート。

rectime-api / recwatch の作り込みから良い所だけ抽出、悪い所は最初から直した構成。
lintで落とす / skillは直さない / エラーには解決策を付ける。

## 使う

```bash
npx degit yukiidayo/hono-react-arch-kit my-app
node scripts/create.mjs --kind api --name my-api
node scripts/create.mjs --kind web --name my-web
```

詳細は `docs/` と `templates/*/README.md` を参照。

## 構成

```text
templates/api/  # Hono + zod-openapi 最小 (di/openapi/dto/1 entity)
templates/web/  # RR7 最小 1feature (contracts/http/dto/mappers/mock/hooks/model/components/pages/test)
packages/eslint-plugin-arch/  # 1ルール1ファイル。CIで落とす本体
skills/  # hono-react-mode + hono-api-arch + react-router-feature + principles
scripts/create.mjs
```

## 検証

```bash
npm run check   # format:check + lint(--max-warnings=0) + typecheck
npm test
npm run build
```
