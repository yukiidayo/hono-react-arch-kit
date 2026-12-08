# ARCHITECTURE-WEB.md (template)

React Router v7 SPA。Feature内に4層を具体化する。

```text
app/features/<feature>/
├─ index.ts        # 公開境界 (feature直下に置けるのはこれだけ)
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

feature 直下は `index.ts` のみ。層のどれに入るかを決めずにコードを置くと、`hooks/` を対象にするルールが効かなくなる。

共有 component は `app/components/ui/` の primitive だけ。`app/components/` 直下や `ui/` 以外のサブディレクトリに共有 component を置かない（feature 固有なら feature の `components/` へ戻す）。

## 依存方向

```text
pages/components → hooks → api/contracts
http/mock → contracts、dto/mappers → model
```

## 境界はlintが正本

- ルール本文は転記しない。`packages/eslint-plugin-arch/src/index.js`と`packages/eslint-plugin-arch/docs/rules/*.md`を見よ。
- 判断が要る目安のみ残す:
  - `PageLayout`は`routes/`のみ
  - 初期表示は`clientLoader`、更新のみhooks
  - 上限目安: `hooks>200行/pages>200行`で分割
