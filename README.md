# hono-react-arch-kit

Hono + React Router のテンプレートキット。境界ルールは `eslint-plugin-arch` で機械的に検証する。

## 使う

```bash
npx degit yukiidayo/hono-react-arch-kit my-app
node scripts/create.mjs --kind api --name my-api
node scripts/create.mjs --kind web --name my-web
```

ルール・検証手順は [AGENTS.md](./AGENTS.md)、設計は [docs/](./docs/) を参照。

## 構成

```text
templates/api/               # Hono + zod-openapi 最小テンプレート
templates/web/               # RR7 最小 Feature テンプレート
packages/eslint-plugin-arch/ # 境界検証 ESLint プラグイン (1ルール1ファイル)
skills/                      # AI 向け入口 skill + principles
scripts/create.mjs           # テンプレート複製スクリプト
```
