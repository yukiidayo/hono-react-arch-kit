# AGENTS.md — hono-react-arch-kit

## 基本ルール

- シークレット、資格情報、個人情報、実環境の値をコミットしない。
- コメント・メッセージ・説明は日本語で簡潔に書く。

## ブランチ

- `main`へ直接pushしない。作業ブランチからPR。
- ブランチ名: `<type>/issue-<番号>-<内容>` 例: `feature/issue-12-todo-crud`

## 検証 (必須)

作業終了時に以下が通ること。warnも落とす。

```bash
npm run check   # format:check + lint(--max-warnings=0) + typecheck
npm test
npm run build
```

## 境界ルール (正本はlint)

- 境界違反はlintで落とす（skillにルールを転記しない・lintを緩和しない）。
- ルール一覧は `packages/eslint-plugin-arch/src/index.js`、詳細は `packages/eslint-plugin-arch/docs/rules/*.md` を参照。ここに転記しない。
- lintエラー時はエラー出力の解決策および `docs/rules/*.md` に従ってコードを直す。
