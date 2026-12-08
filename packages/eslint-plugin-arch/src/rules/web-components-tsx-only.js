const SOLUTION =
  'JSXを返すものは .tsx にし、整形や純粋関数は model か lib へ移せ。詳細: docs/rules/web-components-tsx-only.md';

/** web-components-tsx-only: components配下の.tsにJSX返却を置かない */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'components配下は.tsxのみ。ロジック混入禁止',
      solution: SOLUTION,
    },
    messages: {
      violation: `components配下の.tsでJSX返却を検出。${SOLUTION}`,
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
