# ARCHITECTURE-WEB.md (template)

React Router v7 SPA。Feature内に4層を具体化する。

```text
app/features/<feature>/
├─ api/contracts/  # 交換可能な境界
├─ api/http/       # 本番adapter (factoryでclient注入)
├─ api/dto/        # 外部形式 (snake_caseはここだけ)
├─ api/mappers/    # DTO⇔model変換
├─ mock/           # contracts実装
├─ hooks/          # 1hook=1操作 (use*)
├─ model/          # React/Router非依存
├─ components/     # .tsxのみ
├─ pages/          # 表示と入力のみ
└─ test/
```

`index.ts` の再輸出（barrel）は置かない（feature 直下・`app/components/` 配下とも）。参照する側はファイルを名指しする。共有したくなったものは `app/features/shared/` へ上げ、共有 component は `app/components/ui/` の primitive のみ。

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
  - 1ファイル200行・1関数80行・分岐10を上限とする（`arch.configs.recommended`が配る）
