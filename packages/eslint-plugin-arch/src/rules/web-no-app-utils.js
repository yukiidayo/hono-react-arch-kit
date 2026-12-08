/** web-no-app-utils: app/utils禁止。lib/configに二分せよ */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'app/utils禁止',
      solution:
        'utils vs lib vs configの切り分け不明を避ける。技術共有はlib/、環境値はconfig/へ。canAccess1行のためにdirを増やすな。詳細: docs/rules/web-no-app-utils.md',
    },
    messages: {
      violation: 'app/utils禁止。lib/かconfig/へ寄せよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (filename.includes('app/utils/')) {
      return {
        Program(node) {
          context.report({ node, messageId: 'violation' });
        },
      };
    }
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        if (source.includes('~/utils/') || source.includes('/app/utils/')) {
          context.report({ node: node.source, messageId: 'violation' });
        }
      },
    };
  },
};
