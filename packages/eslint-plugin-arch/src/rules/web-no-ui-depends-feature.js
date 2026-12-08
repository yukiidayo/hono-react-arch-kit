/** web-no-ui-depends-feature: 共有uiの逆流禁止。uiはfeaturesを知らない */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'app/components/uiからfeatures参照禁止',
      solution:
        'uiはdomainなしprimitivesのみにせよ。feature固有はfeatures側に置き、共通化は理由付きでuiへ昇格。詳細: docs/rules/web-no-ui-depends-feature.md',
    },
    messages: {
      violation: 'uiからfeatures参照禁止。逆流をやめよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!filename.includes('app/components/ui/')) return {};
    return {
      ImportDeclaration(node) {
        const source = node.source && node.source.value;
        if (typeof source !== 'string') return;
        if (source.includes('features/')) {
          context.report({ node: node.source, messageId: 'violation' });
        }
      },
    };
  },
};
