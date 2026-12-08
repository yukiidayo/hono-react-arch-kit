/** web-no-direct-mock-in-page: mock生成はroute/testに集約。page/hooks直呼び禁止 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'pages/components/hooksからmock直import禁止',
      solution:
        'mockの生成はroutesまたはtestに集約し、pageはpropsで受け取れ。例: routeでcreateMockTodoQueryApiして<TodoListPage api={api}/>。詳細: docs/rules/web-no-direct-mock-in-page.md',
    },
    messages: {
      violation: 'mock直参照禁止。routeで生成してprops注入せよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    const isTarget =
      filename.includes('/pages/') ||
      filename.includes('/components/') ||
      filename.includes('/hooks/');
    if (!isTarget) return {};
    if (!filename.includes('app/features/')) return {};
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        if (source.includes('/mock/') || source.includes('mock-')) {
          context.report({ node: node.source, messageId: 'violation' });
        }
      },
    };
  },
};
