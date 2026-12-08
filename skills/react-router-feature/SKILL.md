---
name: react-router-feature
description: React Router Featureの層ルール。contracts/http/dto/mappers/mock/hooks/model/components/pages
---

- `pages/components`は`api/http,dto`直参照禁止
- `hooks`は`contracts`のみ
- `model`はReact/Router/snake_case禁止
- Feature間は公開`index.ts`経由のみ
- 初期表示は`clientLoader`、routeにErrorBoundary必須
