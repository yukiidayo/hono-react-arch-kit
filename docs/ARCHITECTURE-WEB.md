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
