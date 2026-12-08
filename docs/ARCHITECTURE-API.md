# ARCHITECTURE-API.md (template)

`templates/api`はPresentation / Application / Domain / Infrastructureの4層。

```text
Presentation → Application / Domain
Application → Domain
Infrastructure → Application / Domain
DI → Application / Infrastructure
```

## 配置

| Path                            | 内容                                                        |
| ------------------------------- | ----------------------------------------------------------- |
| `src/index.ts`                  | entrypointのみ。ルート登録は`presentation/routes/*`へ委譲   |
| `src/presentation/routes/`      | `registerXxxRoutes(apiV1)`分割。God-router禁止              |
| `src/presentation/controllers/` | HTTP入出力・検証結果の変換のみ。`c.req.valid()`を使う       |
| `src/presentation/openapi/`     | zod-openapi定義。`satisfies z.ZodType<DTO>`でDTO乖離を検出  |
| `src/presentation/errors/`      | `errorResponse` + `commonErrors`に集約                      |
| `src/presentation/middleware/`  | `diContainer` + `routeGuards(authed/staffOnly)`             |
| `src/application/services/`     | ユースケース。契約経由で永続化を使う                        |
| `src/application/dto/`          | HTTP契約。Repositoryに渡さない                              |
| `src/domain/entities/`          | 純粋な型・業務ルール                                        |
| `src/domain/interfaces/`        | Repository等の契約。`I*`はここに置く                        |
| `src/infrastructure/`           | 契約の実装。DTOを受け取らない                               |
| `src/di/`                       | `repositories.ts/services.ts/controllers.ts`に分割。slice化 |

## 境界はlintが正本

- ルール本文は転記しない。`packages/eslint-plugin-arch/src/index.js`と`packages/eslint-plugin-arch/docs/rules/*.md`を見よ。
