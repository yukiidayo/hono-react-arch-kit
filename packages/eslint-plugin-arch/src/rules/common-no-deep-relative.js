/** common-no-deep-relative: webの深い相対禁止、~/強制 (apiは相対運用なので対象外) */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: '深い相対import禁止。~/aliasを使え (webのみ)',
      solution:
        'appコード間のimportは原則~/alias。同一dirの相対のみ許可。例: ~/features/todos/model/todo。詳細: docs/rules/common-no-deep-relative.md',
    },
    messages: {
      violation: '深い相対 "{{source}}" 禁止。~/aliasを使え。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    // api templateはaliasなし相対運用。web(app/)のみ対象
    if (!filename.includes('/app/')) return {};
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
