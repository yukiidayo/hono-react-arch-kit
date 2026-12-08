# api template

最小Hono。God-routerにしない見本。

- `src/index.ts`はentrypointのみ
- ルートは`presentation/routes/*`の`registerXxxRoutes`に分割
- controllerは`c.req.valid()`のみ。独自safeParse禁止
- エラーはcode付き+`switch(error.code)`のみ。文字列マッチ禁止
- `I*`は`domain/interfaces`に置く
