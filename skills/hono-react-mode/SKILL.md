---
name: hono-react-mode
description: Hono+React Router案件の入口。feature/bugfix/refactor/investigationを判定し下位skillへ振る
---

1. TODOを作る
2. playbook判定: feature | bugfix | refactor | investigation
3. `hono-api-arch` / `react-router-feature`を読む
4. `skills/principles/*.md`に従う
5. 終了時: `npm run check && npm test && npm run build`

lintルールを無効化・緩和しない。エラー出力の解決策に従ってコードを直す。
