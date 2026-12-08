# ARCHITECTURE-WEB.md (template)

React Router v7 SPA。Feature内に4層を具体化する。

```text
app/features/<feature>/
├─ api/contracts/  # 交換可能な境界
├─ api/http/       # 本番adapter (factoryでclient注入)
├─ api/dto/        # 外部形式 (snake_caseはここだけ)
├─ api/mappers/    # DTO⇔model変換
├─ mock/           # contracts実装
├─ hooks/          # 1hook=1操作
├─ model/          # React/Router非依存
├─ components/     # .tsxのみ
├─ pages/          # 表示と入力のみ
└─ test/
```

## 依存方向

```text
pages/components → hooks → api/contracts
http/mock → contracts、dto/mappers → model
```

## ルール

- `pages/components`は`api/http,dto`直参照禁止
- `hooks`は`contracts`のみ参照
- `model`はReact/Router/snake_case禁止
- Feature間は公開`index.ts`経由のみ
- `PageLayout`は`routes/`のみ。`pages`は純粋section
- 初期表示は`clientLoader`、更新のみhooks
- route雛形に`ErrorBoundary`必須
- 上限目安: `hooks>200行/pages>200行`で分割
- mock生成は`routes/`か`test/`に集約。`pages/hooks`直生成禁止

## 置かないリスト (lintで落とす)

| 場所                                             | 代わりに                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------- |
| `app/hooks/` 禁止 (`web-no-app-hooks`)           | `features/<f>/hooks`か`ui`/`lib`へ。`useManagementMutation`級のドメイン物は持ち込むな |
| `app/types/` 禁止 (`web-no-app-types`)           | `model/`同居が原則。2 feature以上で使う物だけ理由付き昇格                             |
| `app/utils/` 禁止 (`web-no-app-utils`)           | `lib/`か`config/`へ二分                                                               |
| `app/lib/`は4件のみ (`web-no-lib-bloat`)         | `api-client,api-client-error,client-error,cn`のみ。残りは案件側で足す                 |
| `app/config/`は`env`のみ (`web-no-config-bloat`) | `app/permissions/routes`は案件固有で持ち込むな                                        |
