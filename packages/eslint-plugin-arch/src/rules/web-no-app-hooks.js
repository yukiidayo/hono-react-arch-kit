/** web-no-app-hooks: app/hooks禁止。feature hooksに寄せよ */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'app/hooks禁止',
      solution:
        '共有に見えるhooksは所有者が曖昧になり逆流する。feature固有はfeatures/<f>/hooksへ、真に汎用はuiかlibへ置け。useManagementMutationは悪い例。詳細: docs/rules/web-no-app-hooks.md',
    },
    messages: {
      violation: 'app/hooks禁止。features/<f>/hooksかui/libへ寄せよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (filename.includes('app/hooks/')) {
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
        if (source.includes('~/hooks/') || source.includes('/app/hooks/')) {
          context.report({ node: node.source, messageId: 'violation' });
        }
      },
    };
  },
};
