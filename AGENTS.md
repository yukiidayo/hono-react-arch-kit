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

## 境界ルール (lintで落とす、skillは直さない)

- API: `domain`は他層に依存しない。`application`はinfra実装に依存しない。RepositoryはDTOを受け取らない。controllerは`c.req.valid()`のみ。
- Web: `pages/components`は`api/http,dto`直参照禁止。`hooks`は`contracts`のみ。`model`はReact/Router/snake_case禁止。Feature間は公開`index.ts`経由のみ。
- lintエラーには解決策(solution)が付く。出力のリンク先手順で直す。
