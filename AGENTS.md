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

- 境界違反はlintが落とす。skillは直さない。
- ルール一覧と解決策は `packages/eslint-plugin-arch/src/index.js` と `packages/eslint-plugin-arch/docs/rules/*.md` を見よ。ここに転記しない。
- lintエラー出力のsolution手順で直す。
