import { isIn, reportOnImport } from './_helper.js';

/** web-no-hooks-direct-http */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'hooksはapi/http直参照禁止',
      solution:
        'hooksはapi/contractsに依存せよ。具体実装は引数で受け取る(factory)。詳細: docs/rules/web-no-hooks-direct-http.md',
    },
    messages: {
      violation: 'hooksで "{{source}}" 直参照禁止。contractsにせよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!isIn(filename, '/hooks/')) return {};
    if (!isIn(filename, 'app/features/')) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(context, node, /api\/http/, 'violation');
      },
    };
  },
};
