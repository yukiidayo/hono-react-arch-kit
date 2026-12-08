/** common-no-deep-relative: ../../禁止、~/強制 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: '深い相対import禁止。~/aliasを使え',
      solution:
        'appコード間のimportは原則~/alias。同一dirの相対のみ許可。例: ~/features/todos/model/todo。詳細: docs/rules/common-no-deep-relative.md',
    },
    messages: {
      violation: '深い相対 "{{source}}" 禁止。~/aliasを使え。',
    },
    schema: [],
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        if (source.startsWith('../../')) {
          context.report({ node: node.source, messageId: 'violation', data: { source } });
        }
      },
    };
  },
};
