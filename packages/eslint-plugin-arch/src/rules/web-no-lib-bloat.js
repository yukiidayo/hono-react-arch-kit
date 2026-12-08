/** web-no-lib-bloat: libは4件のみ許可 */
const ALLOWED = new Set(['api-client', 'api-client-error', 'client-error', 'cn']);

export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'libは4件のみ許可',
      solution:
        'templateのlib/はapi-client,api-client-error,client-error,cnのみ。theme/resize-image/page-title等は案件側で足せ。詳細: docs/rules/web-no-lib-bloat.md',
    },
    messages: {
      violation: 'lib/{{source}}はtemplate外。案件側で足せ。',
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        const m = source.match(/~\/lib\/([^./]+)/);
        if (!m) return;
        if (!ALLOWED.has(m[1])) {
          context.report({ node: node.source, messageId: 'violation', data: { source: m[1] } });
        }
      },
    };
  },
};
