import { isIn, reportOnImport } from './_helper.js';

/** web-no-model-react-import */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'modelはReact/Routerに依存禁止',
      solution:
        '型・検証・業務ルールのみ置け。表示文言はpresentation、外部形式はdto/mappersへ。詳細: docs/rules/web-no-model-react-import.md',
    },
    messages: {
      violation: 'modelで "{{source}}" 依存禁止。純粋に保て。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!isIn(filename, '/model/')) return {};
    if (!isIn(filename, 'app/features/')) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(context, node, /^react$|^react-router$|^react-dom$|react\//, 'violation');
      },
    };
  },
};
