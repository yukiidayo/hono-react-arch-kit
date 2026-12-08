import { isIn, reportOnImport } from './_helper.js';

/** api-no-direct-db-in-presentation: presentationからDB直操作禁止 */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'presentationからDB直操作禁止',
      solution:
        'DB操作はapplication service+repository経由にせよ。getDb/drizzle直importはNG。詳細: docs/rules/api-no-direct-db-in-presentation.md',
    },
    messages: {
      violation: 'presentation層でDB直参照 "{{source}}" 禁止。service経由にせよ。',
    },
    schema: [],
  },
  create(context) {
    const filename = context.filename.replace(/\\/g, '/');
    if (!isIn(filename, 'src/presentation/')) return {};
    return {
      ImportDeclaration(node) {
        reportOnImport(context, node, /drizzle|getDb|d1/i, 'violation');
      },
    };
  },
};
