# api-no-application-depends-infra-impl

## なぜ落とすか

境界を機械的に守るため。

## 悪い例

`	s
// NG: ルール違反例はmeta.docs.solution参照
`

## 良い例

`	s
// OK: docs/ARCHITECTURE-*.mdの配置に従う
`

## 直し方

src/index.jsのmeta.docs.solution手順で直す。
