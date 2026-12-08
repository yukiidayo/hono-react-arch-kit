---
name: hono-api-arch
description: Hono APIの層ルール。presentation/application/domain/infra/DIの配置と境界
---

- `src/index.ts`はentrypointのみ。`presentation/routes/*`に分割
- controllerは`c.req.valid()`のみ。独自safeParse禁止
- エラーはcode付き+`switch(error.code)`のみ
- `I*`は`domain/interfaces`に置く
- RepositoryはDTOを受け取らない
