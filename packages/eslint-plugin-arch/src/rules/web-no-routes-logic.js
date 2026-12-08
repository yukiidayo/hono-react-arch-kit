/** web-no-routes-logic: routesはloader/action/meta/EB+Page呼び出しのみ */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'routesでfetch直書き・業務ロジック禁止',
      solution:
        '初期表示はclientLoader+useLoaderDataに寄せ、routeはPage呼び出しに留めよ。fetch直書きはapi-client経由のloaderへ移動。詳細: docs/rules/web-no-routes-logic.md',
    },
    messages: {
      violation: 'routesでfetch直書き禁止。clientLoader+api層に寄せよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!filename.includes('app/routes/')) return {};
    return {
      CallExpression(node) {
        if (node.callee && node.callee.type === 'Identifier' && node.callee.name === 'fetch') {
          context.report({ node, messageId: 'violation' });
        }
      },
    };
  },
};
