/** web-components-tsx-only: components配下の.tsにJSX返却を置かない */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'components配下は.tsxのみ。ロジック混入禁止',
      solution:
        '表示文言・整形はmodelかlibへ移し、components/*.tsは型・定数に留めよ。同名notification-display.ts二重化はNG例。詳細: docs/rules/web-components-tsx-only.md',
    },
    messages: {
      violation: 'components配下の.tsでJSX返却を検出。tsxかmodel/libへ分離せよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!filename.includes('/components/')) return {};
    if (!filename.endsWith('.ts') || filename.endsWith('.tsx')) return {};
    return {
      Program(node) {
        const text = context.sourceCode.getText();
        if (text.includes('return <') || text.includes('=> <')) {
          context.report({ node, messageId: 'violation' });
        }
      },
    };
  },
};
