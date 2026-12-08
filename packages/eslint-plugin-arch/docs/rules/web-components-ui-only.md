# web-components-ui-only

`app/components/` に置けるのは `ui/` 配下と `index.ts` だけ。

```text
// NG: app/components/Button.tsx
// NG: app/components/layouts/MainLayout.tsx
// OK: app/components/ui/Button.tsx
// OK: app/components/index.ts
```

## なぜ落とすか

`app/components/` が「共有の寄せ集め」になると、`web-no-ui-depends-feature` が守る `ui/` の外側で feature 依存の component が増え、依存方向の検査が届かなくなる。共有 component は primitive (`ui/`) か feature 内のどちらかに必ず寄せる。

## 直し方

- domain を知らない primitive は `app/components/ui/` へ
- 特定 feature の型・hook を使う component は、その feature の `components/` へ戻す
- レイアウトのように複数 feature を束ねるものは `app/routes/` に置く
