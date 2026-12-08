/** web-no-config-bloat: configはenvのみ許可 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'configはenvのみ許可',
      solution:
        'templateのconfig/はenvのみ。app/permissions/routes/storageKeysは案件固有で持ち込むな。詳細: docs/rules/web-no-config-bloat.md',
    },
    messages: {
      violation: 'config/{{source}}はtemplate外。案件側で足せ。',
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        const m = source.match(/~\/config\/([^./]+)/);
        if (!m) return;
        if (m[1] !== 'env') {
          context.report({ node: node.source, messageId: 'violation', data: { source: m[1] } });
        }
      },
    };
  },
};
